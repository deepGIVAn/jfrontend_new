# jeromejoseph.com — Complete SEO Fix List
**Prepared 13 August 2026 · Merged from the SEO Ideas export and the Site Issues export (both 12 Aug 2026), verified against the live site code**

This document does three things:

1. Explains, in plain English, what is actually on the site right now and why it is holding rankings back.
2. Gives the exact replacement wording, ready to copy and paste.
3. Lists every technical issue that failed, with the specific fix for each.

Anything marked **CRITICAL** should go into the next developer sprint. Everything else can follow.

---

## THE HEADLINE

The technical audit looks reassuringly clean. No 404s, no server errors, no broken links, no broken images, no duplicate titles, valid sitemap, valid robots.txt, clean HTTPS, no mixed content, no structured data errors.

**But that clean bill of health only covers 93 pages — and your site has 317.**

The crawler could not reach the other 224 by following links, because nothing on your site links to them. Your sitemap lists 317 URLs. Only 54 of them have an internal link pointing at them. **263 pages are orphaned.**

That includes 95 landing pages that are, frankly, some of the best commercial assets you own. `/ai-keynote-speaker-singapore` is a properly built 2,930-word page with a correct title, description and H1 — and not one page on your website links to it. Same for the Dubai, India, Japan, Australia, UK and Vietnam versions. Same for `/ai-sales-training`. Ninety-five pages built, published, and then left with no road leading to them.

This is the single biggest thing holding the site back, and it reframes everything else in this document.

---

## PART 1 — THE FIVE SITE-WIDE BUGS

### Bug 1 — 263 of your 317 pages have no internal links pointing to them **CRITICAL**

Google discovers and values pages primarily by following links. A sitemap tells Google a page *exists*; an internal link tells Google the page *matters*. A page in the sitemap with no links pointing to it is like a shop with an address listed in the phone book but no door onto the street.

Two separate causes:

**Cause A — the 95 landing pages are linked from nowhere.** Every page on the site carries the same 14 navigation links (`/about`, `/ai`, `/blogs`, `/books`, `/contact-us`, `/corporate-training`, `/keynotes`, `/meeting-planners`, `/online-academy`, `/personal-brand-coaching`, `/strategic-advisory`, `/videos`, `/sales-training-singapore`). Not one of the 95 landing pages appears in any of them, or in any body copy anywhere.

**Cause B — the blog index only serves nine posts.** `/blogs` renders nine article links in the HTML. You have 206 blog posts. The rest sit behind JavaScript pagination that a crawler cannot click, so roughly 197 posts are unreachable by link.

**The fix — three jobs for the developer:**

1. **Build a services hub that links to every landing page.** Add a section to `/keynotes` (and `/corporate-training` for the training landing pages) grouping the landing pages by theme and geography — "AI Keynote Speaker by Region": Singapore, Asia, Australia, Dubai, India, Indonesia, Japan, Maldives, Philippines, South Korea, Thailand, UK, Vietnam. Real anchor text, real `<a href>` tags in the server-rendered HTML.
2. **Add the highest-value landing pages to the footer.** The footer already carries an "Expertise" column. Add the six to eight strongest landing pages to it — `/ai-keynote-speaker-singapore`, `/ai-sales-training`, `/ai-adoption-training-for-organisations` and similar. A footer link on every page is the fastest way to get a page crawled.
3. **Make blog pagination crawlable.** Replace the JavaScript "load more" with server-rendered pagination — `/blogs`, `/blogs/page/2`, `/blogs/page/3` — where each page number is a real link in the HTML. Alternatively, add category index pages (AI, Branding, Sales, Leadership) that each link to every post in that category.

**Expected impact:** this is the highest-return item in this entire document. You have 263 pages of finished work currently earning nothing.

---

### Bug 2 — The blog template is chopping your titles and descriptions in half **CRITICAL**

Every blog page's `<title>` is being cut at exactly 60 characters and an ellipsis (…) pasted on the end **inside the code itself**. Meta descriptions are cut the same way at 160.

Think of it as a name badge printer that only prints 60 letters. It doesn't matter how good the name is — everyone at the conference sees "Dr Jerome Jos…".

What Google is reading right now:

| Page | Live title |
|---|---|
| /blog/leadership-coaching-skills-singapore | `Leadership Coaching Skills Singapore HR Leaders Need in 202…` |
| /blog/best-ai-keynote-speaker-and-trainer-in-singapore-dr-jerome-joseph | `Best AI Keynote Speaker and Trainer in Singapore \| Dr Jerom…` |
| /blog/corporate-training-in-singapore-how-to-choose... | `Corporate Training in Singapore: How to Choose the Right Pr…` |
| /blog/how-can-a-keynote-speaker-in-singapore-transform... | `Keynote Speaker Singapore for AI and Branding \| Dr Jerome J…` |
| /blog/best-ai-keynote-speaker-singapore | `Best AI Keynote Speaker Singapore \| Global Innovation Keyno…` |

