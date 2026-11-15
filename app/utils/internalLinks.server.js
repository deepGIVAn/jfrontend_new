import { loadRedirects } from "./redirects";

// Redirects that live in route files rather than in app/data/redirects.csv.
const ROUTE_REDIRECTS = {
	"/about-dr-jerome-joseph": "/about",
	"/ai-training-for-corporates-singapore": "/ai-training",
	"/dr-jerome-joseph-ai": "/ai",
	"/dr-jerome-joseph-books": "/books",
	"/dr-jerome-joseph-contact-us": "/contact-us",
	"/dr-jerome-joseph-keynotes": "/keynotes",
	"/dr-jerome-joseph-masterclasses": "/corporate-training",
	"/dr-jerome-joseph-personal-brand-coaching": "/personal-brand-coaching",
	"/dr-jerome-joseph-strategic-advisory": "/strategic-advisory",
	"/keynote-speaker-and-trainer-dubai": "/keynote-speaker-dubai",
	"/keynote-speaker-singapore": "/keynotes",
	"/masterclasses": "/corporate-training",
};

// Links in CMS content to pages that never existed (they return 404).
const BROKEN_LINK_FIXES = {
	"/keynote-speaker-fees": "/contact-us",
};

const HREF_RE = /href=(["'])(https?:\/\/(?:www\.)?jeromejoseph\.com)?(\/[^"'#?\s]*)([#?][^"']*)?\1/gi;
const MAX_HOPS = 5;

function normalise(pathname) {
	const clean = pathname.toLowerCase().replace(/\/+$/, "");
	return clean || "/";
}

// Follows the redirect map to the final address. Returns null when the path is not redirected.
function finalDestination(pathname, map) {
	let current = pathname;
	let changed = false;
	for (let hop = 0; hop < MAX_HOPS; hop += 1) {
		const dest = map[normalise(current)];
		if (dest === undefined || !dest.startsWith("/") || normalise(dest) === normalise(current)) break;
		current = dest;
		changed = true;
	}
	return changed ? current : null;
}

function fixString(text, map) {
	if (!text.includes("href=")) return text;
	return text.replace(HREF_RE, (match, quote, origin = "", pathname, suffix = "") => {
		if (pathname.startsWith("//")) return match;
		const dest = finalDestination(pathname, map);
		if (!dest) return match;
		return `href=${quote}${origin}${dest}${suffix}${quote}`;
	});
}

// A field that holds one bare link, such as a blog post's cta1_btnlink.
const LINK_KEY_RE = /link$/i;
const BARE_LINK_RE = /^(https?:\/\/(?:www\.)?jeromejoseph\.com)?(\/[^"'#?\s]*)([#?]\S*)?$/i;

function fixBareLink(text, map) {
	const parts = BARE_LINK_RE.exec(text.trim());
	if (!parts || parts[2].startsWith("//")) return text;
	const dest = finalDestination(parts[2], map);
	return dest ? `${parts[1] || ""}${dest}${parts[3] || ""}` : text;
}

function fixValue(value, map, key = "") {
	if (typeof value === "string") {
		return LINK_KEY_RE.test(key) ? fixBareLink(value, map) : fixString(value, map);
	}
	if (Array.isArray(value)) return value.map((item) => fixValue(item, map, key));
	if (value && typeof value === "object") {
		const out = {};
		for (const [itemKey, item] of Object.entries(value)) out[itemKey] = fixValue(item, map, itemKey);
		return out;
	}
	return value;
}

/**
 * CMS content (blog posts, landing pages) still links to addresses that now redirect.
 * This rewrites every such href in the loaded data to the final address, so pages link
 * straight to the live page. Only href="..." values are touched; text stays the same.
 */
export async function fixRedirectedLinks(data) {
	if (!data) return data;
	try {
		const redirects = await loadRedirects();
		return fixValue(data, { ...redirects, ...ROUTE_REDIRECTS, ...BROKEN_LINK_FIXES });
	} catch (error) {
		console.error("Could not rewrite redirected links:", error);
		return data;
	}
}
