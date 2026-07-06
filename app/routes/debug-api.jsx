import { json } from "@remix-run/node";
import dns from "dns/promises";

export async function loader() {
	const results = {};

	// 1. DNS Resolution
	try {
		results.dns_www_backend = await dns.resolve4("www.backend.jeromejoseph.com");
	} catch (e) {
		results.dns_www_backend_error = e.message;
	}

	try {
		results.dns_backend = await dns.resolve4("backend.jeromejoseph.com");
	} catch (e) {
		results.dns_backend_error = e.message;
	}

	// 2. Fetch www.backend
	const wwwUrl = "https://www.backend.jeromejoseph.com/api/blogs/getall?page=1&limit=9";
	try {
		const res = await fetch(wwwUrl, {
			method: "GET",
			headers: { "Accept": "application/json" }
		});
		results.www_fetch = {
			status: res.status,
			statusText: res.statusText,
			headers: Object.fromEntries(res.headers.entries()),
		};
		const text = await res.text();
		results.www_fetch.bodySnippet = text.slice(0, 1000);
	} catch (e) {
		results.www_fetch_error = e.message;
	}

	// 3. Fetch backend (non-www)
	const nonWwwUrl = "https://backend.jeromejoseph.com/api/blogs/getall?page=1&limit=9";
	try {
		const res = await fetch(nonWwwUrl, {
			method: "GET",
			headers: { "Accept": "application/json" }
		});
		results.non_www_fetch = {
			status: res.status,
			statusText: res.statusText,
			headers: Object.fromEntries(res.headers.entries()),
		};
		const text = await res.text();
		results.non_www_fetch.bodySnippet = text.slice(0, 1000);
	} catch (e) {
		results.non_www_fetch_error = e.message;
	}

	return json(results);
}

export default function DebugApi() {
	return null;
}
