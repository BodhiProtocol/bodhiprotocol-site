import Script from "next/script";

// Cloudflare Web Analytics: cookieless page-view counting that works on the
// static export (no /api route needed). The token is public by design -- it
// ends up in every page's HTML -- so it lives here rather than in a secret.
// Get it from Cloudflare dashboard → Analytics & Logs → Web Analytics.
// Empty string = analytics off (nothing is rendered).
const CLOUDFLARE_ANALYTICS_TOKEN = "";

export function CloudflareWebAnalytics() {
  if (!CLOUDFLARE_ANALYTICS_TOKEN) return null;

  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token: CLOUDFLARE_ANALYTICS_TOKEN })}
    />
  );
}
