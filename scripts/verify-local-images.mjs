/**
 * Verify every local `/images/...` path referenced by approved-images exists and decodes as WebP.
 * Usage: node scripts/verify-local-images.mjs
 */
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const approved = JSON.parse(await readFile(resolve(root, "src/domains/drama/data/approved-images.json"), "utf8"));
const reviewedPhase1 = JSON.parse(await readFile(resolve(root, "docs/reviewed-image-assets-phase1.json"), "utf8"));
const phase2Paths = [
  "docs/reviewed-image-assets-phase2-batch1.json",
  "docs/reviewed-image-assets-phase2-batch2-3.json",
  "docs/reviewed-image-assets-phase2-batch4-5.json",
];
let reviewedPhase2 = {};
for (const rel of phase2Paths) {
  try {
    Object.assign(reviewedPhase2, JSON.parse(await readFile(resolve(root, rel), "utf8")));
  } catch {
    // optional batch manifest
  }
}
const reviewed = { ...reviewedPhase1, ...reviewedPhase2 };

const localPaths = new Set();
for (const entry of approved) {
  const slides = entry.images?.length ? entry.images : [entry];
  for (const slide of slides) {
    if (typeof slide.image === "string" && slide.image.startsWith("/images/")) localPaths.add(slide.image);
  }
}

let ok = 0;
for (const path of [...localPaths].sort()) {
  const disk = resolve(root, `public${path}`);
  await access(disk);
  const bytes = await readFile(disk);
  const meta = await sharp(bytes).metadata();
  if (meta.format !== "webp" || !meta.width || !meta.height) throw new Error(`${path}: not a valid WebP`);
  const id = path.replace(/^\/images\/tours\//, "").replace(/\.webp$/, "");
  const record = reviewed[id];
  if (record) {
    const hash = createHash("sha256").update(bytes).digest("hex");
    if (hash !== record.sha256 || bytes.length !== record.bytes || meta.width !== record.width || meta.height !== record.height) {
      throw new Error(`${path}: disk bytes differ from reviewed-image-assets provenance`);
    }
  }
  ok += 1;
  console.log(`OK ${path} · ${meta.width}x${meta.height} · ${bytes.length} bytes`);
}

console.log(`Verified ${ok} local WebP paths.`);
