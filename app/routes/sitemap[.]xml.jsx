export async function loader() {
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://jeromejoseph.com/sitemap-main.xml</loc>
  </sitemap>
  <sitemap>
    <loc>https://jeromejoseph.com/sitemap-blogs.xml</loc>
  </sitemap>
  <sitemap>
    <loc>https://jeromejoseph.com/sitemap-landing.xml</loc>
  </sitemap>
</sitemapindex>`;

  return new Response(sitemapIndex, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}