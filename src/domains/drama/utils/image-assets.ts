import imageAssets from "../data/image-assets.json";

const imageUrls = new Map(Object.entries(imageAssets).map(([id, asset]) => [id, asset.url]));

/** Resolve a Blob asset id or a local public path under `/images/`. */
export function getImageUrl(imageId: string): string {
  if (imageId.startsWith("/images/")) return imageId;
  const url = imageUrls.get(imageId);
  if (!url) throw new Error(`Image asset is missing: ${imageId}`);
  return url;
}
