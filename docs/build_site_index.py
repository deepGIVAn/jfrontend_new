#!/usr/bin/env python3
"""
build_site_index.py — Dr Jerome Joseph / jeromejoseph.com

Reads a spreadsheet (or CSV) of URLs, sorts them into topic groups
automatically, and writes the Site Index page as HTML.

USAGE
    python3 build_site_index.py urls.xlsx
    python3 build_site_index.py urls.xlsx --fetch-titles
    python3 build_site_index.py urls.xlsx -o site-index.html

INPUT FILE
    Any .xlsx or .csv. The script finds the URL column itself. It accepts
    full URLs, or bare slugs, and it will use a 'title' column as the link
    text if the file has one (recommended).

    --fetch-titles   Only needed when the file has no title column. Reads each
                     page's real <h1> from the live site. Slower, but gives
                     better wording than generating text from the URL.

WHAT IT PRINTS
    A summary of how many pages landed in each group, and a list of any URLs
    that did not match a rule. Those still appear on the page under
    "Other Pages" — nothing is ever dropped.

ADDING A NEW GROUP
    Add an entry to RULES below. Order matters: the first matching rule wins.

REQUIREMENTS
    pip install openpyxl
"""

import sys, os, re, csv, argparse, urllib.request, ssl
from collections import OrderedDict

SITE = "https://jeromejoseph.com"

# ---------------------------------------------------------------------------
# 1. EXPLICIT OVERRIDES — pages that break the URL pattern.
#    Add here when a page lands in the wrong group.
# ---------------------------------------------------------------------------
OVERRIDES = {
    "/ai-keynote-speaker-for-corporate-conferences": "Keynote Topics",
    "/ai-speaker-for-financial-services":            "AI Training for Financial Services",
    "/ai-sales-training-for-financial-services-teams": "AI Training for Financial Services",
    "/ai-training-thailand":                         "AI Training by Region",
    "/motivational-speaker-hong-kong":               "Keynote Speaking by Region",
}

MAIN_PAGES = OrderedDict([
    ("/",                          "Home"),
    ("/about",                     "About Dr Jerome Joseph"),
    ("/keynotes",                  "Keynotes"),
    ("/corporate-training",        "Corporate Training"),
    ("/ai",                        "AI Programmes"),
    ("/personal-brand-coaching",   "Personal Brand Coaching"),
    ("/strategic-advisory",        "Strategic Advisory"),
    ("/meeting-planners",          "For Meeting Planners"),
    ("/books",                     "Books"),
    ("/videos",                    "Videos"),
    ("/online-academy",            "Online Academy"),
    ("/blogs",                     "Blog"),
    ("/contact-us",                "Contact"),
])

COURSES = OrderedDict([
    ("/courses/the-linkedin-personal-branding-masterclass", "The LinkedIn Personal Branding Masterclass"),
    ("/courses/global-brand-trends-mini-course",            "Global Brand Trends Mini-Course"),
    ("/courses/brand-playbook-course",                      "Brand Playbook Course"),
    ("/courses/sales-mastery-e-learning-module",            "Sales Mastery E-Learning Module"),
])

COUNTRIES = [
    "singapore","malaysia","india","indonesia","philippines","thailand","vietnam",
    "japan","south-korea","korea","china","hong-kong","taiwan","maldives","sri-lanka",
    "australia","new-zealand","dubai","uae","abu-dhabi","qatar","oman","bahrain",
    "kuwait","saudi","middle-east","uk","united-kingdom","europe","usa","america",
    "canada","asia","southeast-asia","apac","africa","germany","france",
]
FINANCE = ["bank","insur","wealth","fintech","invest","financial","finance",
           "risk-compliance","compliance","advisor","adviser","planner"]

def has_country(slug):
    return any(re.search(r"(^|-)" + c + r"($|-)", slug) for c in COUNTRIES)

def has_finance(slug):
    return any(f in slug for f in FINANCE)

