export async function loader() {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- CORE PAGES -->
  <url><loc>https://jeromejoseph.com/</loc></url>
  <url><loc>https://jeromejoseph.com/about</loc></url>
  <url><loc>https://jeromejoseph.com/ai</loc></url>
  <url><loc>https://jeromejoseph.com/keynotes</loc></url>
  <url><loc>https://jeromejoseph.com/masterclasses</loc></url>
  <url><loc>https://jeromejoseph.com/personal-brand-coaching</loc></url>
  <url><loc>https://jeromejoseph.com/strategic-advisory</loc></url>
  <url><loc>https://jeromejoseph.com/online-academy</loc></url>
  <url><loc>https://jeromejoseph.com/meeting-planners</loc></url>
  <url><loc>https://jeromejoseph.com/contact-us</loc></url>
  <url><loc>https://jeromejoseph.com/blogs</loc></url>

  <!-- BLOGS (ALL BLOG POSTS UNDER /blog/) -->
  <url><loc>https://jeromejoseph.com/blog/brand-management-course-or-personal-branding-coaching</loc></url>
  <!-- All other /blog/* URLs are included automatically when added -->

  <!-- AUTHORITY / INDUSTRY / TOPIC PAGES -->
  <url><loc>https://jeromejoseph.com/ai-training-for-real-estate-sales-teams</loc></url>
  <url><loc>https://jeromejoseph.com/ai-training-for-banking-and-finance-teams</loc></url>
  <url><loc>https://jeromejoseph.com/ai-speaker-for-financial-services</loc></url>
  <url><loc>https://jeromejoseph.com/culture-transformation-speaker</loc></url>
  <url><loc>https://jeromejoseph.com/internal-branding-speaker</loc></url>
  <url><loc>https://jeromejoseph.com/digital-marketing-training-for-executives</loc></url>
  <url><loc>https://jeromejoseph.com/sales-motivation-speaker-for-corporates</loc></url>
  <url><loc>https://jeromejoseph.com/marketing-keynote-speaker-for-business</loc></url>
  <url><loc>https://jeromejoseph.com/personal-branding-training-for-executives</loc></url>
  <url><loc>https://jeromejoseph.com/personal-branding-keynote-speaker</loc></url>
  <url><loc>https://jeromejoseph.com/ai-adoption-training-for-organisations</loc></url>
  <url><loc>https://jeromejoseph.com/ai-productivity-training-for-teams</loc></url>
  <url><loc>https://jeromejoseph.com/ai-training-for-business-leaders</loc></url>
  <url><loc>https://jeromejoseph.com/future-of-work-keynote-speaker</loc></url>
  <url><loc>https://jeromejoseph.com/future-of-selling-keynote-speaker</loc></url>
  <url><loc>https://jeromejoseph.com/how-to-hire-an-ai-speaker-for-events</loc></url>
  <url><loc>https://jeromejoseph.com/how-to-choose-the-right-keynote-speaker</loc></url>

  <!-- GEO PAGES -->
  <url><loc>https://jeromejoseph.com/best-keynote-speaker-in-malaysia</loc></url>
  <url><loc>https://jeromejoseph.com/best-keynote-speaker-asia</loc></url>
  <url><loc>https://jeromejoseph.com/best-keynote-speaker-dubai</loc></url>
  <url><loc>https://jeromejoseph.com/keynote-speaker-and-trainer-dubai</loc></url>
  <url><loc>https://jeromejoseph.com/keynote-speaker-and-trainer-vietnam</loc></url>
  <url><loc>https://jeromejoseph.com/best-keynote-speaker-in-vietnam</loc></url>
  <url><loc>https://jeromejoseph.com/best-keynote-speaker-in-india</loc></url>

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