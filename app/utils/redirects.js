import csvContent from "../data/redirects.csv?raw";

let cached = null;

/**
 * Parses the redirect rules in app/data/redirects.csv (bundled as text, so this works both
 * at build time and in the browser). Returns an object map of normalized fromPath -> toPath.
 */
function parseRedirects() {
	const redirects = {};
	const lines = csvContent.split(/\r?\n/);

	// Start from 1 to skip header row (from,to)
	for (let i = 1; i < lines.length; i++) {
		const line = lines[i].trim();
		if (!line) continue;

		// Split by comma
		const parts = line.split(",");
		if (parts.length >= 2) {
			let fromPath = parts[0].trim();
			let toPath = parts[1].trim();

			// Strip surrounding quotes if any
			if (fromPath.startsWith('"') && fromPath.endsWith('"')) {
				fromPath = fromPath.slice(1, -1).trim();
			}
			if (toPath.startsWith('"') && toPath.endsWith('"')) {
				toPath = toPath.slice(1, -1).trim();
			}

			if (!fromPath) continue;

			// Ensure the fromPath starts with a slash
			if (!fromPath.startsWith("/")) {
				fromPath = "/" + fromPath;
			}

			// Normalize: lowercase and remove trailing slash (if not just "/")
			let cleanFrom = fromPath.toLowerCase();
			if (cleanFrom !== "/" && cleanFrom.endsWith("/")) {
				cleanFrom = cleanFrom.slice(0, -1);
			}

			redirects[cleanFrom] = toPath;
		}
	}

	return redirects;
}

export async function loadRedirects() {
	if (!cached) cached = parseRedirects();
	return cached;
}
