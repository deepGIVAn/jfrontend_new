/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

function escapeXml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function loader() {
  const landingPagesCsvPath = path.resolve(process.cwd(), "app/data/jeromedb.templatestructures.csv");
  let landingPageUrls = [];

  try {
    if (fs.existsSync(landingPagesCsvPath)) {
      const csvContent = fs.readFileSync(landingPagesCsvPath, "utf-8");
      landingPageUrls = csvContent
        .split(/\r?\n/)
        .slice(1) // Skip header
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .map((slug) => `https://jeromejoseph.com/${slug}`);
    }
  } catch (error) {
    console.error("Error reading jeromedb.templatestructures.csv:", error);
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${landingPageUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
