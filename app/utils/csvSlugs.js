function unquote(value) {
	let text = String(value).trim();
	if (
		(text.startsWith('"') && text.endsWith('"')) ||
		(text.startsWith("'") && text.endsWith("'"))
	) {
		text = text.slice(1, -1);
	}
	return text.replace(/""/g, '"').trim();
}

/**
 * Parse slug + title rows from a CSV whose first column is `slug`.
 * Skips the header row and ignores empty lines.
 * Titles may contain commas; slugs do not, so the first comma splits the columns.
 */
export function parseCsvRows(csvContent) {
	return csvContent
		.split(/\r?\n/)
		.slice(1)
		.map((line) => line.trim())
		.filter((line) => line.length > 0)
		.map((line) => {
			const comma = line.indexOf(",");
			if (comma === -1) {
				return { slug: line.trim(), title: null };
			}
			const slug = line.slice(0, comma).trim();
			const title = unquote(line.slice(comma + 1));
			return { slug, title: title || null };
		})
		.filter((row) => row.slug.length > 0);
}

/**
 * Parse slug values from a CSV whose first column is `slug`.
 * Skips the header row and ignores empty lines.
 */
export function parseCsvSlugs(csvContent) {
	return parseCsvRows(csvContent).map((row) => row.slug);
}
