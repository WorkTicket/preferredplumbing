import Script from "next/script";

/**
 * Loads /pps-analytics.js, which boots GA4 only on the public site.
 * Localhost, preview hosts, and pages.dev are skipped unless ?ga_debug=1.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-13HBCP9RZB";
  const ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
  return (
    <>
      <Script id="pps-ga-config" strategy="beforeInteractive">
        {`window.PPS_GA=${JSON.stringify({ id, ads })};`}
      </Script>
      <Script src="/pps-analytics.js" strategy="afterInteractive" />
    </>
  );
}
