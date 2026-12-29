// Lists every URL that is written out as a static HTML page by `npm run build:html`.
// Dynamic content (blog posts, CMS landing pages) is read from the backend at build time,
// so a page published in the admin panel appears on the site after the next build.
import fs from "node:fs";
import path from "node:path";

const API_URL = "https://www.backend.jeromejoseph.com/api";
const BLOGS_PAGE_SIZE = 9; // keep in sync with app/utils/blogListing.js
const COURSE_SLUGS = [
	"brand-playbook-course",
	"the-linkedin-personal-branding-masterclass",
	"sales-mastery-e-learning-module",
	"global-brand-trends-mini-course",
];
// Pages that only make sense in the browser (they need the signed-in user). They are served
// by the SPA fallback instead of a pre-rendered file.
const CLIENT_ONLY = [/^\/admin(\/|$)/, /^\/dashboard$/, /^\/logout$/, /^\/auth\/callback$/];
const SEO_FILES = ["/robots.txt", "/sitemap.xml", "/sitemap-main.xml", "/sitemap-blogs.xml", "/sitemap-landing.xml"];

export function loadRedirectMap(root = process.cwd()) {
	const csv = fs.readFileSync(path.join(root, "app/data/redirects.csv"), "utf8");
	const map = {};
	for (const line of csv.split(/\r?\n/).slice(1)) {
		const parts = line.trim().split(",");
		if (parts.length < 2) continue;
		const strip = (value) => value.trim().replace(/^"(.*)"$/, "$1").trim();
		let from = strip(parts[0]);
		const to = strip(parts[1]);
		if (!from) continue;
		if (!from.startsWith("/")) from = `/${from}`;
		from = from.toLowerCase();
		if (from !== "/" && from.endsWith("/")) from = from.slice(0, -1);
		map[from] = to;
	}
	return map;
}

async function fetchAll(endpoint) {
	const items = [];
	for (let page = 1; page <= 50; page += 1) {
		const response = await fetch(`${API_URL}${endpoint}?page=${page}&limit=100`, { signal: AbortSignal.timeout(30000) });
		if (!response.ok) throw new Error(`[build] ${endpoint} returned HTTP ${response.status}`);
		const json = await response.json();
		if (!Array.isArray(json?.data)) throw new Error(`[build] ${endpoint} returned an unexpected response`);
		items.push(...json.data);
		if (json.data.length === 0 || page >= (json.pagination?.pages ?? 1)) break;
	}
	if (items.length === 0) throw new Error(`[build] ${endpoint} returned no records`);
	return items;
}

const slugOf = (item) => String(item?.slug || "").trim().toLowerCase().replace(/^\/+|\/+$/g, "");

export async function getPrerenderPaths(staticPaths, root = process.cwd()) {
	const redirects = loadRedirectMap(root);
	const isLive = (pathname) => redirects[pathname] === undefined || redirects[pathname] === pathname;

	const [blogs, pages] = await Promise.all([fetchAll("/blogs/getall"), fetchAll("/blogs/pages")]);

	const blogPaths = blogs
		.filter((blog) => blog?.isActive !== false)
		.map((blog) => `/blog/${slugOf(blog)}`)
		.filter((pathname) => pathname !== "/blog/" && isLive(pathname));
	const listingPages = Math.max(1, Math.ceil(blogPaths.length / BLOGS_PAGE_SIZE));
	const listingPaths = Array.from({ length: listingPages - 1 }, (_, index) => `/blogs/page/${index + 2}`);

	const fixed = staticPaths.filter((pathname) => !CLIENT_ONLY.some((pattern) => pattern.test(pathname)));
	const landingPaths = pages
		.map((page) => `/${slugOf(page)}`)
		.filter((pathname) => pathname !== "/" && isLive(pathname) && !fixed.includes(pathname));

	const all = [
		...fixed,
		...COURSE_SLUGS.map((slug) => `/courses/${slug}`),
		...blogPaths,
		...listingPaths,
		...landingPaths,
		...SEO_FILES,
	];
	return Array.from(new Set(all));
}
