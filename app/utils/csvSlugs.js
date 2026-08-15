function parseCsvLine(line) {
	const fields = [];
	let current = "";
	let inQuotes = false;

	for (let i = 0; i < line.length; i += 1) {
		const char = line[i];
		if (inQuotes) {
			if (char === '"') {
				if (line[i + 1] === '"') {
					current += '"';
					i += 1;
				} else {
					inQuotes = false;
				}
			} else {
				current += char;
			}
		} else if (char === '"') {
			inQuotes = true;
		} else if (char === ",") {
			fields.push(current.trim());
			current = "";
		} else {
			current += char;
		}
	}

	fields.push(current.trim());
	return fields;
}

/**
 * Parse slug + title (+ optional updatedAt) rows from a CSV whose first column is `slug`.
 * Skips the header row and ignores empty lines.
 * Titles may contain commas and quotes; updatedAt is optional for older 2-column dumps.
 */
export function parseCsvRows(csvContent) {
	return csvContent
		.split(/\r?\n/)
		.slice(1)
		.map((line) => line.trim())
		.filter((line) => line.length > 0)
		.map((line) => {
			const fields = parseCsvLine(line);
			const slug = (fields[0] || "").trim();
			const title = (fields[1] || "").trim() || null;
			const updatedAt = (fields[2] || "").trim() || null;
			return { slug, title, updatedAt };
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
