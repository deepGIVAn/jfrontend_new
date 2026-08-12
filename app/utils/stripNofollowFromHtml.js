/**
 * Remove `nofollow` from rel attributes on anchor tags.
 * Keeps other rel tokens (e.g. noopener noreferrer). Drops empty rel.
 */
export function stripNofollowFromHtml(html) {
	if (!html || typeof html !== "string") return html || "";

	return html.replace(/<a\b([^>]*)>/gi, (full, attrs = "") => {
		const relMatch = attrs.match(/\srel\s*=\s*(["'])(.*?)\1/i);
		if (!relMatch) return full;

		const quote = relMatch[1];
		const cleanedRel = relMatch[2]
			.split(/\s+/)
			.filter((token) => token && token.toLowerCase() !== "nofollow")
			.join(" ");

		const withoutRel = attrs.replace(/\srel\s*=\s*(["']).*?\1/i, "");
		if (!cleanedRel) {
			return `<a${withoutRel}>`;
		}

		return `<a${withoutRel} rel=${quote}${cleanedRel}${quote}>`;
	});
}
