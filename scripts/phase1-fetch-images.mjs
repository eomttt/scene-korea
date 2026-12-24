/**
 * Download, license-check, and WebP-optimize Phase 1 tour images from Wikimedia Commons.
 * Usage: node scripts/phase1-fetch-images.mjs
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = resolve(root, "scripts/phase1-image-manifest.json");
const outDir = resolve(root, "public/images/tours");
const reviewedPath = resolve(root, "docs/reviewed-image-assets-phase1.json");
const UA = "SceneKoreaPhase1/1.0 (https://www.scene-trip.com; image rights review)";

const ALLOWED = /^(CC0(\s*1\.0)?|CC[- ]BY(?!.*\bNC\b)(?!.*\bND\b)|Public domain|PD|KOGL(\s*Type\s*1)?)/i;

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

function stripHtml(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function creditFromMeta(meta, fileTitle) {
  const artist = stripHtml(meta.Artist?.value || "");
  if (artist) return `${artist} / Wikimedia Commons`;
  const credit = stripHtml(meta.Credit?.value || "");
  if (credit) return `${credit} / Wikimedia Commons`;
  return `Wikimedia Commons · ${fileTitle}`;
}

function licenseUrlFromMeta(meta, shortName) {
  const fromMeta = meta.LicenseUrl?.value;
  if (fromMeta) return fromMeta.replace(/^http:\/\//i, "https://");
  const name = shortName.toLowerCase();
  if (name.includes("cc0")) return "https://creativecommons.org/publicdomain/zero/1.0/";
  if (name.includes("public domain") || name === "pd") return "https://creativecommons.org/publicdomain/mark/1.0/";
  if (name.includes("kogl")) return "https://www.kogl.or.kr/info/licenseType1.do";
  if (name.includes("4.0") && name.includes("sa")) return "https://creativecommons.org/licenses/by-sa/4.0/";
  if (name.includes("3.0") && name.includes("sa")) return "https://creativecommons.org/licenses/by-sa/3.0/";
  if (name.includes("2.0") && name.includes("sa")) return "https://creativecommons.org/licenses/by-sa/2.0/";
  if (name.includes("4.0")) return "https://creativecommons.org/licenses/by/4.0/";
  if (name.includes("3.0")) return "https://creativecommons.org/licenses/by/3.0/";
  if (name.includes("2.0")) return "https://creativecommons.org/licenses/by/2.0/";
  return "";
}

async function commonsImageInfo(fileName) {
  const title = fileName.startsWith("File:") ? fileName : `File:${fileName}`;
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("titles", title);
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|size|mime|extmetadata|sha1");
  url.searchParams.set("iiurlwidth", "1280");
  url.searchParams.set("format", "json");
  const response = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(45_000) });
  if (!response.ok) throw new Error(`Commons API ${response.status} for ${fileName}`);
  const data = await response.json();
  const page = Object.values(data.query.pages)[0];
  if (!page || page.missing || !page.imageinfo?.[0]) throw new Error(`Missing Commons file: ${fileName}`);
  return { title: page.title, info: page.imageinfo[0] };
}

async function download(url) {
  const response = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(90_000), redirect: "follow" });
  if (!response.ok) throw new Error(`Download failed ${response.status}: ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

const curated = JSON.parse(await readFile(manifestPath, "utf8"));
await mkdir(outDir, { recursive: true });

const reviewed = {};
const approvedEntries = [];
const usedFiles = new Map(); // Commons file -> first routeId

for (const [routeId, slides] of Object.entries(curated.routes)) {
  if (slides.length > 5) throw new Error(`${routeId}: expected at most 5 slides, got ${slides.length}`);
  const gallery = [];

  if (!slides.length) {
    console.log(`GAP ${routeId}: 0 verified stop-matched photos (itinerary cover)`);
    continue;
  }

  for (const slide of slides) {
    if (usedFiles.has(slide.file)) {
      console.warn(`REUSE ${slide.file}: first used on ${usedFiles.get(slide.file)}, also ${routeId}`);
    } else {
      usedFiles.set(slide.file, routeId);
    }

    const { title, info } = await commonsImageInfo(slide.file);
    const meta = info.extmetadata || {};
    const license = meta.LicenseShortName?.value || "";
    if (!ALLOWED.test(license) || /\bNC\b|\bND\b/i.test(license)) {
      throw new Error(`${routeId} slot ${slide.slot}: disallowed license "${license}" for ${slide.file}`);
    }

    const downloadUrl = info.thumburl || info.url;
    const sourceBytes = await download(downloadUrl);
    if (sourceBytes.length < 8_000) throw new Error(`${slide.file}: downloaded file too small (${sourceBytes.length} bytes)`);

    const webp = await sharp(sourceBytes)
      .rotate()
      .resize({ width: 1280, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    const metadata = await sharp(webp).metadata();
    if (metadata.format !== "webp" || !metadata.width || !metadata.height) {
      throw new Error(`${slide.file}: WebP conversion failed`);
    }
    if (metadata.width < 400 || metadata.height < 300) {
      throw new Error(`${slide.file}: dimensions too small after conversion (${metadata.width}x${metadata.height})`);
    }

    const imageId = `${routeId}-${slide.slot}`;
    const localPath = `/images/tours/${imageId}.webp`;
    const diskPath = resolve(outDir, `${imageId}.webp`);
    await writeFile(diskPath, webp);
    const hash = sha256(webp);
    const credit = creditFromMeta(meta, title.replace(/^File:/, ""));
    const licenseUrl = licenseUrlFromMeta(meta, license);
    const commonsFileUrl = `https://commons.wikimedia.org/wiki/${title.replace(/ /g, "_")}`;

    const record = {
      image: localPath,
      imageType: slide.kind,
      imageCaption: slide.caption,
      credit,
      imageSource: commonsFileUrl,
      imageLicense: license,
      imageLicenseUrl: licenseUrl || "https://creativecommons.org/licenses/by-sa/4.0/",
      imageChanges: "Resized without enlargement and converted to WebP. Original composition retained; display crops may vary with the viewport.",
      imagePosition: "center",
    };
    gallery.push(record);

    reviewed[imageId] = {
      sha256: hash,
      width: metadata.width,
      height: metadata.height,
      bytes: webp.length,
      sourceUrl: commonsFileUrl,
      downloadUrl,
      credit,
      license,
      licenseUrl: record.imageLicenseUrl,
      caption: slide.caption,
      checkedAt: "2026-12-24",
      sourceImageUrl: info.url,
      sourceVariant: info.thumburl ? "Commons thumburl at max width 1280; resized/converted locally with sharp" : "Original Commons file; resized/converted locally with sharp",
      routeIds: [routeId],
      slot: slide.slot,
      imageType: slide.kind,
      status: "phase1 local public/images",
      storagePath: localPath,
      storageSha256: hash,
      commonsTitle: title,
      subject: slide.caption.split(".")[0],
    };

    console.log(`OK ${imageId} · ${license} · ${metadata.width}x${metadata.height} · ${(webp.length / 1024).toFixed(1)} KB · ${slide.file}`);
  }

  const primary = gallery[0];
  approvedEntries.push({
    routeId,
    image: primary.image,
    imageType: primary.imageType,
    imageCaption: primary.imageCaption,
    credit: primary.credit,
    imageSource: primary.imageSource,
    imageLicense: primary.imageLicense,
    imageLicenseUrl: primary.imageLicenseUrl,
    imageChanges: primary.imageChanges,
    imagePosition: primary.imagePosition,
    images: gallery,
  });
}

await writeFile(reviewedPath, `${JSON.stringify(reviewed, null, 2)}\n`);
await writeFile(resolve(root, "scripts/phase1-approved-entries.json"), `${JSON.stringify(approvedEntries, null, 2)}\n`);

const totalBytes = Object.values(reviewed).reduce((sum, item) => sum + item.bytes, 0);
console.log(`\nWrote ${Object.keys(reviewed).length} WebP files (${(totalBytes / 1024 / 1024).toFixed(2)} MB) to public/images/tours/`);
console.log(`Reviewed manifest: ${reviewedPath}`);
