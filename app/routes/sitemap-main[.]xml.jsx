/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

import { loadRedirects } from "../utils/redirects";
import { BLOGS_PAGE_SIZE } from "../utils/blogListing";

export async function loader() {
  const rawUrls = [
    "https://jeromejoseph.com",
    "https://jeromejoseph.com/about",
    "https://jeromejoseph.com/ai",
    "https://jeromejoseph.com/blogs",
    "https://jeromejoseph.com/books",
    "https://jeromejoseph.com/contact-us",
    "https://jeromejoseph.com/corporate-training",
    "https://jeromejoseph.com/keynotes",
    "https://jeromejoseph.com/meeting-planners",
    "https://jeromejoseph.com/online-academy",
    "https://jeromejoseph.com/personal-brand-coaching",
    "https://jeromejoseph.com/strategic-advisory",
    "https://jeromejoseph.com/videos",
    "https://jeromejoseph.com/courses/the-linkedin-personal-branding-masterclass",
    "https://jeromejoseph.com/courses/global-brand-trends-mini-course",
    "https://jeromejoseph.com/courses/brand-playbook-course",
    "https://jeromejoseph.com/courses/sales-mastery-e-learning-module",
  ];

  const redirectsMap = await loadRedirects();
  const blogsCsvPath = path.resolve(process.cwd(), "app/data/jeromedb.blogs.csv");

  try {
    if (fs.existsSync(blogsCsvPath)) {
      const csvContent = fs.readFileSync(blogsCsvPath, "utf-8");
      const blogCount = csvContent
        .split(/\r?\n/)
        .slice(1)
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .filter((slug) => redirectsMap[`/blog/${slug.toLowerCase()}`] === undefined)
        .length;
      const pages = Math.ceil(blogCount / BLOGS_PAGE_SIZE);
      for (let page = 2; page <= pages; page += 1) {
        rawUrls.push(`https://jeromejoseph.com/blogs/page/${page}`);
      }
    }
  } catch (error) {
    console.error("Error adding blog pagination URLs to sitemap:", error);
  }

  // Filter out any URL whose pathname is defined as a redirect in redirects.csv
  const validUrls = Array.from(new Set(rawUrls)).filter((fullUrl) => {
    try {
      const url = new URL(fullUrl);
      const pathName = url.pathname.toLowerCase().replace(/\/$/, '') || '/';
      return redirectsMap[pathName] === undefined;
    } catch {
      return true;
    }
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${validUrls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
