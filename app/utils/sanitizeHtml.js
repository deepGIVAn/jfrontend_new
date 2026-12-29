import DOMPurify from "isomorphic-dompurify";

// HTML written in the admin panel (blog bodies, FAQ answers, testimonials, CMS sections) is
// rendered with dangerouslySetInnerHTML. This removes anything that can run code (scripts,
// event handlers, javascript: links) and leaves the editor's formatting as it is.
const CONFIG = {
	ADD_TAGS: ["iframe"],
	ADD_ATTR: ["target", "colwidth", "allow", "allowfullscreen", "frameborder", "scrolling", "loading", "fetchpriority", "decoding"],
};

let hooked = false;
function ensureHooks() {
	if (hooked) return;
	hooked = true;
	// Embedded players are fine; an iframe may only point at an https page.
	DOMPurify.addHook("uponSanitizeElement", (node, data) => {
		if (data.tagName !== "iframe") return;
		const src = node.getAttribute?.("src") || "";
		if (!/^https:\/\//i.test(src.trim())) node.parentNode?.removeChild(node);
	});
}

const cache = new Map();
const CACHE_LIMIT = 500;

export function sanitizeHtml(html) {
	if (!html || typeof html !== "string") return html || "";
	// Plain text cannot carry markup, so there is nothing to clean.
	if (!/[<&]/.test(html)) return html;

	const cached = cache.get(html);
	if (cached !== undefined) return cached;

	ensureHooks();
	const clean = DOMPurify.sanitize(html, CONFIG);
	if (cache.size >= CACHE_LIMIT) cache.clear();
	cache.set(html, clean);
	return clean;
}
