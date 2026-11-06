/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

import { BLOGS_PAGE_SIZE } from "./blogListing";
import { parseCsvRows, parseCsvSlugs } from "./csvSlugs";
import { loadRedirects } from "./redirects";

export const SITE_ORIGIN = "https://jeromejoseph.com";

const MAIN_SITEMAP_PATHS = [
	"/",
	"/about",
	"/ai",
	"/ai-training",
	"/ai-training-for-corporates-singapore",
	"/ai-keynote-speaker-singapore",
	"/blogs",
	"/books",
	"/contact-us",
	"/corporate-training",
	"/corporate-training-singapore",
	"/keynotes",
	"/keynote-speaker-dubai",
	"/meeting-planners",
	"/online-academy",
	"/personal-brand-coaching",
	"/strategic-advisory",
	"/videos",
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

function filterRedirected(urls, redirectsMap) {
	return Array.from(new Set(urls)).filter((fullUrl) => {
		const pathname = pathnameFromUrl(fullUrl);
		if (!pathname) return true;
		const dest = redirectsMap[pathname];
		return dest === undefined || dest === pathname;
	});
}

function readCsv(relativePath) {
	const csvPath = path.resolve(process.cwd(), relativePath);
	if (!fs.existsSync(csvPath)) return "";
	return fs.readFileSync(csvPath, "utf-8");
}

export async function getMainSitemapUrls(redirectsMap) {
	const redirects = redirectsMap ?? (await loadRedirects());
	const rawUrls = MAIN_SITEMAP_PATHS.map(toAbsoluteUrl);

	try {
		const csvContent = readCsv("app/data/jeromedb.blogs.csv");
		if (csvContent) {
			const blogCount = parseCsvSlugs(csvContent).filter(
				(slug) => redirects[`/blog/${slug.toLowerCase()}`] === undefined
			).length;
			const pages = Math.ceil(blogCount / BLOGS_PAGE_SIZE);
			for (let page = 2; page <= pages; page += 1) {
				rawUrls.push(toAbsoluteUrl(`/blogs/page/${page}`));
			}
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
		const csvContent = readCsv("app/data/jeromedb.blogs.csv");
		if (csvContent) {
			blogUrls = parseCsvSlugs(csvContent).map((slug) =>
				toAbsoluteUrl(`/blog/${slug}`)
			);
		}
	} catch (error) {
		console.error("Error reading jeromedb.blogs.csv:", error);
	}

	return filterRedirected(blogUrls, redirects);
}

export async function getLandingSitemapUrls(redirectsMap) {
	const redirects = redirectsMap ?? (await loadRedirects());
	let landingPageUrls = [];

	try {
		const csvContent = readCsv("app/data/jeromedb.templatestructures.csv");
		if (csvContent) {
			landingPageUrls = parseCsvSlugs(csvContent).map((slug) =>
				toAbsoluteUrl(`/${slug}`)
			);
		}
	} catch (error) {
		console.error("Error reading jeromedb.templatestructures.csv:", error);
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

export function sitemapUrlXml(loc, lastmod) {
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
	const updatedAtBySlug = lastmodBySlugFromCsv("app/data/jeromedb.blogs.csv");
	return urls.map((loc) => {
		const pathname = pathnameFromUrl(loc);
		const slug = pathname?.replace(/^\/blog\//, "") || "";
		return { loc, lastmod: updatedAtBySlug.get(slug) || null };
	});
}

export async function getLandingSitemapEntries(redirectsMap) {
	const urls = await getLandingSitemapUrls(redirectsMap);
	const updatedAtBySlug = lastmodBySlugFromCsv("app/data/jeromedb.templatestructures.csv");
	return urls.map((loc) => {
		const pathname = pathnameFromUrl(loc);
		const slug = pathname?.replace(/^\//, "") || "";
		return { loc, lastmod: updatedAtBySlug.get(slug) || null };
	});
}
