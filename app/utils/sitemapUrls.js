/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

import { API_URL } from "../env";
import { SITEMAP_IMAGES as MALAYSIA_IMAGES } from "../components/keynote-speaker-malaysia/pageImages";
import { SITEMAP_IMAGES as BRANDING_TRENDS_IMAGES } from "../components/branding-trends/trendsData";
import { BLOGS_PAGE_SIZE } from "./blogListing";
import { parseCsvRows, parseCsvSlugs } from "./csvSlugs";
import { loadRedirects } from "./redirects";

export const SITE_ORIGIN = "https://jeromejoseph.com";

const LIVE_CACHE_MS = 10 * 60 * 1000;
const LIVE_PAGE_LIMIT = 100;
const LIVE_MAX_PAGES = 50;
const LIVE_TIMEOUT_MS = 15000;
const liveCache = new Map();

const MAIN_SITEMAP_PATHS = [
	"/",
	"/about",
	"/ai",
	"/ai-training",
	"/ai-keynote-speaker-singapore",
	"/blogs",
	"/books",
	"/contact-us",
	"/corporate-training",
	"/corporate-training-singapore",
	"/keynotes",
	"/keynote-speaker-dubai",
	"/best-keynote-speaker-in-malaysia",
	"/future-of-branding",
	"/meeting-planners",
	"/online-academy",
	"/personal-brand-coaching",
	"/strategic-advisory",
	"/videos",
	"/reels",
	"/site-index",
	"/courses/the-linkedin-personal-branding-masterclass",
	"/courses/global-brand-trends-mini-course",
	"/courses/brand-playbook-course",
	"/courses/sales-mastery-e-learning-module",
];

function toAbsoluteUrl(pathname) {
	if (pathname === "/") return SITE_ORIGIN;
	return `${SITE_ORIGIN}${pathname}`;
}

function pathnameFromUrl(fullUrl) {
	try {
		const url = new URL(fullUrl);
		return url.pathname.toLowerCase().replace(/\/$/, "") || "/";
	} catch {
		return null;
	}
}

// Every sitemap URL: lowercase, no trailing slash, no duplicates, and never a redirect source
// (a rule that only strips a trailing slash, like /videos/ -> /videos, is not a real redirect).
function filterRedirected(urls, redirectsMap) {
	const cleaned = urls
		.map((fullUrl) => {
			const pathname = pathnameFromUrl(fullUrl);
			return pathname ? toAbsoluteUrl(pathname) : null;
		})
		.filter(Boolean);
	return Array.from(new Set(cleaned)).filter((fullUrl) => {
		const pathname = pathnameFromUrl(fullUrl);
		const dest = redirectsMap[pathname];
		return dest === undefined || dest === pathname;
	});
}

function readCsv(relativePath) {
	const csvPath = path.resolve(process.cwd(), relativePath);
	if (!fs.existsSync(csvPath)) return "";
	return fs.readFileSync(csvPath, "utf-8");
}

function normaliseSlug(slug) {
	return String(slug || "").trim().toLowerCase().replace(/^\/+|\/+$/g, "");
}

async function fetchAllPaginated(endpoint) {
	const items = [];
	for (let page = 1; page <= LIVE_MAX_PAGES; page += 1) {
		const response = await fetch(`${API_URL}${endpoint}?page=${page}&limit=${LIVE_PAGE_LIMIT}`, {
			signal: AbortSignal.timeout(LIVE_TIMEOUT_MS),
		});
		if (!response.ok) throw new Error(`${endpoint} returned HTTP ${response.status}`);
		const json = await response.json();
		if (!json?.success || !Array.isArray(json.data)) throw new Error(`${endpoint} returned an unexpected response`);
		items.push(...json.data);
		if (json.data.length === 0 || page >= (json.pagination?.pages ?? 1)) break;
	}
	return items;
}

// Returns [{ slug, lastmod }] from the live backend, cached for LIVE_CACHE_MS.
// Returns null when the backend cannot be read, so callers fall back to the CSV export.
async function getLiveRecords(key, endpoint, keep = () => true) {
	const cached = liveCache.get(key);
	if (cached && Date.now() - cached.at < LIVE_CACHE_MS) return cached.records;

	try {
		const items = await fetchAllPaginated(endpoint);
		const records = items
			.filter((item) => keep(item))
			.map((item) => ({ slug: normaliseSlug(item?.slug), lastmod: formatLastmod(item?.updatedAt || item?.createdAt) }))
			.filter((record) => record.slug);
		if (records.length === 0) throw new Error(`${endpoint} returned no records`);
		liveCache.set(key, { at: Date.now(), records });
		return records;
	} catch (error) {
		console.error(`Sitemap: could not read ${endpoint} from the backend (${error.message}).`);
		return cached ? cached.records : null;
	}
}

function getCsvRecords(relativePath) {
	const csvContent = readCsv(relativePath);
	if (!csvContent) return [];
	const lastmodBySlug = lastmodBySlugFromCsv(relativePath);
	return parseCsvSlugs(csvContent)
		.map(normaliseSlug)
		.filter(Boolean)
		.map((slug) => ({ slug, lastmod: lastmodBySlug.get(slug) || null }));
}