# ---------------------------------------------------------------------------
# 2. RULES — evaluated top to bottom, first match wins.
#    Each rule is (group name, test function on the slug).
# ---------------------------------------------------------------------------
RULES = [
    ("Online Courses",
        lambda s: s.startswith("/courses/")),
    ("Blog Archive",
        lambda s: s == "/blogs" or s.startswith("/blogs/page/") or s.startswith("/blog/")),
    ("Main Pages",
        lambda s: s in MAIN_PAGES),

    ("AI Keynote Speaking by Region",
        lambda s: ("ai-keynote-speaker" in s or "ai-speaker" in s) and has_country(s)),

    ("AI Training for Financial Services",
        lambda s: s.startswith("/ai-") and "training" in s and has_finance(s)),
    ("AI Training for Sales Teams",
        lambda s: s.startswith("/ai-") and "sales" in s),
    ("AI Training by Region",
        lambda s: s.startswith("/ai-training") and (has_country(s) or "corporates" in s)),
    ("AI Training for Leaders and Teams",
        lambda s: s.startswith("/ai-training") or s.startswith("/ai-adoption")
                  or s.startswith("/ai-productivity") or s.startswith("/ai-strategy")),

    ("Sales Training and Sales Leadership",
        lambda s: "sales-training" in s or "sales-leadership" in s
                  or "b2b-sales" in s or "consultative-selling" in s),

    ("Keynote Speaking by Region",
        lambda s: ("keynote-speaker" in s or "motivational-speaker" in s) and has_country(s)),
    ("Keynote Topics",
        lambda s: "keynote-speaker" in s or s.endswith("-speaker")
                  or "speaker-for" in s or "-speaker-" in s),

    ("Guides for Event Organisers",
        lambda s: s.startswith("/how-to-")),
    ("Training and Coaching Programmes",
        lambda s: "training" in s or "coaching" in s or "trainer" in s),
]

# Display order of the groups on the finished page.
GROUP_ORDER = [
    "Main Pages",
    "AI Keynote Speaking by Region",
    "Keynote Topics",
    "Keynote Speaking by Region",
    "AI Training for Leaders and Teams",
    "AI Training by Region",
    "AI Training for Financial Services",
    "AI Training for Sales Teams",
    "Sales Training and Sales Leadership",
    "Training and Coaching Programmes",
    "Guides for Event Organisers",
    "Online Courses",
    "Blog Archive",
    "Other Pages",
]

# ---------------------------------------------------------------------------
# 3. LINK TEXT
# ---------------------------------------------------------------------------
ACRONYMS = {
    "ai":"AI","hr":"HR","b2b":"B2B","uk":"United Kingdom","uae":"UAE","usa":"USA",
    "us":"US","ceo":"CEO","seo":"SEO","kpi":"KPI","roi":"ROI","crm":"CRM",
    "linkedin":"LinkedIn","apac":"APAC",
}
SMALL = {"for","and","in","the","of","to","a","an","with","on","at","by"}
NEEDS_THE = {"United Kingdom","UAE","USA","Philippines","Maldives","Middle East","Netherlands"}

def label_from_slug(slug):
    """Turn /ai-training-for-hr-leaders into 'AI Training for HR Leaders'."""
    s = slug.strip("/").split("/")[-1]
    s = re.sub(r"^best-", "", s)          # drop 'best' — see brand note in the SEO brief
    words = s.split("-")
    out = []
    for i, w in enumerate(words):
        if w in ACRONYMS:
            out.append(ACRONYMS[w])
        elif w in SMALL and i != 0:
            out.append(w)
        else:
            out.append(w.capitalize())
    text = " ".join(out)
    return tidy_articles(text)

def discover_blog_pages(fallback=24):
    """Ask the live sitemap how many /blogs/page/N archive pages exist.

    This is why the blog section never goes out of date: the count is read
    from the site at build time, not hard-coded. Falls back to `fallback`
    if the sitemap cannot be reached.
    """
    try:
        req = urllib.request.Request(SITE + "/sitemap-main.xml",
                                     headers={"User-Agent": "Mozilla/5.0 (SiteIndexBuilder)"})
        xml = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
        nums = [int(n) for n in re.findall(r"/blogs/page/(\d+)", xml)]
        if nums:
            print("  Sitemap reports %d blog archive pages." % max(nums))
            return max(nums)
    except Exception as e:
        print("  Could not read sitemap (%s) - using fallback of %d blog pages." % (e, fallback))
    return fallback


_ctx = ssl.create_default_context()
def fetch_h1(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (SiteIndexBuilder)"})
        html = urllib.request.urlopen(req, timeout=30, context=_ctx).read().decode("utf-8", "ignore")
    except Exception:
        return None
    m = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S | re.I)
    if not m:
        m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
    if not m:
        return None
    t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m.group(1))).strip()
    t = re.split(r"\s*[|–—]\s*", t)[0].strip()      # drop '| Dr Jerome Joseph'
    t = re.sub(r"^Best\s+", "", t, flags=re.I)      # drop 'Best' claims
    return t or None

