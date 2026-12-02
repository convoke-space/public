import Script from "next/script";

/**
 * The quiry inquiry chat (quiry.me), the one approved third-party embed.
 *
 * Mounted once per root layout, like `SiteAnalytics`, so it covers every page
 * without stacking. The workspace and widget values are public identifiers
 * from the quiry console, not secrets; the widget only appears on domains
 * allowed there. The site has no sign-in, so visitors stay anonymous and
 * `Quiry.identify` is not used. `lazyOnload` keeps the script out of the way of
 * the page's own loading.
 */
export function SupportWidget() {
  return (
    <Script
      id="quiry-widget"
      src="https://quiry.me/w.js"
      strategy="lazyOnload"
      data-workspace="convoke"
      data-widget="convoke-space"
    />
  );
}
