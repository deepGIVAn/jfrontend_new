const CRAWLER_UA =
	/googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|semrushbot|ahrefsbot|mj12bot|dotbot|petalbot|applebot|gptbot|claudebot|bytespider|ia_archiver/i;

/**
 * Detect common search / SEO crawlers from a Request or User-Agent string.
 */
export function isSearchCrawler(requestOrUa) {
	const ua =
		typeof requestOrUa === "string"
			? requestOrUa
			: requestOrUa?.headers?.get?.("user-agent") || "";
	return CRAWLER_UA.test(ua);
}
