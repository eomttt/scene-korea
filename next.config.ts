import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { productionSiteUrl } from "./src/common/utils/site-url";
import { getDeploymentEnv, isVercelRuntime } from "./src/common/utils/deployment-env";
import imageAssets from "./src/domains/drama/data/image-assets.json";
import approvedImages from "./src/domains/drama/data/approved-images.json";

const approvedImageIds = new Set(approvedImages.map((image) => image.image));
const publishedImageAssets = Object.entries(imageAssets).filter(([id]) => approvedImageIds.has(id));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Inlined at build time so instrumentation-client can enable BotID only on Vercel.
  env: {
    NEXT_PUBLIC_ENABLE_BOTID: isVercelRuntime() ? "true" : "false",
  },
  images: {
    // Cloudflare Images transformations are paid. On Workers we serve remote Blob
    // URLs as-is (free). Vercel keeps next/image optimization.
    unoptimized: !isVercelRuntime(),
    // Next.js accepts at most 50 patterns; new reviewed uploads share this prefix.
    remotePatterns: [
      new URL("https://d9cx37rhzrr61yso.public.blob.vercel-storage.com/images/licensed-*.webp"),
      // Official YouTube clip posters (slide 1); thumbnails only — no video frames stored in-repo.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      ...publishedImageAssets.filter(([id]) => !id.startsWith("licensed-")).map(([, asset]) => new URL(asset.url)),
    ],
    maximumRedirects: 0,
  },
  async rewrites() {
    return publishedImageAssets.map(([id, asset]) => ({
      source: `/images/${id}.webp`,
      destination: asset.url,
    }));
  },
  async redirects() {
    if (getDeploymentEnv() !== "production") return [];
    return ["scene-korea-mauve.vercel.app", "scene-korea-hyuntae-eoms-projects.vercel.app", "scene-korea-git-main-hyuntae-eoms-projects.vercel.app"].map((host) => {
      const has: { type: "host"; value: string }[] = [{ type: "host", value: host.replaceAll(".", "\\.") }];
      return { source: "/:path*", has, destination: `${productionSiteUrl}/:path*`, permanent: true };
    });
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
    ] }];
  },
};

// BotID config wrapper is Vercel-only; OpenNext builds skip it.
const config = isVercelRuntime() ? withBotId(nextConfig) : nextConfig;
export default config;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
