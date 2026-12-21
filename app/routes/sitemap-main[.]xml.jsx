import { getMainSitemapUrls, sitemapUrlXml } from "../utils/sitemapUrls";

export async function loader() {
  const validUrls = await getMainSitemapUrls();

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${validUrls.map((url) => sitemapUrlXml(url, null)).join("\n")}
</urlset>`;

  return new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
