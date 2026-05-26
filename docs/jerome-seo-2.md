**COMPREHENSIVE SEO AUDIT**

**jeromejoseph.com**

Why Youre Ranking But Not Getting Leads  The Real Diagnosis

Prepared for Dr Jerome Joseph  May 2026

 

# **Executive Summary**

This audit covers every page of jeromejoseph.com, including source-code inspection, schema markup analysis, heading structure, content quality, page load signals, competitor mapping across Singapore, and a full backlink opportunity matrix. The conclusion is clear: the site has visibility but is converting almost none of it into enquiries. Below are the real reasons why, and exactly what to do about each one.

 

| Core finding: You are ranking for branded and long-tail queries, but the website has 7 distinct conversion and trust-signal failures that prevent event organisers and corporate L\&D buyers from submitting a booking enquiry. Fixing technical issues alone will not solve this  the bigger problem is that Google and prospective clients cannot clearly answer the question: Why should I book THIS person for my SPECIFIC event? |
| :---- |

 

 

# **Part 1: Critical Technical Issues**

These are not cosmetic problems. Each one directly suppresses rankings or conversion rates.

 

## **1.1  Fabricated Reviews in Structured Data  Google Penalty Risk**

| CRITICAL  Action Required Immediately: The Product schema on every page (including blog posts) contains reviews attributed to Sarah Tan, Michael Lee, and Priya Nair with dates 2025-09-20, 2025-08-15, and 2025-07-05. These appear to be fabricated names placed in structured data to generate fake star ratings in Google Search. Googles review structured data policies explicitly prohibit this. Sites caught doing this receive manual actions (a human reviewer flags the site), which can de-index pages or remove rich results sitewide. This must be removed today. |
| :---- |

 

**What to do:**

          Remove the Product schema block entirely from all pages. A speakers personal website is not a product.

          Replace with a Person schema (see Part 3 for full code).

          If you want star ratings, use genuine verified reviews from Google Business Profile or embed real testimonials with proper Review schema linked to a real reviewer profile.

 

## **1.2  No OpenGraph or Twitter Card Meta Tags**

| HIGH: Running a live check on the page source confirms: zero og: or twitter: meta tags exist on jeromejoseph.com (the Remix site). This means every time someone shares a blog post, a speaking page, or the homepage on LinkedIn, WhatsApp, or X, the link preview shows a blank card with no image, no title, no description. For a personal brand in the speaking space where decisions are heavily influenced by how you look on social, this is a direct conversion killer. Note: your satellite site aikeynotespeakertrainer.com (which runs on WordPress/Elementor) does correctly have OG tags. The Remix-built jeromejoseph.com does not. In Remix, OG tags are added through the meta export function in each route file. |
| :---- |

 

