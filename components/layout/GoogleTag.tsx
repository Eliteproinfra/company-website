import Script from "next/script";

const MEASUREMENT_ID = "G-8HMWNNVDS9";

/**
 * Google tag (gtag.js) for GA4. No manual page_view on route changes: GA4's
 * enhanced measurement already records history-based navigations, so sending
 * our own would double-count.
 */
export default function GoogleTag() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
