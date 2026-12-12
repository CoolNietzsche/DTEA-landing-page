import type { MetadataRoute } from "next";

// Preview builds block all crawlers. Set NEXT_PUBLIC_SITE_LIVE=true on the live deployment.
export default function robots(): MetadataRoute.Robots {
  const live = process.env.NEXT_PUBLIC_SITE_LIVE === "true";
  return live ? { rules: { userAgent: "*", allow: "/" } } : { rules: { userAgent: "*", disallow: "/" } };
}