Your brand name is amputated on four of five blog pages. The truncation is also copied into `og:title` and `twitter:title`, so every LinkedIn and WhatsApp share shows a cut-off headline too.

**The fix:** there is a `.slice(0, 59) + '…'` (or `substring` / `truncate` helper) in the blog metadata generator — most likely in `generateMetadata()` in the blog `[slug]` route, or in a shared `seo.ts` / `metadata.ts` helper. Remove the truncation entirely. Truncation is Google's job on the results page, not the site's job in the code. Apply the same removal to `og:title`, `og:description`, `twitter:title` and `twitter:description`.

**Belt and braces:** every replacement title in Part 3 sits under 58 characters and every description under 155, so they read correctly even before the developer ships the fix.

---

### Bug 3 — Two blog posts are wearing the blog index's description **CRITICAL**

These two pages serve the generic blog-listing description instead of their own:

- /blog/best-ai-keynote-speaker-and-trainer-in-singapore-dr-jerome-joseph
- /blog/corporate-training-in-singapore-how-to-choose-the-right-program-for-maximum-business-impact

Both currently read:

> Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore's top keynote speaker.

That is the fallback firing because those posts have no description set in the CMS. Replacement copy is in Part 3.

Worth noting: the audit reported **zero** duplicate meta descriptions site-wide. It found none because it only checked 60 pages. Once the orphaned pages are linked and crawled, expect more of these fallback duplicates to surface across the 197 unreachable blog posts. Audit again after Bug 1 is fixed.

---

### Bug 4 — Two blog posts have no subheadings in the code at all

/blog/9-proven-sales-methodologies-every-sales-leader-should-know and /blog/how-modern-sales-training-in-singapore-creates-sales-teams-that-perform contain **zero H2 tags**. The sections look like headings on screen but are styled bold paragraph text, not marked-up headings.

To Google that article is one undifferentiated wall of text — a book with no chapter titles and no contents page. It also makes the pages ineligible for the "jump to section" links Google shows for well-structured guides. This is the same root cause as the audit's "Low semantic HTML usage" flag on 3 pages.

**Fix:** in the CMS, re-save each section heading as Heading 2. If content is stored as markdown, check the renderer converts `##` to `<h2>` rather than a styled `<p>` or `<div>`.

---

### Bug 5 — Low text-to-HTML ratio on 54 of 60 pages

The audit's biggest volume warning, and it is the technical expression of a content problem. Your homepage ships roughly 245,000 characters of HTML to deliver about 340 words of readable text. The ratio is heavily weighted towards code, animation and framework payload rather than the words a buyer or a search engine actually reads.

Two levers, and the first matters far more:

1. **Add real body copy to the thin pages.** The homepage block in Part 3 fixes the worst offender on its own. This also clears the "Low word count" flag on 2 pages and "Content not optimized" on 2 pages.
2. **Reduce the payload.** Ask the developer to check for unused component imports and oversized inline data in the Next.js server payload. Lower priority — do it after the content work.

---

## PART 2 — THE TECHNICAL ISSUE LIST

### What passed — genuinely good news

No 4xx or 5xx errors. No broken internal or external links. No broken images. No duplicate titles. No duplicate content. Valid robots.txt with a correct `Sitemap:` directive and — a nice touch — explicit access granted to GPTBot, ClaudeBot, PerplexityBot and Google-Extended. Valid sitemap index. `llms.txt` present and correctly formatted. HTTPS clean with no mixed content, valid certificate, modern protocol. No structured data errors. Viewport configured. Encoding and doctype declared. No frames, no underscores in URLs, no excessive URL parameters.

For a site that went through a WordPress-to-Next.js migration, that is a solid foundation. The problems that remain are about **reach and depth**, not breakage.

### What failed — in priority order

