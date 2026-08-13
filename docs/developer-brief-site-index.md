# Developer Brief — Site Index Page and Internal Linking Fix
**jeromejoseph.com · 13 August 2026**

---

## Why this work matters

The site has **317 pages in the sitemap**, but only **54 of them have an internal link pointing to them**. The other **263 pages are orphaned** — Google cannot reach them by following links, so they are effectively invisible in search.

Two causes:

1. **The 95 landing pages** (`/ai-keynote-speaker-*`, `/ai-training-*`, `/sales-training-*` etc.) are not linked from anywhere on the site. They exist only in `sitemap-landing.xml`.
2. **The blog index at `/blogs` renders only 9 post links.** There are 210 posts. The remaining ~200 sit behind JavaScript pagination that crawlers cannot follow.

This brief covers four tasks that fix both.

---

## TASK 1 — Create the Site Index page (priority)

**Route:** `/site-index`

**Page metadata:**
- Title: `Site Index | Dr Jerome Joseph`
- Meta description: `Browse every page on jeromejoseph.com — keynote speaking, AI training, sales training and corporate programmes, organised by topic and region.`
- Indexable — do **not** add `noindex` or `nofollow`
- Add the URL to `sitemap-main.xml`

**Content:** use the HTML in Appendix A below, verbatim. It contains 136 links across 12 grouped sections.

**Styling:** style the `.site-index`, `.site-index__inner`, `.site-index__intro` and `.site-index__list` classes to match the existing site design system. A two- or three-column layout for the `<ul>` lists works well on desktop, single column on mobile.

**Requirements:**
- All links must be genuine server-rendered `<a href>` elements in the initial HTML — not JavaScript-injected
- Keep the `<h2>` headings as headings; they tell Google how the pages group together
- Do not add `rel="nofollow"` to any link on this page

---

## TASK 2 — Add "Site Index" to the global footer

Add a link to `/site-index` in the site footer, alongside the existing Privacy Policy / Terms links. Small text is fine — this link is primarily for crawlers.

**Anchor text:** `Site Index`

This must appear on **every page** of the site, so every page is within two clicks of the index.

---

## TASK 3 — Make blog pagination crawlable

The paginated URLs **already exist and work**: `/blogs/page/2` through `/blogs/page/24`. They are in `sitemap-main.xml`. The only problem is that `/blogs` does not link to them in a way a crawler can follow.

**Fix:** replace the JavaScript pagination control on `/blogs` with server-rendered pagination — real `<a href="/blogs/page/2">` elements present in the initial HTML response.

Standard numbered pagination (`1 2 3 … 24`) with Previous / Next links is fine. The requirement is simply that the `href` values exist in the HTML source before JavaScript runs.

**Verification:** `curl https://jeromejoseph.com/blogs | grep 'blogs/page'` should return multiple matches.

---

## TASK 4 — Rename six landing pages (content change, no redirects)

These six pages currently claim "Best Keynote Speaker" in six different countries. Shown side by side they create a credibility problem for visitors, and the superlative adds no search value.

**Change the `<h1>`, `<title>` and any in-body headline. Do NOT change the URLs — no redirects needed.**

| URL (unchanged) | New H1 | New title tag |
|---|---|---|
| `/best-keynote-speaker-asia` | Keynote Speaker in Asia | Keynote Speaker in Asia \| Dr Jerome Joseph |
| `/best-keynote-speaker-dubai` | Keynote Speaker in Dubai | Keynote Speaker in Dubai \| Dr Jerome Joseph |
| `/best-keynote-speaker-in-india` | Keynote Speaker in India | Keynote Speaker in India \| Dr Jerome Joseph |
| `/best-keynote-speaker-in-malaysia` | Keynote Speaker in Malaysia | Keynote Speaker in Malaysia \| Dr Jerome Joseph |
| `/best-keynote-speaker-in-vietnam` | Keynote Speaker in Vietnam | Keynote Speaker in Vietnam \| Dr Jerome Joseph |
| `/best-keynote-speaker-qatar` | Keynote Speaker in Qatar | Keynote Speaker in Qatar \| Dr Jerome Joseph |

