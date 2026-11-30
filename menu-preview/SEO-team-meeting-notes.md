# jeromejoseph.com SEO: team meeting notes

Goal: rank for AI training, sales training, keynote speaker (Singapore, Dubai, Malaysia, Asia), personal branding, financial trainer and MDRT trainer, and be found in AI search. Search Console data is from the last 28 days.

## 1. What we have done (live on the site)

**Speed**
- Page text now shows straight away. Before, it was hidden until JavaScript ran.
- Images load only when needed. The hero video waits until the page has loaded.
- All scroll animations are removed.
- Mobile test on landing pages: about 12 seconds before, about 3 seconds now.

**Links between pages**
- Header: one "Speaking & Training" menu. Keynotes by topic, keynotes by region, training programmes, training for your team.
- Expertise menu is unchanged (Keynotes, Masterclasses, Personal Brand Coaching, Strategic Advisory).
- Footer: Expertise, Speaking and Training columns.
- Every speaking and training page is now linked from every page of the site (it was 1 to 4 pages before).
- `/keynotes` and `/corporate-training` now link to all the pages beneath them.

**Cleaning up**
- Blog listing shows only the 103 live posts (it showed 232, of which 129 only redirected).
- About 110 links inside blog posts that pointed at old redirected pages now point at the final pages.
- One broken link fixed (keynote speaker fees).
- Title of `/sales-training` changed to "Sales Training for Corporate Teams | Dr. Jerome Joseph". It does not compete with `/sales-training-singapore`.

**Helping Google and AI tools understand the site**
- All 103 blog posts name Dr Jerome as the author in a way Google can connect to one person.
- 34 speaking and training pages now say what the service is and where it is offered (was 5).
- `llms.txt` lists the speaking and training pages.
- All 165 pages sent to Bing through IndexNow (accepted).

Checked on the live site: no internal link points at a redirect or a broken page. Sitemaps are correct: 34 main, 28 landing, 103 blog URLs.

## 2. What we still need to do

### Small jobs (this week)
- Bing Webmaster Tools: sign in, import from Google Search Console, check the sitemap shows.
- Search Console: delete the three old WordPress sitemaps (`page-sitemap.xml`, `post-sitemap.xml`, `sitemap_index.xml`).
- Redirect `/blog` to `/blogs` (it returns 404 now).
- Developer: serve AVIF images with the type `image/avif` so Google Images can index them.
- Developer: bulk updates should not change every post's "updated" date (88 posts share one date from 12 Nov).
- Speed: landing pages are about 3 seconds; Google's "good" mark is 2.5 seconds.

### Content (the team): this is what builds trust

Google and AI tools trust a site when it shows real, local, checkable proof. Every speaking and training page needs it.

**Add to each location page (Singapore, Dubai, Malaysia first)**
- Real events and engagements in that country: event name, year, audience.
- A testimonial from a client there, with name and company.
- Client logos from that region.
- Photos and short clips from those events.
- Local detail in the text (the market, the industry, the language people use there).

**Per page**

| Page | Rank now | What to add |
|---|---|---|
| Homepage (keynote speaker Singapore) | 12.7 | Named Singapore clients, events, testimonials. The page is only 664 words. |
| `/keynote-speaker-dubai` | 28.5 | UAE events and Gulf testimonials. |
| `/best-keynote-speaker-in-malaysia` | 22.8 | Real Malaysian clients and events. |
| `/ai-training` (AI training, AI training Singapore) | 20 to 25 | Case studies with results, Singapore clients. |
| `/sales-training-singapore` | 18.3 | Local client proof, results from past programmes. |
| `/sales-training` | 18.9 | Results and case studies. |
| `/personal-brand-coaching` | about 42 | Furthest away. Add Singapore to the H1, a programme outline, client results. |
| Financial pages (`/ai-speaker-for-financial-services`, `/sales-training-for-financial-services`) | about 27 | Named banking and insurance clients. |
| `/leadership-keynote-speaker` | 16 | 1,752 views, 0 clicks. Add named talks, a showreel and client logos. |

**Decide as a team**
- Two Dubai pages compete: `/ai-keynote-speaker-dubai` (416 views, position 15) and `/keynote-speaker-dubai` (148 views, position 28.5). Keep both with clearly different content and links between them, or merge them.

**New pages to write**
1. `/ai-keynote-speaker`: the main page for "best AI keynote speaker". Link the city pages to it.
2. An MDRT trainer page, with real MDRT or insurance-agency work.
3. Optional: one hub page for the financial keynote speaker and trainer pages.

**Blog posts**
- Our blog post on sales training techniques ranks above our own Singapore sales training page. Leave it. Write the Singapore page so it overtakes it.

### Authority (outside the site)
- Get listed on speaker bureau sites.
- Get mentioned by conferences, associations, podcasts and press. AI tools quote people who are mentioned on other trusted sites.
- Stop adding profile, directory and bookmark links (about 800 so far). They add very little.
- Create a Wikidata entry. Link it, the Global Gurus profile and the Amazon author page from the site.
- Link the "No. 2 Global Brand Thought Leader" claim to its source.

### What we cannot see yet
- Real visitor speed, links from other sites, and Search Console data older than 30 days.
