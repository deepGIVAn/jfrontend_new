/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

import { parseCsvRows } from "./csvSlugs";
import { getAllSitemapUrls, urlToPathname } from "./sitemapUrls";

export const OVERRIDES = {
	"/ai-keynote-speaker-for-corporate-conferences": "Keynote Topics",
	"/ai-speaker-for-financial-services": "AI Training for Financial Services",
	"/ai-sales-training-for-financial-services-teams": "AI Training for Financial Services",
	"/ai-training-thailand": "AI Training by Region",
	"/motivational-speaker-hong-kong": "Keynote Speaking by Region",
};

export const MAIN_PAGES = {
	"/": "Home",
	"/about": "About Dr Jerome Joseph",
	"/keynotes": "Keynotes",
	"/corporate-training": "Corporate Training",
	"/corporate-training-singapore": "Corporate Training Singapore",
	"/ai": "AI Programmes",
	"/personal-brand-coaching": "Personal Brand Coaching",
	"/strategic-advisory": "Strategic Advisory",
	"/meeting-planners": "For Meeting Planners",
	"/books": "Books",
	"/videos": "Videos",
	"/online-academy": "Online Academy",
	"/blogs": "Blog",
	"/contact-us": "Contact",
};

export const COURSES = {
	"/courses/the-linkedin-personal-branding-masterclass":
		"The LinkedIn Personal Branding Masterclass",
	"/courses/global-brand-trends-mini-course": "Global Brand Trends Mini-Course",
	"/courses/brand-playbook-course": "Brand Playbook Course",
	"/courses/sales-mastery-e-learning-module": "Sales Mastery E-Learning Module",
};

const COUNTRIES = [
	"singapore",
	"malaysia",
	"india",
	"indonesia",
	"philippines",
	"thailand",
	"vietnam",
	"japan",
	"south-korea",
	"korea",
	"china",
	"hong-kong",
	"taiwan",
	"maldives",
	"sri-lanka",
	"australia",
	"new-zealand",
	"dubai",
	"uae",
	"abu-dhabi",
	"qatar",
	"oman",
	"bahrain",
	"kuwait",
	"saudi",
	"middle-east",
	"uk",
	"united-kingdom",
	"europe",
	"usa",
	"america",
	"canada",
	"asia",
	"southeast-asia",
	"apac",
	"africa",
	"germany",
	"france",
];

const FINANCE = [
	"bank",
	"insur",
	"wealth",
	"fintech",
	"invest",
	"financial",
	"finance",
	"risk-compliance",
	"compliance",
	"advisor",
	"adviser",
	"planner",
];

const ACRONYMS = {
	ai: "AI",
	hr: "HR",
	b2b: "B2B",
	uk: "United Kingdom",
	uae: "UAE",
	usa: "USA",
	us: "US",
	ceo: "CEO",
	seo: "SEO",
	kpi: "KPI",
	roi: "ROI",
	crm: "CRM",
	linkedin: "LinkedIn",
	apac: "APAC",
};

const SMALL = new Set([
	"for",
	"and",
	"in",
	"the",
	"of",
	"to",
	"a",
	"an",
	"with",
	"on",
	"at",
	"by",
]);

const NEEDS_THE = [
	"United Kingdom",
	"UAE",
	"USA",
	"Philippines",
	"Maldives",
	"Middle East",
	"Netherlands",
];

export const GROUP_ORDER = [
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
	"Others",
];

function hasCountry(slug) {
	return COUNTRIES.some((country) =>
		new RegExp(`(^|-)${country}($|-)`, "i").test(slug)
	);
}

function hasFinance(slug) {
	return FINANCE.some((token) => slug.includes(token));
}

const RULES = [
	["Online Courses", (s) => s.startsWith("/courses/")],
	[
		"Blog Archive",
		(s) => s === "/blogs" || s.startsWith("/blogs/page/") || s.startsWith("/blog/"),
	],
	["Main Pages", (s) => Object.prototype.hasOwnProperty.call(MAIN_PAGES, s)],
	[
		"AI Keynote Speaking by Region",
		(s) =>
			(s.includes("ai-keynote-speaker") || s.includes("ai-speaker")) &&
			hasCountry(s),
	],
	[
		"AI Training for Financial Services",
		(s) => s.startsWith("/ai-") && s.includes("training") && hasFinance(s),
	],
	[
		"AI Training for Sales Teams",
		(s) => s.startsWith("/ai-") && s.includes("sales"),
	],
	[
		"AI Training by Region",
		(s) =>
			s.startsWith("/ai-training") && (hasCountry(s) || s.includes("corporates")),
	],
	[
		"AI Training for Leaders and Teams",
		(s) =>
			s.startsWith("/ai-training") ||
			s.startsWith("/ai-adoption") ||
			s.startsWith("/ai-productivity") ||
			s.startsWith("/ai-strategy"),
	],
	[
		"Sales Training and Sales Leadership",
		(s) =>
			s.includes("sales-training") ||
			s.includes("sales-leadership") ||
			s.includes("b2b-sales") ||
			s.includes("consultative-selling"),
	],
	[
		"Keynote Speaking by Region",
		(s) =>
			(s.includes("keynote-speaker") || s.includes("motivational-speaker")) &&
			hasCountry(s),
	],
	[
		"Keynote Topics",
		(s) =>
			s.includes("keynote-speaker") ||
			s.endsWith("-speaker") ||
			s.includes("speaker-for") ||
			s.includes("-speaker-"),
	],
	["Guides for Event Organisers", (s) => s.startsWith("/how-to-")],
	[
		"Training and Coaching Programmes",
		(s) =>
			s.includes("training") || s.includes("coaching") || s.includes("trainer"),
	],
];

