export async function loader() {
  const mainUrls = [
    "https://jeromejoseph.com",
    "https://jeromejoseph.com/about",
    "https://jeromejoseph.com/ai",
    "https://jeromejoseph.com/ai-keynote-speaker-singapore",
    "https://jeromejoseph.com/ai-training-for-corporates-singapore",
    "https://jeromejoseph.com/blogs",
    "https://jeromejoseph.com/books",
    "https://jeromejoseph.com/contact-us",
    "https://jeromejoseph.com/corporate-speaker-for-leadership-events",
    "https://jeromejoseph.com/corporate-training",
    "https://jeromejoseph.com/keynotes",
    "https://jeromejoseph.com/masterclasses",
    "https://jeromejoseph.com/meeting-planners",
    "https://jeromejoseph.com/online-academy",
    "https://jeromejoseph.com/personal-brand-coaching",
    "https://jeromejoseph.com/reels",
    "https://jeromejoseph.com/sales-training-singapore",
    "https://jeromejoseph.com/strategic-advisory",
    "https://jeromejoseph.com/videos",
    "https://jeromejoseph.com/courses/the-linkedin-personal-branding-masterclass",
    "https://jeromejoseph.com/courses/global-brand-trends-mini-course",
    "https://jeromejoseph.com/courses/brand-playbook-course",
    "https://jeromejoseph.com/courses/sales-mastery-e-learning-module",
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${mainUrls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
