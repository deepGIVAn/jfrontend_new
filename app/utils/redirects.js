/* eslint-disable no-undef */
import fs from "fs";
import path from "path";

/**
 * Loads and parses the redirect rules from app/data/redirects.csv.
 * Returns an object map of normalized fromPath -> toPath.
 */
export async function loadRedirects() {
	const csvPath = path.resolve(process.cwd(), "app/data/redirects.csv");
	const redirects = {};

	try {
		if (fs.existsSync(csvPath)) {
			const csvContent = await fs.promises.readFile(csvPath, "utf-8");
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
		} else {
			console.warn(`Redirects CSV file not found at: ${csvPath}`);
		}
	} catch (error) {
		console.error("Error reading or parsing redirects.csv:", error);
	}

	return redirects;
}