export function classify(slug) {
	if (OVERRIDES[slug]) return OVERRIDES[slug];
	for (const [name, test] of RULES) {
		try {
			if (test(slug)) return name;
		} catch {
			continue;
		}
	}
	return "Others";
}

export function tidyArticles(text) {
	let result = text;
	for (const phrase of NEEDS_THE) {
		const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		result = result.replace(
			new RegExp(`\\b(in|to|across|for)\\s+${escaped}\\b`, "g"),
			(_, prep) => `${prep} the ${phrase}`
		);
	}
	return result;
}

export function labelFromSlug(slug) {
	let s = slug.replace(/^\/+|\/+$/g, "").split("/").pop() || "";
	s = s.replace(/^best-/, "");
	const words = s.split("-");
	const out = words.map((word, index) => {
		if (ACRONYMS[word]) return ACRONYMS[word];
		if (SMALL.has(word) && index !== 0) return word;
		if (!word) return word;
		return word.charAt(0).toUpperCase() + word.slice(1);
	});
	return tidyArticles(out.join(" "));
}

export function cleanTitle(value) {
	let text = String(value || "")
		.replace(/\s+/g, " ")
		.trim();
	if (!text) return null;
	text = text.split(/\s*[|\u2013\u2014]\s*/)[0].trim();
	text = text.replace(/^Best\s+/i, "");
	text = tidyArticles(text);
	return text || null;
}

function readCsv(relativePath) {
	const csvPath = path.resolve(process.cwd(), relativePath);
	if (!fs.existsSync(csvPath)) return "";
	return fs.readFileSync(csvPath, "utf-8");
}

export function loadCsvTitleMap() {
	const titles = {};

	try {
		for (const { slug, title } of parseCsvRows(readCsv("app/data/jeromedb.blogs.csv"))) {
			const cleaned = cleanTitle(title);
			if (cleaned) titles[`/blog/${slug}`] = cleaned;
		}
	} catch (error) {
		console.error("Error reading blog titles for site index:", error);
	}

	try {
		for (const { slug, title } of parseCsvRows(
			readCsv("app/data/jeromedb.templatestructures.csv")
		)) {
			const cleaned = cleanTitle(title);
			if (cleaned) titles[`/${slug}`] = cleaned;
		}
	} catch (error) {
		console.error("Error reading landing page titles for site index:", error);
	}

	return titles;
}

function linkText(slug, suppliedTitle) {
	const pageMatch = slug.match(/^\/blogs\/page\/(\d+)$/);
	if (MAIN_PAGES[slug]) return MAIN_PAGES[slug];
	if (pageMatch) return `Blog - Page ${pageMatch[1]}`;
	if (COURSES[slug]) return COURSES[slug];
	if (suppliedTitle) return suppliedTitle;
	return labelFromSlug(slug);
}

function blogPageNumber(href) {
	if (href === "/blogs") return 1;
	const match = href.match(/^\/blogs\/page\/(\d+)$/);
	return match ? Number(match[1]) : null;
}

function sortGroupItems(name, items) {
	if (name !== "Blog Archive") {
		return items.sort((a, b) => a.text.toLowerCase().localeCompare(b.text.toLowerCase()));
	}

	const posts = [];
	const listing = [];
	for (const item of items) {
		if (item.href.startsWith("/blog/")) posts.push(item);
		else listing.push(item);
	}

	posts.sort((a, b) => a.text.toLowerCase().localeCompare(b.text.toLowerCase()));
	listing.sort((a, b) => {
		const aNum = blogPageNumber(a.href);
		const bNum = blogPageNumber(b.href);
		if (aNum != null && bNum != null) return aNum - bNum;
		if (aNum != null) return -1;
		if (bNum != null) return 1;
		return a.text.toLowerCase().localeCompare(b.text.toLowerCase());
	});

	return [...posts, ...listing];
}

export function buildSiteIndex(pairs) {
	const supplied = {};
	for (const [slug, title] of pairs) {
		if (title) supplied[slug] = title;
	}

	const groups = {};
	for (const name of GROUP_ORDER) groups[name] = [];

	for (const [slug] of pairs) {
		const group = classify(slug);
		if (!groups[group]) groups[group] = [];
		groups[group].push(slug);
	}

	const labelled = [];
	const seenGroups = new Set();
	for (const name of [...GROUP_ORDER, ...Object.keys(groups)]) {
		if (seenGroups.has(name)) continue;
		seenGroups.add(name);
		const slugs = groups[name];
		if (!slugs?.length) continue;
		const items = sortGroupItems(
			name,
			slugs.map((slug) => ({
				href: slug,
				text: linkText(slug, supplied[slug] || null),
			}))
		);
		labelled.push({ name, items });
	}

	return labelled;
}

export async function loadSiteIndexGroups() {
	const urls = await getAllSitemapUrls();
	const titles = loadCsvTitleMap();

	const seen = new Set();
	const pairs = [];
	for (const fullUrl of urls) {
		const pathname = urlToPathname(fullUrl);
		if (!pathname || pathname === "/site-index") continue;
		const key = pathname.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		pairs.push([pathname, titles[pathname] || null]);
	}

	return buildSiteIndex(pairs);
}