Also remove the word "best" from any body copy on these pages that claims to be the best speaker in that market. Factual statements about experience, clients and track record stay as they are.

---

## Acceptance criteria

- [ ] `/site-index` is live, indexable, and returns all 136 links in the raw HTML (`curl` test, not browser)
- [ ] "Site Index" appears in the footer on every page
- [ ] `curl https://jeromejoseph.com/blogs` returns links to `/blogs/page/2` and beyond
- [ ] The six landing pages no longer use "best" in their H1 or title
- [ ] `/site-index` is present in `sitemap-main.xml`
- [ ] No links on `/site-index` carry `rel="nofollow"`

---

## After deployment

Re-run the Site Audit two weeks after these changes go live. Expected: orphaned pages drop from 263 towards single figures, and crawled pages rise from 93 to 300+.

**New issues will appear in that report.** This is expected and is a sign the work succeeded — the crawler is finally reaching 224 pages it previously could not see, so any thin content or missing descriptions on those pages will surface for the first time.

---

## Appendix A — Site Index page HTML

Use verbatim. 136 links, 12 sections.

```html
<section class="site-index">
  <div class="site-index__inner">

    <h1>Site Index</h1>
    <p class="site-index__intro">Every page on jeromejoseph.com, organised by topic. Dr Jerome Joseph delivers keynotes, corporate training and strategic advisory across 40 countries.</p>

    <h2>Main Pages</h2>
    <ul class="site-index__list">
      <li><a href="/">Home</a></li>
      <li><a href="/about">About Dr Jerome Joseph</a></li>
      <li><a href="/keynotes">Keynotes</a></li>
      <li><a href="/corporate-training">Corporate Training</a></li>
      <li><a href="/ai">AI Programmes</a></li>
      <li><a href="/personal-brand-coaching">Personal Brand Coaching</a></li>
      <li><a href="/strategic-advisory">Strategic Advisory</a></li>
      <li><a href="/meeting-planners">For Meeting Planners</a></li>
      <li><a href="/books">Books</a></li>
      <li><a href="/videos">Videos</a></li>
      <li><a href="/online-academy">Online Academy</a></li>
      <li><a href="/blogs">Blog</a></li>
      <li><a href="/contact-us">Contact</a></li>
    </ul>

    <h2>AI Keynote Speaking by Region</h2>
    <ul class="site-index__list">
      <li><a href="/ai-keynote-speaker-singapore">AI Keynote Speaker in Singapore</a></li>
      <li><a href="/ai-keynote-speaker-asia">AI Keynote Speaker in Asia</a></li>
      <li><a href="/ai-speaker-southeast-asia">AI Speaker in Southeast Asia</a></li>
      <li><a href="/ai-keynote-speaker-india">AI Keynote Speaker in India</a></li>
      <li><a href="/ai-keynote-speaker-dubai">AI Keynote Speaker in Dubai</a></li>
      <li><a href="/ai-keynote-speaker-japan">AI Keynote Speaker in Japan</a></li>
      <li><a href="/ai-keynote-speaker-south-korea">AI Keynote Speaker in South Korea</a></li>
      <li><a href="/ai-keynote-speaker-indonesia">AI Keynote Speaker in Indonesia</a></li>
      <li><a href="/ai-keynote-speaker-philippines">AI Keynote Speaker in the Philippines</a></li>
      <li><a href="/ai-keynote-speaker-thailand">AI Keynote Speaker in Thailand</a></li>
      <li><a href="/ai-keynote-speaker-vietnam">AI Keynote Speaker in Vietnam</a></li>
      <li><a href="/ai-keynote-speaker-maldives">AI Keynote Speaker in the Maldives</a></li>
      <li><a href="/ai-keynote-speaker-australia">AI Keynote Speaker in Australia</a></li>
      <li><a href="/ai-keynote-speaker-uk">AI Keynote Speaker in the United Kingdom</a></li>
    </ul>

    <h2>Keynote Topics</h2>
    <ul class="site-index__list">
      <li><a href="/leadership-keynote-speaker">Leadership Keynote Speaker</a></li>
      <li><a href="/future-of-work-keynote-speaker">Future of Work Keynote Speaker</a></li>
      <li><a href="/future-of-selling-keynote-speaker">Future of Selling Keynote Speaker</a></li>
      <li><a href="/personal-branding-keynote-speaker">Personal Branding Keynote Speaker</a></li>
      <li><a href="/marketing-keynote-speaker-for-business">Marketing Keynote Speaker</a></li>
      <li><a href="/business-keynote-speaker-corporate-events">Business Keynote Speaker for Corporate Events</a></li>
      <li><a href="/culture-transformation-speaker">Culture Transformation Speaker</a></li>
      <li><a href="/internal-branding-speaker">Internal Branding Speaker</a></li>
      <li><a href="/sales-kickoff-speaker-for-corporates">Sales Kick-Off Speaker</a></li>
      <li><a href="/sales-motivation-speaker-for-corporates">Sales Motivation Speaker</a></li>
      <li><a href="/ai-keynote-speaker-for-corporate-conferences">AI Keynote Speaker for Corporate Conferences</a></li>
    </ul>

    <h2>Keynote Speaking by Region</h2>
    <ul class="site-index__list">
      <li><a href="/best-keynote-speaker-asia">Keynote Speaker in Asia</a></li>
      <li><a href="/best-keynote-speaker-in-india">Keynote Speaker in India</a></li>
      <li><a href="/best-keynote-speaker-in-malaysia">Keynote Speaker in Malaysia</a></li>
      <li><a href="/best-keynote-speaker-in-vietnam">Keynote Speaker in Vietnam</a></li>
      <li><a href="/keynote-speaker-and-trainer-vietnam">Keynote Speaker and Trainer in Vietnam</a></li>
      <li><a href="/keynote-speaker-hong-kong">Keynote Speaker in Hong Kong</a></li>
      <li><a href="/motivational-speaker-hong-kong">Motivational Speaker in Hong Kong</a></li>
      <li><a href="/best-keynote-speaker-dubai">Keynote Speaker in Dubai</a></li>
      <li><a href="/keynote-speaker-and-trainer-dubai">Keynote Speaker and Trainer in Dubai</a></li>
      <li><a href="/best-keynote-speaker-qatar">Keynote Speaker in Qatar</a></li>
    </ul>

    <h2>AI Training for Leaders and Teams</h2>
    <ul class="site-index__list">
      <li><a href="/ai-training">AI Training Programmes</a></li>
      <li><a href="/ai-training-for-business-leaders">AI Training for Business Leaders</a></li>
      <li><a href="/ai-training-for-executives-and-leaders">AI Training for Executives and Leaders</a></li>
      <li><a href="/ai-training-for-leadership-teams">AI Training for Leadership Teams</a></li>
      <li><a href="/ai-strategy-workshop-boards-directors">AI Strategy Workshop for Boards and Directors</a></li>
      <li><a href="/ai-adoption-training-for-organisations">AI Adoption Training for Organisations</a></li>
      <li><a href="/ai-productivity-training-for-teams">AI Productivity Training for Teams</a></li>
      <li><a href="/ai-training-for-hr-leaders">AI Training for HR Leaders</a></li>
      <li><a href="/ai-training-for-marketing-teams">AI Training for Marketing Teams</a></li>
    </ul>

    <h2>AI Training by Region</h2>
    <ul class="site-index__list">
      <li><a href="/ai-training-for-corporates-singapore">AI Training for Corporates in Singapore</a></li>
      <li><a href="/ai-training-for-corporates-malaysia">AI Training for Corporates in Malaysia</a></li>
      <li><a href="/ai-training-for-corporates-hong-kong">AI Training for Corporates in Hong Kong</a></li>
      <li><a href="/ai-training-india-corporates">AI Training for Corporates in India</a></li>
      <li><a href="/ai-training-indonesia-corporates">AI Training for Corporates in Indonesia</a></li>
      <li><a href="/ai-training-philippines-corporates">AI Training for Corporates in the Philippines</a></li>
      <li><a href="/ai-training-thailand">AI Training for Corporates in Thailand</a></li>
      <li><a href="/ai-training-vietnam-corporates">AI Training for Corporates in Vietnam</a></li>
      <li><a href="/ai-training-japan-corporates">AI Training for Corporates in Japan</a></li>
      <li><a href="/ai-training-south-korea-corporates">AI Training for Corporates in South Korea</a></li>
      <li><a href="/ai-training-for-corporates-dubai">AI Training for Corporates in Dubai</a></li>
      <li><a href="/ai-training-for-corporates-uae">AI Training for Corporates in the UAE</a></li>
      <li><a href="/ai-training-corporates-maldives">AI Training for Corporates in the Maldives</a></li>
      <li><a href="/ai-training-australia-corporates">AI Training for Corporates in Australia</a></li>
      <li><a href="/ai-training-uk-corporates">AI Training for Corporates in the United Kingdom</a></li>
    </ul>

    <h2>AI Training for Financial Services</h2>
    <ul class="site-index__list">
      <li><a href="/ai-speaker-for-financial-services">AI Speaker for Financial Services</a></li>
      <li><a href="/ai-sales-training-for-financial-services-teams">AI Sales Training for Financial Services Teams</a></li>
      <li><a href="/ai-training-for-banking-and-finance-teams">AI Training for Banking and Finance Teams</a></li>
      <li><a href="/ai-training-for-financial-advisors">AI Training for Financial Advisers</a></li>
      <li><a href="/ai-training-for-financial-planner">AI Training for Financial Planners</a></li>
      <li><a href="/ai-training-for-insurance-agents">AI Training for Insurance Agents</a></li>
      <li><a href="/ai-training-for-insurance-companies">AI Training for Insurance Companies</a></li>
      <li><a href="/ai-training-investment-banking">AI Training for Investment Banking</a></li>
      <li><a href="/ai-training-wealth-management-firms">AI Training for Wealth Management Firms</a></li>
      <li><a href="/ai-training-risk-compliance-teams">AI Training for Risk and Compliance Teams</a></li>
      <li><a href="/ai-training-fintech-companies">AI Training for Fintech Companies</a></li>
    </ul>

    <h2>AI Training for Sales Teams</h2>
    <ul class="site-index__list">
      <li><a href="/ai-sales-training">AI Sales Training</a></li>
      <li><a href="/ai-training-for-sales-teams-singapore">AI Training for Sales Teams in Singapore</a></li>
      <li><a href="/ai-training-for-real-estate-sales-teams">AI Training for Real Estate Sales Teams</a></li>
    </ul>

    <h2>Sales Training and Sales Leadership</h2>
    <ul class="site-index__list">
      <li><a href="/sales-training">Sales Training Programmes</a></li>
      <li><a href="/sales-training-singapore">Sales Training in Singapore</a></li>
      <li><a href="/consultative-selling-training">Consultative Selling Training</a></li>
      <li><a href="/sales-training-for-financial-services">Sales Training for Financial Services</a></li>
      <li><a href="/sales-training-for-financial-advisors">Sales Training for Financial Advisers</a></li>
      <li><a href="/sales-training-australia-corporates">Sales Training for Corporates in Australia</a></li>
      <li><a href="/b2b-sales-training-europe">B2B Sales Training in Europe</a></li>
      <li><a href="/sales-leadership-training-china">Sales Leadership Training in China</a></li>
      <li><a href="/sales-leadership-training-usa">Sales Leadership Training in the USA</a></li>
      <li><a href="/sales-leadership-training-middle-east">Sales Leadership Training in the Middle East</a></li>
      <li><a href="/b2b-sales-training-abu-dhabi">B2B Sales Training in Abu Dhabi</a></li>
      <li><a href="/sales-training-abu-dhabi-corporates">Sales Training for Corporates in Abu Dhabi</a></li>
      <li><a href="/sales-training-qatar-corporates">Sales Training for Corporates in Qatar</a></li>
      <li><a href="/sales-leadership-training-qatar">Sales Leadership Training in Qatar</a></li>
      <li><a href="/sales-training-bahrain-corporates">Sales Training for Corporates in Bahrain</a></li>
      <li><a href="/sales-leadership-training-oman">Sales Leadership Training in Oman</a></li>
      <li><a href="/financial-sales-training-oman">Financial Sales Training in Oman</a></li>
    </ul>

    <h2>Executive and Communication Training</h2>
    <ul class="site-index__list">
      <li><a href="/personal-branding-training-for-executives">Personal Branding Training for Executives</a></li>
      <li><a href="/digital-marketing-training-for-executives">Digital Marketing Training for Executives</a></li>
      <li><a href="/top-communication-skills-trainer">Communication Skills Training</a></li>
    </ul>

    <h2>Guides for Event Organisers</h2>
    <ul class="site-index__list">
      <li><a href="/how-to-choose-the-right-keynote-speaker">How to Choose the Right Keynote Speaker</a></li>
      <li><a href="/how-to-hire-an-ai-speaker-for-events">How to Hire an AI Speaker for Your Event</a></li>
    </ul>

    <h2>Online Courses</h2>
    <ul class="site-index__list">
      <li><a href="/courses/the-linkedin-personal-branding-masterclass">The LinkedIn Personal Branding Masterclass</a></li>
      <li><a href="/courses/global-brand-trends-mini-course">Global Brand Trends Mini-Course</a></li>
      <li><a href="/courses/brand-playbook-course">Brand Playbook Course</a></li>
      <li><a href="/courses/sales-mastery-e-learning-module">Sales Mastery E-Learning Module</a></li>
    </ul>

    <h2>Blog Archive</h2>
    <p>Browse all articles by Dr Jerome Joseph on AI, branding, sales, leadership and corporate training.</p>
    <ul class="site-index__list">
      <li><a href="/blogs">Blog — Latest Articles</a></li>
      <li><a href="/blogs/page/2">Blog — Page 2</a></li>
      <li><a href="/blogs/page/3">Blog — Page 3</a></li>
      <li><a href="/blogs/page/4">Blog — Page 4</a></li>
      <li><a href="/blogs/page/5">Blog — Page 5</a></li>
      <li><a href="/blogs/page/6">Blog — Page 6</a></li>
      <li><a href="/blogs/page/7">Blog — Page 7</a></li>
      <li><a href="/blogs/page/8">Blog — Page 8</a></li>
      <li><a href="/blogs/page/9">Blog — Page 9</a></li>
      <li><a href="/blogs/page/10">Blog — Page 10</a></li>
      <li><a href="/blogs/page/11">Blog — Page 11</a></li>
      <li><a href="/blogs/page/12">Blog — Page 12</a></li>
      <li><a href="/blogs/page/13">Blog — Page 13</a></li>
      <li><a href="/blogs/page/14">Blog — Page 14</a></li>
      <li><a href="/blogs/page/15">Blog — Page 15</a></li>
      <li><a href="/blogs/page/16">Blog — Page 16</a></li>
      <li><a href="/blogs/page/17">Blog — Page 17</a></li>
      <li><a href="/blogs/page/18">Blog — Page 18</a></li>
      <li><a href="/blogs/page/19">Blog — Page 19</a></li>
      <li><a href="/blogs/page/20">Blog — Page 20</a></li>
      <li><a href="/blogs/page/21">Blog — Page 21</a></li>
      <li><a href="/blogs/page/22">Blog — Page 22</a></li>
      <li><a href="/blogs/page/23">Blog — Page 23</a></li>
      <li><a href="/blogs/page/24">Blog — Page 24</a></li>
    </ul>

  </div>
</section>
```
