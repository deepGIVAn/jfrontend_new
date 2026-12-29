/**
 * Upgrade rendered http:// href/src values from the SEO fix list (Fix 9 + Fix 12).
 * Surrounding copy is not changed — only the link target.
 *
 * CMS body HTML still needs a one-off updateMany on the backend; this sanitizer
 * covers what the browser actually follows in the meantime.
 * Do not rewrite http://aikeynotespeakertrainer.com until HTTPS is confirmed live.
 */
import { sanitizeHtml } from "./sanitizeHtml";

const HTTPS_HOSTS = new Set([
	"jasper.ai",
	"www.jasper.ai",
	"otter.ai",
	"www.otter.ai",
	"fireflies.ai",
	"www.fireflies.ai",
	"apollo.io",
	"www.apollo.io",
	"copy.ai",
	"www.copy.ai",
	"pictory.ai",
	"www.pictory.ai",
]);

function upgradeUrl(raw) {
	if (!raw || typeof raw !== "string") return raw;

	let next = raw.trim();
	if (/singstat\.gov\.sg\/gdp\/?$/i.test(next.split("?")[0])) {
		return "https://www.singstat.gov.sg/";
	}

	try {
		const url = new URL(next);
		const host = url.hostname.toLowerCase();

		if (host === "pictory.ai" || host === "www.pictory.ai") {
			return `https://pictory.ai${url.pathname === "/" ? "" : url.pathname}${url.search}${url.hash}`;
		}

		if (host === "jeromejoseph.com" || host === "www.jeromejoseph.com") {
			const path = url.pathname === "/" ? "" : url.pathname;
			return `https://jeromejoseph.com${path}${url.search}${url.hash}`;
		}

		if (url.protocol === "http:" && HTTPS_HOSTS.has(host)) {
			url.protocol = "https:";
			return url.toString();
		}
	} catch {
		return raw;
	}

	return raw;
}

export function sanitizeHttpLinks(html) {
	if (!html || typeof html !== "string") return html || "";

	return sanitizeHtml(html).replace(/\b(href|src)\s*=\s*(["'])([^"']+)\2/gi, (full, attr, quote, url) => {
		const upgraded = upgradeUrl(url);
		if (upgraded === url) return full;
		return `${attr}=${quote}${upgraded}${quote}`;
	});
}