// The blog list endpoint only returns active posts and has no updatedAt, so lastmod is
// the later of the post's createdAt and the updatedAt in the CSV export (when present).
async function getBlogRecords() {
	const live = await getLiveRecords("blogs", "/blogs/getall", (item) => item?.isActive !== false);
	if (!live) {
		console.error("Sitemap: blog posts fall back to jeromedb.blogs.csv");
		return getCsvRecords("app/data/jeromedb.blogs.csv");
	}
	const csvLastmod = lastmodBySlugFromCsv("app/data/jeromedb.blogs.csv");
	return live.map(({ slug, lastmod }) => {
		const fromCsv = csvLastmod.get(slug) || null;
		return { slug, lastmod: [lastmod, fromCsv].filter(Boolean).sort().pop() || null };
	});
}

async function getLandingRecords() {
	const live = await getLiveRecords("landing", "/blogs/pages");
	if (live) return live;
	console.error("Sitemap: landing pages fall back to jeromedb.templatestructures.csv");
	return getCsvRecords("app/data/jeromedb.templatestructures.csv");
}

export async function getMainSitemapUrls(redirectsMap) {
	const redirects = redirectsMap ?? (await loadRedirects());
	const rawUrls = MAIN_SITEMAP_PATHS.map(toAbsoluteUrl);

	try {
		// The /blogs listing only shows posts that are not redirected, so the page count
		// uses the same filtered list to match the /blogs/page/N URLs that exist.
		const blogCount = (await getBlogSitemapUrls(redirects)).length;
		const pages = Math.ceil(blogCount / BLOGS_PAGE_SIZE);
		for (let page = 2; page <= pages; page += 1) {
			rawUrls.push(toAbsoluteUrl(`/blogs/page/${page}`));
		}
	} catch (error) {
		console.error("Error adding blog pagination URLs to sitemap:", error);
	}

	return filterRedirected(rawUrls, redirects);
}

export async function getBlogSitemapUrls(redirectsMap) {
	const redirects = redirectsMap ?? (await loadRedirects());
	let blogUrls = [];

	try {
		blogUrls = (await getBlogRecords()).map(({ slug }) => toAbsoluteUrl(`/blog/${slug}`));
	} catch (error) {
		console.error("Error building blog sitemap URLs:", error);
	}

	return filterRedirected(blogUrls, redirects);
}

export async function getLandingSitemapUrls(redirectsMap) {
	const redirects = redirectsMap ?? (await loadRedirects());
	let landingPageUrls = [];

	try {
		const mainPaths = new Set(MAIN_SITEMAP_PATHS);
		landingPageUrls = (await getLandingRecords())
			.filter(({ slug }) => !mainPaths.has(`/${slug}`))
			.map(({ slug }) => toAbsoluteUrl(`/${slug}`));
	} catch (error) {
		console.error("Error building landing sitemap URLs:", error);
	}

	return filterRedirected(landingPageUrls, redirects);
}

export async function getAllSitemapUrls() {
	const redirectsMap = await loadRedirects();
	const [main, blogs, landing] = await Promise.all([
		getMainSitemapUrls(redirectsMap),
		getBlogSitemapUrls(redirectsMap),
		getLandingSitemapUrls(redirectsMap),
	]);
	return Array.from(new Set([...main, ...blogs, ...landing]));
}

export function urlToPathname(fullUrl) {
	try {
		const url = new URL(fullUrl);
		const pathname = url.pathname.replace(/\/$/, "") || "/";
		return pathname;
	} catch {
		return null;
	}
}

export function formatLastmod(value) {
	if (!value) return null;
	const date = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(date.getTime())) return null;
	return date.toISOString().slice(0, 10);
}

// Photos listed for Google Images, by page
const PAGE_IMAGES = {
	[`${SITE_ORIGIN}/best-keynote-speaker-in-malaysia`]: MALAYSIA_IMAGES,
	[`${SITE_ORIGIN}/future-of-branding`]: BRANDING_TRENDS_IMAGES,
};

export function sitemapUrlXml(loc, lastmod) {
	const images = PAGE_IMAGES[loc];
	if (images) {
		const tags = images.map((url) => `    <image:image><image:loc>${url}</image:loc></image:image>`).join("\n");
		const date = lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "";
		return `  <url>\n    <loc>${loc}</loc>\n${date}${tags}\n  </url>`;
	}
	if (lastmod) {
		return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
	}
	return `  <url><loc>${loc}</loc></url>`;
}

function lastmodBySlugFromCsv(relativePath) {
	const map = new Map();
	try {
		const csvContent = readCsv(relativePath);
		if (!csvContent) return map;
		for (const row of parseCsvRows(csvContent)) {
			if (!row?.slug) continue;
			const lastmod = formatLastmod(row.updatedAt);
			if (lastmod) map.set(String(row.slug).toLowerCase(), lastmod);
		}
	} catch (error) {
		console.error("Error reading sitemap lastmod from CSV:", error);
	}
	return map;
}

export async function getBlogSitemapEntries(redirectsMap) {
	const urls = await getBlogSitemapUrls(redirectsMap);
	const updatedAtBySlug = new Map((await getBlogRecords()).map(({ slug, lastmod }) => [slug, lastmod]));
	return urls.map((loc) => {
		const pathname = pathnameFromUrl(loc);
		const slug = pathname?.replace(/^\/blog\//, "") || "";
		return { loc, lastmod: updatedAtBySlug.get(slug) || null };
	});
}

export async function getLandingSitemapEntries(redirectsMap) {
	const urls = await getLandingSitemapUrls(redirectsMap);
	const updatedAtBySlug = new Map((await getLandingRecords()).map(({ slug, lastmod }) => [slug, lastmod]));
	return urls.map((loc) => {
		const pathname = pathnameFromUrl(loc);
		const slug = pathname?.replace(/^\//, "") || "";
		return { loc, lastmod: updatedAtBySlug.get(slug) || null };
	});
}
