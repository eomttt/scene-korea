import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/common/utils/site-url";
import { isPreviewDeployment } from "@/common/utils/deployment-env";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/"] }, sitemap: `${getSiteUrl()}/sitemap.xml` };
}