| # | Issue | Failed | Priority |
|---|---|---|---|
| 1 | Orphaned sitemap pages | 263 of 317 | **CRITICAL** |
| 2 | Pages with only one internal link | 34 of 68 | **CRITICAL** |
| 3 | Page crawl depth (4+ clicks from home) | 16 of 83 | High |
| 4 | Low text-to-HTML ratio | 54 of 60 | High |
| 5 | Temporary redirects (302 instead of 301) | 21 | High |
| 6 | Blocked from crawling | 5 of 65 | High |
| 7 | Links lead to HTTP pages on an HTTPS site | 11 of 1,052 | Medium |
| 8 | Permanent redirects in internal links | 18 | Medium |
| 9 | Nofollow attributes on internal links | 3 of 1,055 | Medium |
| 10 | Missing H1 | 1 of 60 | Medium |
| 11 | Low word count | 2 of 60 | Medium |
| 12 | Content not optimised | 2 of 60 | Medium |
| 13 | Low semantic HTML usage | 3 of 60 | Medium |
| 14 | Links with no anchor text | 4 of 1,074 | Low |
| 15 | Links with non-descriptive anchor text | 1 of 864 | Low |
| 16 | No HSTS support | 3 of 3 | Low |

---

### 1 & 2 & 3 — Orphaned pages, single-link pages, crawl depth

All three are the same problem wearing different hats, and Bug 1 above is the fix. Once the services hub, footer links and crawlable blog pagination are in, all three counts should collapse together. Re-run the audit two weeks after and expect orphans to drop from 263 towards single figures.

**Rule of thumb for the developer:** every page that matters should be reachable in three clicks from the homepage, and should have at least three internal links pointing at it.

---

### 5 — Twenty-one temporary redirects **fix these**

A 302 tells Google "this move is temporary, keep the old URL indexed and don't pass the ranking value across". A 301 says "this is permanent, transfer everything". Twenty-one of your redirects are currently 302s.

Given the WordPress-to-Next.js migration history, these are almost certainly old post URLs pointing at new ones — and they are leaking the ranking value those old URLs earned.

**Fix:** in `next.config.js`, every entry in the `redirects()` array needs `permanent: true`. If any redirects are handled at the nginx layer instead, change `return 302` to `return 301` in the server block. Pull the full list from Site Audit → Issues → "Temporary redirects" and convert all 21.

---

### 6 — Five pages blocked from crawling **check these**

Your robots.txt disallows `/admin/`, `/build/`, `/demo/`, `/fonts/`, `/web/`, `/404`, `/404.html`, `/page-not-found` and `/error`. Those are all correct and intentional.

But the audit found five pages that are **linked from your site** and also blocked — which means either a real page is sitting under one of those disallowed paths, or something carries a `noindex` tag it shouldn't.

**Action:** open Site Audit → Issues → "Blocked from crawling", export the five URLs, and check each. If any is a live page you want ranking, either move it out of the disallowed path or remove the block. This one needs eyes on the list before a fix can be written.

---

### 7 & 8 — Internal links pointing at HTTP or at redirects

Eleven internal links point to `http://` versions of your own pages, and 18 point at URLs that then redirect. Each one wastes a step: the visitor and the crawler are sent to an address that immediately forwards them somewhere else. Small individually, but it is friction on every crawl.

**Fix:** search the codebase for hard-coded `http://jeromejoseph.com` and replace with `https://`. Then export the 18 redirected links and update each source link to point at the final destination URL directly.

**Related, and worth fixing while in there:** `https://jeromejoseph.com/keynotes/` (with trailing slash) still returns 200 rather than redirecting to the non-slash version. This was flagged in an earlier audit and has not been resolved. Add a trailing-slash normalisation rule so one canonical form serves and the other 301s to it.

---

### 9 — Three internal links marked nofollow

A `nofollow` on an internal link tells Google not to pass value through it. On your own site that is almost always a mistake — you are declining to recommend your own page.

**Fix:** find the three links and remove `rel="nofollow"`. The only legitimate internal use is a login or admin link, which you would not want crawled anyway.

---

### 10, 11, 12, 13 — Missing H1, thin content, weak semantic markup

One page has no H1 at all. Two pages fall below the word-count threshold. Two are flagged as unoptimised, three as using weak semantic HTML.

The homepage is one of the low-word-count pages — Part 3 fixes it. For the rest, export the URLs from Site Audit and check each against the same standard: one H1 containing the target phrase, 800+ words of genuine copy, proper `<h2>` markup for sections, and `<article>` / `<section>` / `<header>` elements rather than nested `<div>`s.

---

### 14 & 15 — Links with no or weak anchor text

Four links have no anchor text — usually an image or icon wrapped in an `<a>` tag with no `aria-label` or alt text. One uses non-descriptive text such as "click here" or "read more".

**Fix:** give every image link a descriptive `alt` attribute, and replace generic anchor text with the destination's actual subject — "read our guide to sales coaching in Singapore" rather than "read more". This is also an accessibility improvement for screen-reader users.

**Also worth noting:** 2,799 image ALT attribute checks ran, with a warning on missing ALTs. Descriptive alt text on your keynote and event photography is a quiet win — it feeds Google Images, which matters more for a speaker than for most businesses.