# ---------------------------------------------------------------------------
# 4. READING THE SPREADSHEET
# ---------------------------------------------------------------------------
def read_urls(path):
    """Returns a list of (slug, title_or_None).

    Understands three shapes of file:
      - a column of full URLs
      - a column of bare slugs (e.g. ai-training-for-hr-leaders)
      - a 'slug' column plus a 'title' column (title is used as link text)
    """
    rows = []
    if path.lower().endswith((".csv", ".tsv", ".txt")):
        delim = "\t" if path.lower().endswith(".tsv") else ","
        with open(path, newline="", encoding="utf-8-sig") as f:
            rows = [r for r in csv.reader(f, delimiter=delim)]
    else:
        try:
            from openpyxl import load_workbook
        except ImportError:
            sys.exit("Missing openpyxl. Run:  pip install openpyxl")
        wb = load_workbook(path, read_only=True, data_only=True)
        for ws in wb.worksheets:
            for r in ws.iter_rows(values_only=True):
                rows.append(["" if c is None else str(c) for c in r])

    rows = [r for r in rows if any(str(c).strip() for c in r)]
    if not rows:
        return []

    # Find the URL/slug column and the title column from the header row.
    url_col, title_col, start = None, None, 0
    head = [str(c).strip().lower() for c in rows[0]]
    for i, h in enumerate(head):
        if h in ("slug", "url", "urls", "link", "address", "page", "path", "permalink"):
            url_col = i; start = 1
        elif h in ("title", "page title", "name", "label", "h1", "heading"):
            title_col = i; start = 1

    # No usable header: find the column with the most URL-ish values.
    if url_col is None:
        scores = {}
        for r in rows:
            for i, c in enumerate(r):
                c = str(c).strip()
                if c.startswith("http") or c.startswith("/") or re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)+", c):
                    scores[i] = scores.get(i, 0) + 1
        if not scores:
            return []
        url_col = max(scores, key=scores.get)

    out, seen = [], set()
    for r in rows[start:]:
        if url_col >= len(r):
            continue
        slug = normalise(str(r[url_col]))
        if not slug or slug in seen:
            continue
        seen.add(slug)
        title = None
        if title_col is not None and title_col < len(r):
            title = clean_title(str(r[title_col]))
        out.append((slug, title))
    return out


def clean_title(t):
    """'AI Keynote Speaker in Dubai | Dr. Jerome Joseph' -> 'AI Keynote Speaker in Dubai'"""
    t = re.sub(r"\s+", " ", str(t)).strip()
    if not t:
        return None
    t = re.split(r"\s*[|\u2013\u2014]\s*", t)[0].strip()
    t = re.sub(r"^Best\s+", "", t, flags=re.I)   # drop 'best' claims - see SEO brief
    t = tidy_articles(t)
    return t or None


def tidy_articles(t):
    """'in Philippines' -> 'in the Philippines'. Leaves everything else alone."""
    for phrase in NEEDS_THE:
        t = re.sub(r"\b(in|to|across|for)\s+" + re.escape(phrase) + r"\b",
                   lambda m: m.group(1) + " the " + phrase, t)
    return t


def normalise(u):
    u = u.strip().strip('"').strip("'")
    u = re.sub(r"^https?://(www\.)?jeromejoseph\.com", "", u, flags=re.I)
    u = re.sub(r"^https?://[^/]+", "", u)          # any other domain
    u = u.split("?")[0].split("#")[0]
    if not u:
        return "/"
    if not u.startswith("/"):
        if re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9/_-]*", u):
            u = "/" + u          # bare slug, e.g. ai-training-for-hr-leaders
        else:
            return None
    if len(u) > 1:
        u = u.rstrip("/")
    return u

# ---------------------------------------------------------------------------
# 5. GROUPING
# ---------------------------------------------------------------------------
def classify(slug):
    if slug in OVERRIDES:
        return OVERRIDES[slug]
    for name, test in RULES:
        try:
            if test(slug):
                return name
        except Exception:
            continue
    return "Other Pages"

