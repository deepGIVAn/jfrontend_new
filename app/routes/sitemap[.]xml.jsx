/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

export async function loader() {
  const landingPagesCsvPath = path.resolve(process.cwd(), "app/data/jeromedb.templatestructures.csv");
  const blogsCsvPath = path.resolve(process.cwd(), "app/data/jeromedb.blogs.csv");
  
  let landingPageUrls = [];
  let blogUrls = [];
  
  try {
    if (fs.existsSync(landingPagesCsvPath)) {
      const csvContent = fs.readFileSync(landingPagesCsvPath, "utf-8");
      landingPageUrls = csvContent
        .split(/\r?\n/)
        .slice(1) // Skip header
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .map(slug => `https://jeromejoseph.com/${slug}`);
    }
  } catch (error) {
    console.error("Error reading jeromedb.templatestructures.csv:", error);
  }

  try {
    if (fs.existsSync(blogsCsvPath)) {
      const csvContent = fs.readFileSync(blogsCsvPath, "utf-8");
      blogUrls = csvContent
        .split(/\r?\n/)
        .slice(1) // Skip header
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .map(slug => `https://jeromejoseph.com/blog/${slug}`);
    }
  } catch (error) {
    console.error("Error reading jeromedb.blogs.csv:", error);
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- CORE PAGES -->
  <url><loc>https://jeromejoseph.com/</loc></url>
  <url><loc>https://jeromejoseph.com/about</loc></url>
  <url><loc>https://jeromejoseph.com/ai</loc></url>
  <url><loc>https://jeromejoseph.com/keynotes</loc></url>
  <url><loc>https://jeromejoseph.com/corporate-training</loc></url>
  <url><loc>https://jeromejoseph.com/personal-brand-coaching</loc></url>
  <url><loc>https://jeromejoseph.com/strategic-advisory</loc></url>
  <url><loc>https://jeromejoseph.com/online-academy</loc></url>
  <url><loc>https://jeromejoseph.com/meeting-planners</loc></url>
  <url><loc>https://jeromejoseph.com/contact-us</loc></url>
  <url><loc>https://jeromejoseph.com/blogs</loc></url>
  <url><loc>https://jeromejoseph.com/videos</loc></url>
  <url><loc>https://jeromejoseph.com/books</loc></url>

  <!-- BLOGS -->
  ${blogUrls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}

  <!-- AUTHORITY / INDUSTRY / TOPIC PAGES -->
  ${landingPageUrls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}

  <!-- COURSES -->
  <url><loc>https://jeromejoseph.com/courses/the-linkedin-personal-branding-masterclass</loc></url>
  <url><loc>https://jeromejoseph.com/courses/global-brand-trends-mini-course</loc></url>
  <url><loc>https://jeromejoseph.com/courses/brand-playbook-course</loc></url>
  <url><loc>https://jeromejoseph.com/courses/sales-mastery-e-learning-module</loc></url>

</urlset>`;

  return new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}