---

### 16 — No HSTS

Your site correctly redirects HTTP to HTTPS, but does not send the `Strict-Transport-Security` header telling browsers to *always* use HTTPS. Minor, and more a security hardening item than an SEO one.

**Fix:** add to the nginx server block:

```
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

Start with a shorter `max-age` if the developer wants to test first.

---

## PART 3 — PAGE BY PAGE

### 1. Homepage — https://jeromejoseph.com/

**Targeted keywords in the export:** inspirational speakers singapore, book a keynote speaker

**The core problem: the word "Singapore" does not appear once in your visible homepage copy.** Neither does "book a keynote speaker", "professional speaker" or "motivational speaker". Your homepage carries roughly 340 words of readable text — the rest is animation, imagery and navigation. For a Hall of Fame speaker based in Singapore, that is a world-class showroom with no signage on the street. It is also why the homepage appears in the low word count and low text-to-HTML failures.

**Title — CRITICAL**

Currently:
> Dr. Jerome Joseph | Global AI Keynote Speaker & Corporate Trainer

Replace with:
> Dr Jerome Joseph | AI Keynote Speaker Singapore & Global

**Meta description — CRITICAL**

Currently:
> Dr. Jerome Joseph is a global AI keynote speaker, corporate trainer and brand strategist delivering keynotes, workshops, coaching and advisory worldwide.

Replace with:
> Book Dr Jerome Joseph, Hall of Fame keynote speaker based in Singapore. AI, brand and sales keynotes delivered to 1,000+ brands across 40 countries.

**H1 — CRITICAL**

Currently:
> Dr. Jerome Joseph - Global AI Keynote Speaker, Brand Thought Leader and Strategic Advisor

Replace with:
> Dr Jerome Joseph — AI Keynote Speaker in Singapore, Brand Thought Leader and Strategic Advisor

**Add a body copy block — CRITICAL.** Place directly beneath the hero or above "WHY CHOOSE Dr. Jerome?". Copy and paste as is:

> **Singapore's Most Sought-After Keynote Speaker on AI, Brand and Sales**
>
> Based in Singapore and speaking across 40 countries, Dr Jerome Joseph is one of Asia's most in-demand professional speakers for conferences, leadership summits and corporate events. Over 30 years he has worked with more than 1,000 brands and influenced over 1.2 million people — from boardrooms in Singapore to main stages across Asia Pacific, the Middle East, Europe and the United States.
>
> Organisations book Dr Jerome as an inspirational keynote speaker when the stakes are high: a national conference, an annual leadership kick-off, a sales convention, a transformation launch. He blends the credibility of a former CEO of a publicly listed agency with the stagecraft of a Certified Speaking Professional and Global Speaking Fellow — and the only Asian speaker ranked No. 2 Global Brand Thought Leader in the world, twice.
>
> **Signature keynote themes:** AI and the future of work · brand as a growth engine · personal branding and executive influence · the future of selling · culture and branded customer experience.
>
> **Book a keynote speaker for your next event.** Tell us your date, audience and outcome, and we will come back within one working day with availability and a tailored session outline.

**Add landing page links to the homepage.** Within or beneath that block, link out to your strongest regional landing pages — AI keynote speaker in [Singapore](/ai-keynote-speaker-singapore), [Dubai](/ai-keynote-speaker-dubai), [India](/ai-keynote-speaker-india), [Japan](/ai-keynote-speaker-japan), [Australia](/ai-keynote-speaker-australia). This starts solving Bug 1 from the most powerful page on the site.

**Four factual and consistency fixes:**

1. It says *"Author of 12 best-selling books"*. Your speaker profile says 14. Confirm the correct figure and make it consistent everywhere — a mismatched credential is exactly what a procurement team notices.
2. *"Over 1.2 million lives impacted through his programs"* → **programmes**.
3. *"captivate and energize your audience"* → **energise**.
4. *"Dr."* with a full stop appears throughout; your brand standard is **Dr** without one. Worth aligning site-wide while the developer is in there.

**Embed the showreel.** The audit flags no video on the page. "Play showreel" opens a player rather than embedding one. Place the YouTube showreel as a genuine embedded player in the page body, under a heading such as "Watch Dr Jerome Joseph on stage". Video keeps visitors on the page longer, and dwell time feeds rankings.

**On the "add an aggregate rating" suggestion — do not do this.** The tool recommends star-rating markup. Google explicitly does not allow a business to publish review or rating markup about *itself* on its own site; it is treated as self-serving and can cost you rich results across the domain. If you want the credibility signal, publish named client testimonials as visible page content with the person's name, role and organisation. That earns trust with the buyer, which matters more here than a star in the listing.

---

### 2. Sales page — https://jeromejoseph.com/sales-training-singapore

**Targeted keywords:** sales training programs, sales coaching singapore, sales training singapore, sales coaching programs

**The core problem: the phrase "sales coaching" appears zero times on a page targeting four sales coaching keywords.** So do "B2B sales", "objection handling", "role plays" and "conversion rates" — the exact vocabulary a Head of Sales searches with. The page is strong at 3,000+ words, but it talks about *training* only, never *coaching*.

**Title**

Currently:
> Sales Training Singapore | Professional Sales Courses | Dr. Jerome Joseph

Replace with:
> Sales Training & Coaching Singapore | Dr Jerome Joseph

**Meta description**

Currently:
> Supercharge sales performance with bespoke sales training programmes in Singapore by Dr. Jerome Joseph. Learn consultative selling & AI sales advantages.

Replace with:
> Sales training and sales coaching programmes in Singapore for B2B and enterprise teams. Consultative selling, objection handling and AI-enabled selling.

**H1**

Currently:
> Sales Training Singapore for High-Performance B2B and Enterprise Teams

Replace with:
> Sales Training and Sales Coaching Programmes in Singapore for High-Performance B2B Teams

**Add a new section — CRITICAL.** Place after "Building Sales Effectiveness Through Strategy and Leadership". Copy and paste:

> **Sales Coaching in Singapore: Where Training Becomes Performance**
>
> Training changes what a salesperson knows. Coaching changes what they do on Monday morning. Our sales coaching programmes in Singapore sit alongside the training itself — working with sales managers and their teams on live deals, real pipelines and the conversations that are actually stalling.
>
> **What sales coaching covers:**
> - **Objection handling** — turning price, timing and "we already have a supplier" from a dead end into a diagnostic conversation
> - **Role plays on live opportunities** — rehearsing the meeting that matters before it happens, not after it is lost
> - **Deal reviews** — coaching sales managers to run reviews that improve win rates rather than simply reporting on them
> - **Conversion rates through the funnel** — finding the specific stage where B2B sales deals are leaking, and fixing that stage
> - **Coaching the coach** — equipping sales managers to sustain performance long after the programme ends
>
> The result is a measurable shift in win rates and average deal size, not a well-received workshop that fades in a fortnight.

**Also link from this page to `/ai-sales-training`** — a strong landing page currently orphaned.

**One note on spelling.** The audit flags "sales training programs" and "sales coaching programs" as missing. That is the American spelling; you correctly use "programmes". Google treats the two as the same word, so do not corrupt your British English to satisfy the tool. Ignore that flag.

---

### 3. https://jeromejoseph.com/blog/leadership-coaching-skills-singapore

**Targeted keyword:** leadership coaching · **Highest priority score in the export (1.33)**

**Title** — currently truncated to `Leadership Coaching Skills Singapore HR Leaders Need in 202…`

Replace with:
> Leadership Coaching Skills Singapore HR Leaders Need

**Meta description** — currently truncated mid-word at "the eight most important coac…"

Replace with:
> The eight leadership coaching skills Singapore HR leaders need to build stronger managers. Practical executive coaching guidance from Dr Jerome Joseph.

**H1** — keep. "The 8 Leadership Coaching Skills Singapore HR Leaders Need Right Now" is strong.

**Expand the article.** At roughly 1,400 words it is shorter than the pages outranking it. Take it past 1,800 by adding two sections, working these missing terms in naturally: *executive coaching, coaching programmes, senior leaders, professional coaching, professional development, coaching engagements, effective leadership coach, leadership skills*.

- **"Executive Coaching vs Leadership Coaching: What Senior Leaders Actually Need"** — the distinction between coaching a senior leader on strategic identity and coaching a manager on team performance. This section alone captures most of the missing vocabulary.
- **"How to Structure Coaching Engagements That Stick"** — cadence, contracting, measurement, and how coaching programmes integrate with professional development plans.

---

### 4. https://jeromejoseph.com/blog/best-ai-keynote-speaker-and-trainer-in-singapore-dr-jerome-joseph

**Targeted keyword:** artificial intelligence speaker

**The core problem: this page never says "artificial intelligence".** It says "AI" 19 times and spells the phrase out only twice, buried in the body. When someone searches "artificial intelligence speaker", Google looks for that concept expressed in full in the title, H1 and opening paragraph.

**Title** — currently truncated to `Best AI Keynote Speaker and Trainer in Singapore | Dr Jerom…`

Replace with:
> Artificial Intelligence Keynote Speaker Singapore

**Meta description** — currently the generic blog fallback.

Replace with:
> Looking for an artificial intelligence speaker in Singapore? Dr Jerome Joseph delivers AI keynotes for conferences, summits and leadership events.

**H1 — CRITICAL.** Currently a copy of the old title, pipe symbol and all:

> Best AI Keynote Speaker and Trainer in Singapore | Dr Jerome Joseph

A pipe in an H1 reads as a filename, not a headline. Replace with:

> The Best Artificial Intelligence (AI) Keynote Speaker and Trainer in Singapore

**Rewrite the opening paragraph** so the full phrase lands in the first 100 words:

> Finding the right artificial intelligence speaker for your event is harder than it looks. Plenty of speakers can explain what AI is. Far fewer can stand in front of 500 leaders and make them understand what it means for their business on Monday morning — and fewer still can do it without either frightening the room or overselling the technology.

**Add structure.** Only one H2 across 1,500 words. Add:
- Why Artificial Intelligence Keynotes Are in Demand Across Asia
- What Makes an Effective AI Speaker for Your Event
- AI Keynote Topics for Leadership, Sales and Marketing Audiences
- How to Find the Perfect Speaker for Your Conference

*See Part 4 — this page's role changes now that the landing pages are in view.*

---

### 5. https://jeromejoseph.com/blog/how-can-a-keynote-speaker-in-singapore-transform-corporate-learning-and-brand-leadership

**Targeted keyword:** keynote speaker singapore

**The problem is not this page — it is that it is fighting your homepage.** The export says it plainly: your homepage already ranks **position 1** for "keynote speaker singapore". This post targets the same phrase, so Google must choose between two of your pages. Two doors to the same room, and it keeps sending people to the wrong one.

The page also over-uses the exact phrase, and packs 18 subheadings into roughly 820 words — under 50 words per section. It reads as an outline, not an article.

**The fix, in order:**

1. **Stop targeting "keynote speaker singapore" here.** Retarget to *how a keynote speaker transforms corporate learning* — the question it actually answers.
2. **Reduce the exact phrase** in the body to two or three natural uses.
3. **Link from this page to your homepage** with the anchor "keynote speaker in Singapore". Pass authority upwards rather than competing.
4. **Merge the thinnest sections.** Eighteen headings on 820 words should become six or seven developed sections.

**Title** — currently truncated to `Keynote Speaker Singapore for AI and Branding | Dr Jerome J…`

Replace with:
> How Keynote Speakers Transform Corporate Learning

**Meta description** — currently truncated at "personal br…"

Replace with:
> How the right keynote speaker turns a conference session into lasting corporate learning, brand leadership and behaviour change across the business.

**H1** — keep as is.

---

### 6. https://jeromejoseph.com/blog/corporate-training-in-singapore-how-to-choose-the-right-program-for-maximum-business-impact

**Targeted keywords:** corporate training, training program

**Two problems. First, it is thin** — roughly 700 words carrying seven major sections, on a topic where competing pages run to 2,000+. **Second, it is over-optimised**: "corporate training" appears 13 times in 700 words, roughly once every two sentences. Repeating a phrase that hard now signals low quality, not relevance.

**Title** — currently truncated to `Corporate Training in Singapore: How to Choose the Right Pr…`

Replace with:
> How to Choose Corporate Training in Singapore

**Meta description** — currently the generic blog fallback.

Replace with:
> A practical guide to choosing corporate training in Singapore: how to assess trainers, match programmes to business goals and measure real ROI.

**H1** — keep as is.

**Fix the subheadings — CRITICAL.** They currently read:

> Section 1: The State of Corporate Training in Singapore – Trends & Opportunities
> Section 2: The Role of a Corporate Trainer – Skills, Experience & Impact
> Section 3: How to Identify the Best Corporate Training for Your Team – Criteria & Checklist
> Section 4: Case Studies – Companies That Saw Measurable Growth After Training
> Section 5: ROI of Corporate Training – How to Measure Success

"Section 1:" is a document artefact — it belongs in a Word file, not on a web page, and it pushes the useful words further from the start of the heading. Replace with:

> The State of Corporate Training in Singapore: Trends and Opportunities
> What Separates a Good Corporate Trainer From a Great One
> How to Choose the Right Training Programme for Your Team
> Case Studies: Measurable Growth After Training
> How to Measure the ROI of Your Training Investment

**Expand to 1,500+ words** and, as you do, replace roughly half the "corporate training" mentions with *training programmes*, *training courses*, *learning and development* and *leadership training*. Relevance stays; the repetition problem disappears. **Link to `/corporate-training` and `/ai-adoption-training-for-organisations`** while you are in there.

---

### 7. https://jeromejoseph.com/blog/best-ai-keynote-speaker-singapore

**Targeted keyword:** keynote speaker · **Highest opportunity score in the export (0.97)**

The strongest of the blog set — good structure, eight clear H2s, sensible flow. Needs depth rather than repair.

**Title** — currently truncated to `Best AI Keynote Speaker Singapore | Global Innovation Keyno…`

Replace with:
> Best AI Keynote Speaker Singapore | Dr Jerome Joseph

**Meta description** — currently truncated at "conferences and su…"

Replace with:
> Book Singapore's leading AI keynote speaker. Dr Jerome Joseph delivers high-impact AI, innovation and leadership keynotes for conferences worldwide.

**H1** — keep as is.

**Expand from 912 words to 1,500+**, working in vocabulary the competing pages use and this one does not: *keynote speech, professional speaker, motivational speaker, excellent keynote*. Best home for it is a new section:

> **What Makes an Excellent Keynote Speech, Not Just a Good One**

Cover: the difference between a motivational speaker and a professional speaker with domain expertise; how a keynote speech is structured for a specific audience outcome; what event organisers should ask for before confirming.

---

### 8. https://jeromejoseph.com/blog/9-proven-sales-methodologies-every-sales-leader-should-know

**Targeted keyword:** sales methods

**No H2 tags at all** — see Bug 4. On an article listing nine methodologies this is the highest-value structural fix on the site: nine methodology names should be nine H2 headings. Done properly, the page becomes eligible for Google's "jump to section" links.

**Title** — currently truncated to `Sales Methodologies Compared: MEDDIC, SPIN, Challenger & Mo…`

Replace with:
> 9 Sales Methodologies Compared: MEDDIC, SPIN, Challenger

**Meta description** — currently fine. Leave as is.

**H1** — currently "9 Proven Sales Methodologies Every Sales Leader Should Know". Replace with:

> 9 Proven Sales Methods and Methodologies Every Sales Leader Should Know

**Add an opening paragraph** using the target phrase and the missing vocabulary:

> Every sales team already has a sales method — most have simply never written it down. That is the real problem. When each rep runs their own approach to complex deals, pipeline reviews become guesswork and coaching becomes opinion. A shared selling methodology gives your team one language for how deals progress, from first conversation to signature.

Work in as you expand: *complex deals, Neil Rackham, products or services, selling methodology, sales strategies, Challenger sales methodology, implementing a new sales methodology*. The last deserves its own closing section: **"How to Implement a New Sales Methodology Without Losing a Quarter"**.

---

### 9. https://jeromejoseph.com/blog/how-modern-sales-training-in-singapore-creates-sales-teams-that-perform

Not in the ideas export as a target page, but it surfaced as a problem: it ranks **position 7 for "sales coaching singapore"**, ahead of your actual sales services page. Your blog post is outranking the page that generates enquiries.

**Two fixes:**

1. **No H2 tags** — same as #8. Mark the section headings up properly.
2. **Link to /sales-training-singapore** using the anchor "sales coaching in Singapore", ideally in the first third of the article. That tells Google which page you want ranking for the commercial term, and sends the reader to the page with the enquiry form.

---

## PART 4 — THE CANNIBALISATION CLUSTERS

Cannibalisation is when several of your own pages chase the same phrase. Google picks one — often not the one you want — and the rest dilute each other. The orphaned landing pages change the picture here, because in two of three clusters the page that *should* win is one nothing currently links to.

### Cluster A — "keynote speaker singapore"
| Page | Action |
|---|---|
| **https://jeromejoseph.com/** | **KEEP as target** — already ranks position 1 |
| /keynotes | **SUPPORT** — link up to the homepage; keep targeting "global keynote speaker" |
| /blog/how-can-a-keynote-speaker-in-singapore-transform-corporate-learning-and-brand-leadership | **RETARGET** to corporate learning; de-optimise the exact phrase; link up to the homepage |

### Cluster B — "AI keynote speaker Singapore" **CRITICAL — revised**
| Page | Action |
|---|---|
| **/ai-keynote-speaker-singapore** | **MAKE THIS THE TARGET PAGE** — 2,930 words, correct title, description and H1, currently orphaned |
| /blog/best-ai-keynote-speaker-singapore | **SUPPORT** — link up with the anchor "AI keynote speaker in Singapore" |
| /blog/best-ai-keynote-speaker-and-trainer-in-singapore-dr-jerome-joseph | **MERGE then 301 redirect** into /blog/best-ai-keynote-speaker-singapore |

You have three pages chasing this phrase, and the strongest of the three is the one with no links pointing to it. Link the landing page from the homepage, `/keynotes` and the footer; point both blog posts up at it; and merge the weaker of the two blog posts away. That is the single most commercially valuable sequence in this document.

The two blog posts are near-identical in intent. Move any unique content from the "and trainer" version into the other, then 301 redirect it in `next.config.js` with `permanent: true`. If you would rather keep both, the second must be genuinely differentiated — retargeted to **"AI trainer Singapore"** and rewritten around training and workshops rather than keynotes. Merging is cleaner.

### Cluster C — "sales coaching / sales training Singapore"
| Page | Action |
|---|---|
| **/sales-training-singapore** | **KEEP as the money page** — add the sales coaching section from Part 3 |
| /ai-sales-training | **SUPPORT** — currently orphaned; link from the sales page and footer |
| /blog/how-modern-sales-training-in-singapore-creates-sales-teams-that-perform | **SUPPORT** — link up with the anchor "sales coaching in Singapore" |

---

## PART 5 — ON THE BACKLINK SUGGESTIONS

The ideas export lists dozens of domains to chase. Most are not worth your time, and a few would actively hurt you.

**Worth pursuing — genuine authority and relevance:**
- `globalspeakersfederation.net`, `asiaspeakers.org`, `speakin.co`, `5-sterne-redner.de`, `allamericanspeakers.com`, `teamwass.com` — speaker federations and bureaux. A complete, current profile on each is a legitimate and valuable listing.
- `thriveglobal.com`, `worldfinancialreview.com` — contributed thought-leadership articles, earned by pitching rather than requesting.
- `libsyn.com`, `podscan.fm`, `iheart.com` — podcast appearances. The natural by-product of guesting, not something to chase directly.
- `britishcouncil.org`, `ntuc.org.sg`, `ask.gov.sg` — institutional Singapore domains, only reachable through a genuine partnership or programme listing.

**Ignore entirely:** `aweblist.org`, `yoomark.com`, `secretsearchenginelabs.com`, `freead1.com`, `bresdel.com`, `viesearch.com`, `blogalia.com`, `linqto.me`, `enterprisezone.cc`, `abadis.ir`, `yahoo.com`. Directory and link-farm domains. Given that an earlier audit already flagged spam links on your profile for potential disavowal, adding more of the same is the last thing this domain needs.

---

## PART 6 — SEQUENCED ACTION PLAN

### Week 1 — Developer: reach and discovery (highest impact)
1. Build the services hub linking to all 95 landing pages, grouped by theme and region (Bug 1)
2. Add the strongest landing pages to the footer on every page (Bug 1)
3. Make blog pagination server-rendered and crawlable (Bug 1)
4. Remove the title and description truncation from the blog metadata generator (Bug 2)
5. Ship the new titles and meta descriptions for all nine pages in Part 3
6. Add the two missing meta descriptions in the CMS (Bug 3)

### Week 2 — Developer: technical clean-up
7. Convert all 21 temporary redirects to `permanent: true` (Issue 5)
8. Export and check the 5 blocked pages (Issue 6)
9. Fix the 11 HTTP internal links and 18 links pointing at redirects (Issues 7 & 8)
10. Add trailing-slash normalisation for `/keynotes/` and similar
11. Remove `rel="nofollow"` from the 3 internal links (Issue 9)
12. Fix H2 markup on the two sales blog posts (Bug 4)
13. Add the HSTS header (Issue 16)
14. 301 redirect the duplicate AI keynote post (Cluster B)

### Week 3 — Copy
15. Add the homepage Singapore block, landing page links, and fix the book count, "programs" and "energize"
16. Add the sales coaching section to /sales-training-singapore
17. Fix the "Section 1:" headings on the corporate training post
18. Embed the showreel video on the homepage
19. Fix the missing H1 and add alt text to the flagged images

### Weeks 4–6 — Content depth
20. Expand the leadership coaching, corporate training and AI keynote posts to 1,500–1,800 words
21. Add the internal links resolving Clusters A, B and C
22. Publish named client testimonials as visible page content — instead of rating markup

### Week 7 — Re-audit
23. Re-run Site Audit. Orphaned pages should fall from 263 towards single figures, and crawl coverage should rise from 93 pages to 300+. **Expect new issues to appear** — that is a good sign, not a bad one. It means the crawler is finally reaching the 224 pages it previously could not see, and any fallback descriptions or thin content on those pages will surface for the first time.

---

**Expected timing:** title and description fixes typically show in Google within one to three weeks of recrawl. The internal linking work compounds over four to eight weeks as Google discovers and begins ranking the 263 pages it currently cannot reach. Content expansion is the slowest to pay but the most durable.