def build(pairs, fetch_titles=False):
    supplied = {slug: title for slug, title in pairs if title}
    groups = OrderedDict((g, []) for g in GROUP_ORDER)
    for slug, _ in pairs:
        groups.setdefault(classify(slug), []).append(slug)

    labelled = OrderedDict()
    total = len(pairs); done = 0
    for g, slugs in groups.items():
        if not slugs:
            continue
        items = []
        for sl in slugs:
            m = re.match(r"^/blogs/page/(\d+)$", sl)
            if sl in MAIN_PAGES:
                text = MAIN_PAGES[sl]
            elif m:
                text = "Blog \u2014 Page " + m.group(1)
            elif sl in supplied:
                text = supplied[sl]                    # title column from the file
            else:
                text = None
                if fetch_titles:
                    done += 1
                    print("   fetching %d/%d  %s" % (done, total, sl), file=sys.stderr)
                    text = fetch_h1(SITE + sl)
                if not text:
                    text = label_from_slug(sl)
            items.append((sl, text))
        items.sort(key=lambda x: x[1].lower())
        labelled[g] = items
    return labelled


# ---------------------------------------------------------------------------
# 6. HTML OUTPUT
# ---------------------------------------------------------------------------
def esc(t):
    return (t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))

def render(labelled):
    parts = []
    for g in GROUP_ORDER:
        if g not in labelled:
            continue
        lis = "\n".join('      <li><a href="%s">%s</a></li>' % (u, esc(t))
                        for u, t in labelled[g])
        extra = ""
        if g == "Blog Archive":
            extra = ("\n    <p>Browse every article by Dr Jerome Joseph on AI, branding, "
                     "sales, leadership and corporate training.</p>")
        parts.append('    <h2>%s</h2>%s\n    <ul class="site-index__list">\n%s\n    </ul>'
                     % (esc(g), extra, lis))
    return (
'<section class="site-index">\n'
'  <div class="site-index__inner">\n\n'
'    <h1>Site Index</h1>\n'
'    <p class="site-index__intro">Every page on jeromejoseph.com, organised by topic. '
'Dr Jerome Joseph delivers keynotes, corporate training and strategic advisory across 40 countries.</p>\n\n'
+ "\n\n".join(parts) +
'\n\n  </div>\n</section>\n')

# ---------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description="Build the jeromejoseph.com Site Index page.")
    ap.add_argument("input", help="Excel (.xlsx) or CSV file containing the URLs")
    ap.add_argument("-o", "--output", default="site-index.html", help="Output HTML file")
    ap.add_argument("--landing-only", action="store_true",
                    help="Do not add the main pages, courses and blog archive automatically")
    ap.add_argument("--blog-pages", type=int, default=0,
                    help="Fix the number of /blogs/page/N archive pages. "
                         "Leave unset to read the real count from the live sitemap.")
    ap.add_argument("--fetch-titles", action="store_true",
                    help="Read each page's real H1 from the live site for link text")
    args = ap.parse_args()

    if not os.path.exists(args.input):
        sys.exit("File not found: " + args.input)

    pairs = read_urls(args.input)
    if not pairs:
        sys.exit("No URLs found. Expected a column of URLs, or a 'slug' column.")
    if not args.landing_only:
        have = {p for p, _ in pairs}
        core = [(u, t) for u, t in MAIN_PAGES.items() if u not in have]
        core += [(u, t) for u, t in COURSES.items() if u not in have]
        n_blog = args.blog_pages if args.blog_pages else discover_blog_pages()
        core += [("/blogs/page/%d" % n, None) for n in range(2, n_blog + 1)
                 if "/blogs/page/%d" % n not in have]
        pairs = pairs + core
        print("\n  Added %d core pages (main navigation, courses, blog archive)." % len(core))
    with_titles = sum(1 for _, t in pairs if t)
    print("\n  Read %d URLs from %s (%d with titles supplied)"
          % (len(pairs), os.path.basename(args.input), with_titles))

    labelled = build(pairs, fetch_titles=args.fetch_titles)
    html = render(labelled)
    with open(args.output, "w", encoding="utf-8") as f:
        f.write(html)

    print("\n" + "=" * 58)
    print("  SITE INDEX BUILT:  %s" % args.output)
    print("=" * 58)
    print("  %-42s %s" % ("GROUP", "PAGES"))
    print("-" * 58)
    for g in GROUP_ORDER:
        if g in labelled:
            print("  %-42s %5d" % (g, len(labelled[g])))
    print("-" * 58)
    print("  %-42s %5d" % ("TOTAL LINKS", sum(len(v) for v in labelled.values())))
    print("=" * 58)

    other = labelled.get("Other Pages", [])
    if other:
        print("\n  %d page(s) did not match any rule. They are ON the page under" % len(other))
        print("  'Other Pages' — nothing is lost. Add a rule or an override if")
        print("  you would rather they sat elsewhere:\n")
        for u, t in other:
            print("     %s" % u)
    else:
        print("\n  Every URL matched a group.")
    print()

if __name__ == "__main__":
    main()
