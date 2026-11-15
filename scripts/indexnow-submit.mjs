// Tells Bing (and the other IndexNow search engines) which pages are new or changed.
// Run after each deploy:   node scripts/indexnow-submit.mjs
// Or for a few pages only: node scripts/indexnow-submit.mjs /sales-training /blog/some-post
//
// The key below must match the file public/<key>.txt, which has to be live on the site first.
const HOST = "jeromejoseph.com";
const KEY = "1baca71fbb700b171b9add621e4198f4";
const ORIGIN = `https://${HOST}`;
const KEY_URL = `${ORIGIN}/${KEY}.txt`;
const SITEMAPS = ["/sitemap-main.xml", "/sitemap-landing.xml", "/sitemap-blogs.xml"];

async function sitemapUrls() {
	const urls = [];
	for (const sitemap of SITEMAPS) {
		const response = await fetch(ORIGIN + sitemap);
		if (!response.ok) throw new Error(`${sitemap} returned HTTP ${response.status}`);
		const xml = await response.text();
		for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(match[1].trim());
	}
	return [...new Set(urls)];
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((arg) => (arg.startsWith("http") ? arg : ORIGIN + arg)) : await sitemapUrls();

const keyCheck = await fetch(KEY_URL);
const keyIsLive = keyCheck.ok && (await keyCheck.text()).trim() === KEY;

if (!keyIsLive) {
	console.error(`Key file ${KEY_URL} is not live yet. Deploy first, then run this again.`);
	process.exitCode = 1;
} else {
	const response = await fetch("https://api.indexnow.org/indexnow", {
		method: "POST",
		headers: { "Content-Type": "application/json; charset=utf-8" },
		body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList }),
	});
	if (response.status === 200 || response.status === 202) {
		console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`);
	} else {
		console.error(`IndexNow returned HTTP ${response.status}: ${await response.text()}`);
		process.exitCode = 1;
	}
}
