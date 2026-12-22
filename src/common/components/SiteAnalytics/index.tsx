import Script from "next/script";

/**
 * Cloudflare Web Analytics beacon. Loads only when NEXT_PUBLIC_CF_BEACON_TOKEN is set.
 * No-op when the token is unset (local / preview without analytics).
 */
export function SiteAnalytics() {
  const token = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN?.trim();
  if (!token) return null;

  return (
    <Script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token, spa: true })}
    />
  );
}
