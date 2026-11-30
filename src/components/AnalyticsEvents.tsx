import Script from "next/script";

/**
 * Cloudflare Web Analytics (cookieless page views, referrers, countries, Core Web Vitals). The token is public
 * by design. Vercel Analytics custom events were dropped with the move off Vercel: Cloudflare Web Analytics
 * has no custom events. The data-track attributes are left on elements so events can be wired up again later.
 */
export default function AnalyticsEvents() {
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon='{"token": "f6e18059a31b407c8edd35b2180fca05"}'
    />
  );
}