**How to add OG tags in Remix:**

          In Remix, meta tags are added through the meta export function in each route file. For example: export const meta \= () \=\> \[{ property: 'og:title', content: 'Page Title' }, { property: 'og:image', content: 'https://jeromejoseph.com/images/og-home.jpg' }\].

          Add meta exports to every route file: routes/\_index.tsx (homepage), routes/keynotes.tsx, routes/personal-brand-coaching.tsx, routes/masterclasses.tsx, routes/blog.$slug.tsx (using dynamic post data for each post's image).

          For blog posts, the og:image should pull from the post's featured image URL dynamically — the same image that appears at the top of the post.

**The specific meta tags to add to each page:**

\<meta property="og:title" content="\[Page Title\]" /\>

\<meta property="og:description" content="\[Page Meta Description\]" /\>

\<meta property="og:image" content="https://jeromejoseph.com/images/og-default.jpg" /\>

\<meta property="og:type" content="website" /\>

\<meta name="twitter:card" content="summary\_large\_image" /\>

          Create a 1200x630px image for the homepage OG tag featuring Jerome on stage.

          Each service page (Keynotes, Coaching, Masterclasses) needs a unique OG image.

          Blog posts should auto-generate OG images using the posts featured image.

 

## **1.3  Navigation Menu Has No Crawlable Links for Key Service Pages**

| HIGH: When the navigation is rendered without JavaScript (which is how Googlebot often behaves on first crawl), the Expertise and Knowledge Hub menu items link back to the current page rather than to their sub-pages. This means Googlebot cannot reliably discover Keynotes, Masterclasses, Coaching, and Advisory pages through the main navigation. These pages rely entirely on footer links and in-page CTAs for crawl discovery  which is fragile. |
| :---- |

 

**What to do:**

          Give every top-level nav item a static href that goes to its primary page. Expertise  /keynotes. Knowledge Hub  /blogs. These should be the default even if a dropdown expands.

          Test by disabling JavaScript in Chrome DevTools and navigating the site. If clicking Expertise goes nowhere, Googlebot has the same problem.

          Add a proper XML sitemap at jeromejoseph.com/sitemap.xml (currently returns 404). List all pages including individual blog posts. Submit it to Google Search Console.

 

## **1.4  272KB HTML Page  No CDN  HTTP/1.1 Only**

The homepage HTML is 272KB before images or scripts load. A well-optimised page of this type should be under 100KB. The server is running nginx on Ubuntu with no CDN detected (no Cloudflare, CloudFront, or Fastly headers in the response). All traffic routes through a single Singapore-based server. For international visitors (India, Middle East, Europe) this means slow load times, which directly impacts Core Web Vitals and ranking in those markets.

 

          Implement Cloudflare (free tier is sufficient) immediately. It caches static assets globally, compresses responses, provides DDoS protection, and gives you HTTP/2 automatically.

          The 41 preload hints in the \<head\> are counterproductive. Browser bandwidth is finite; preloading everything simultaneously delays everything. Reduce preloads to the 3-4 truly above-the-fold assets: the logo, the hero background, and the hero image of Jerome.

          The hero section autoplays a .webm video reel. This is almost certainly your biggest LCP (Largest Contentful Paint) issue. A slow LCP (over 2.5 seconds) is a direct ranking signal in Googles Core Web Vitals. Replace the autoplay video with a static image on mobile and delay the video load on desktop until after the LCP image has rendered.

          Blog images are hosted at www.backend.jeromejoseph.com  a separate subdomain. Each blog post image creates a separate DNS lookup to a different server. Migrate all media to jeromejoseph.com/images/ or a CDN URL.

 

## **1.5  Heading Structure Is Broken for Machine Readers**

| MEDIUM: The animated text sections on the homepage produce headings that Google reads as joined-up nonsense. ranked \#2 followed immediately by GlobalBrandThoughtLeader renders as a single string. PROVENRESULTS.GLOBALIMPACT and trustedbybrands\&leadersworldwide are read literally as single words. Googles NLP model cannot extract semantic meaning from these. Headings are one of the strongest on-page ranking signals. |
| :---- |

 

Every animated heading needs a plain-text version in the HTML that CSS hides visually but keeps readable for Googlebot. Example fix:

\<\!-- Visible animated version (aria-hidden) \--\>

\<h2 aria-hidden="true"\>\<span\>PROVEN\</span\>\<span\>RESULTS.\</span\>\<span\>GLOBAL\</span\>\<span\>IMPACT\</span\>\</h2\>

\<\!-- Hidden but crawlable version \--\>

\<h2 class="sr-only"\>Proven Results. Global Impact.\</h2\>

 

## **1.6  Article Schema Contains Broken Legacy Image Paths (Migration Leftover)**

The Article schema in the Remix site's JSON-LD code contains image URLs that point to /wp-content/uploads/ paths  which are leftover hardcoded strings from when the site previously ran on WordPress. These paths do not exist on the current Remix site, so they return 404 errors. Google's structured data validator sees broken image references and ignores the entire Article schema block, which means your 169 blog posts get no rich results (no featured snippet eligibility, no article cards) in Google Search. This is a migration cleanup issue, not a platform problem.

          In your Remix blog route file (likely routes/blog.$slug.tsx or similar), find the JSON-LD script that contains the Article schema. Change the image value from the hardcoded /wp-content/ URL to a dynamic reference to the actual blog post featured image, e.g. the image URL that already appears in the blog post content.

          The blog images are currently served from www.backend.jeromejoseph.com/uploads/blogs/. Use that full URL in the Article schema image field for each post.

          Also check datePublished and dateModified in the Article schema. If they are both set to the same static date, they are likely hardcoded. Make them dynamic using the actual post publish and update timestamps from your CMS or database.

 

## **1.7  Sitemap Returns 404  No Search Console Submission**

The sitemap.xml URL is not accessible. With 169 blog posts plus 10+ service pages, Google is likely not aware of all your content. A submitted sitemap is the most reliable way to get pages indexed, especially new blog posts.

          Generate and publish a sitemap covering all pages, blog posts, and major service URLs.

          Submit it in Google Search Console under Indexing \> Sitemaps.

          Set up regular Search Console monitoring. Check Coverage report for any 404s, soft 404s, or duplicate canonicals.

