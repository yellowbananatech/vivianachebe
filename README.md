# vivianachebe

## Google Search Console

1. Create a Google Search Console property for `https://vivianachebe.com/`.
2. Choose the HTML meta tag verification method and set the provided token as
   `VITE_GOOGLE_SITE_VERIFICATION` in the deployment environment.
3. Deploy the site, then click Verify in Google Search Console.
4. Submit `https://vivianachebe.com/sitemap.xml` under Sitemaps after verification succeeds.

The site publishes `public/robots.txt` to allow crawlers and point them to the sitemap. The current
React app is a single-page site, so the sitemap lists the canonical homepage while primary sections
are exposed as crawlable in-page anchors.
