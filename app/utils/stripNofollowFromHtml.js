import { sanitizeHtml } from "./sanitizeHtml";

/**
 * Determines whether a URL is an internal link for jeromejoseph.com.
 */
export const isInternalHref = (href) => {
	if (!href) return true;
	const trimmed = href.trim();
	if (
		trimmed.startsWith("/") ||
		trimmed.startsWith("#") ||
		trimmed.startsWith("?") ||
		trimmed.startsWith("mailto:") ||
		trimmed.startsWith("tel:")
	) {
		return true;
	}

	try {
		const parsed = new URL(trimmed, "https://jeromejoseph.com");
		const hostname = parsed.hostname.toLowerCase();
		return (
			hostname === "jeromejoseph.com" ||
			hostname === "www.jeromejoseph.com" ||
			hostname === "backend.jeromejoseph.com" ||
			hostname === "www.backend.jeromejoseph.com" ||
			hostname === "localhost"
		);
	} catch {
		return false;
	}
};

/**
 * Remove `target="_blank"` and `rel` (noreferrer, noopener, nofollow) from internal links.
 * Normalizes external links to `target="_blank" rel="noopener"` without noreferrer or nofollow.
 */
export function stripNofollowFromHtml(html) {
	if (!html || typeof html !== "string") return html || "";

	return sanitizeHtml(html).replace(/<a\b([^>]*)>/gi, (full, attrs = "") => {
		const hrefMatch = attrs.match(/\shref\s*=\s*(["'])(.*?)\1/i);
		const href = hrefMatch ? hrefMatch[2] : "";

		const isInternal = isInternalHref(href);

		if (isInternal) {
			// For internal links: remove target and rel completely so navigation stays in same tab with link equity & referrer intact
			const cleanedAttrs = attrs
				.replace(/\starget\s*=\s*(["']).*?\1/gi, "")
				.replace(/\srel\s*=\s*(["']).*?\1/gi, "");

			return `<a${cleanedAttrs}>`;
		} else {
			// For external links: keep target="_blank" and rel="noopener" (strip noreferrer and nofollow)
			const cleanedAttrs = attrs
				.replace(/\starget\s*=\s*(["']).*?\1/gi, "")
				.replace(/\srel\s*=\s*(["']).*?\1/gi, "");

			return `<a${cleanedAttrs} target="_blank" rel="noopener">`;
		}
	});
}

export function unwrapSelfLinks(html, pathname) {
	if (!html || typeof html !== "string" || !pathname) return html || "";

	const escaped = pathname.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const hrefPattern = new RegExp(
		`<a\\b([^>]*?)href\\s*=\\s*(["'])([^"'\\s]*${escaped}\\/?)\\2([^>]*)>([\\s\\S]*?)<\\/a>`,
		"gi"
	);
	return html.replace(hrefPattern, "$5");
}

