// Checks every link URL used in the header and footer.
//
//   node scripts/validate-nav-links.mjs
//
// Fails if a URL (1) is a `from` in app/data/redirects.csv, (2) is a route file whose loader
// only redirects, or (3) does not return 200 on https://jeromejoseph.com (redirects not followed).
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const ORIGIN = "https://jeromejoseph.com";
const FILES = ["app/components/Header.jsx", "app/components/Footer.jsx"];

// Account pages that only work when signed in; they are app links, not site pages.
const ACCOUNT_LINKS = new Set(["/dashboard", "/signin"]);

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const normalise = (p) => p.split(/[?#]/)[0].toLowerCase().replace(/\/+$/, "") || "/";

// Routespath.<key> -> value, ignoring commented-out lines
const routesPath = {};
for (const line of read("app/lib/routes.js").split("\n")) {
	const m = line.match(/^\s*([A-Za-z0-9_]+)\s*:\s*["'`]([^"'`]+)["'`]/);
	if (m && !line.trim().startsWith("//")) routesPath[m[1]] = m[2];
}

// Collect URLs: to="..." / to={"..."} / to={`...`} / link: "..." / Routespath.key in to= or link:
const found = new Map();
const add = (url, file) => {
	if (!found.has(url)) found.set(url, new Set());
	found.get(url).add(file);
};
for (const file of FILES) {
	const src = read(file).replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/^\s*\/\/.*$/gm, "");
	for (const m of src.matchAll(/\bto=(?:\{\s*)?["'`]([^"'`$]+)["'`]/g)) add(m[1], file);
	for (const m of src.matchAll(/\blink\s*:\s*["'`]([^"'`]+)["'`]/g)) add(m[1], file);
	for (const m of src.matchAll(/\b(?:to=\{\s*`?\$?\{?|link\s*:\s*)Routespath\.([A-Za-z0-9_]+)/g)) {
		if (routesPath[m[1]]) add(routesPath[m[1]], file);
		else console.log(`WARN unknown Routespath.${m[1]} in ${file}`);
	}
}

// redirects.csv sources (a rule that only strips a trailing slash is not a redirect)
const redirectFrom = new Map();
for (const line of read("app/data/redirects.csv").split(/\r?\n/).slice(1)) {
	const [from, to] = line.split(",").map((s) => (s || "").trim());
	if (!from || !to) continue;
	if (normalise(from) !== normalise(to)) redirectFrom.set(normalise(from), to);
}

// Route files whose loader is an unconditional redirect
const routeRedirects = new Map();
const routeRe = /export\s+(?:async\s+)?function\s+loader\s*\([^)]*\)\s*\{\s*return\s+redirect\(\s*([^,)]+)/;
for (const file of fs.readdirSync(path.join(ROOT, "app/routes"))) {
	const base = file.replace(/\.(jsx|tsx|js|ts)$/, "");
	if (base === file || base.includes("$")) continue;
	const m = read(`app/routes/${file}`).match(routeRe);
	if (m) routeRedirects.set(base === "_index" ? "/" : "/" + base.replace(/\./g, "/").toLowerCase(), m[1].trim());
}

async function liveStatus(p) {
	for (let attempt = 0; attempt < 2; attempt++) {
		try {
			const r = await fetch(ORIGIN + (p === "/" ? "/" : p), { redirect: "manual", signal: AbortSignal.timeout(30000) });
			return r.status === 200 ? 200 : `${r.status}${r.headers.get("location") ? " -> " + r.headers.get("location") : ""}`;
		} catch (e) {
			if (attempt === 1) return `ERR ${e.message}`;
		}
	}
}

const internal = [...found.keys()].filter((u) => u.startsWith("/"));
const external = [...found.keys()].filter((u) => !u.startsWith("/"));
const toCheck = [...new Set(internal.map(normalise))].filter((p) => !ACCOUNT_LINKS.has(p)).sort();
const problems = [];

const statuses = new Map();
let i = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
	while (i < toCheck.length) { const p = toCheck[i++]; statuses.set(p, await liveStatus(p)); }
}));

for (const p of toCheck) {
	if (redirectFrom.has(p)) problems.push(`[1 redirects.csv] ${p} -> ${redirectFrom.get(p)}`);
	if (routeRedirects.has(p)) problems.push(`[2 route redirect] ${p} -> ${routeRedirects.get(p)}`);
	if (statuses.get(p) !== 200) problems.push(`[3 live status] ${p} returned ${statuses.get(p)}`);
}

console.log(`Header + footer: ${found.size} distinct link URLs (${internal.length} internal, ${external.length} external)`);
console.log(`Checked ${toCheck.length} internal URLs against redirects.csv, redirect route files and the live site.`);
console.log(`Skipped account links (need sign-in): ${[...ACCOUNT_LINKS].filter((p) => internal.some((u) => normalise(u) === p)).join(", ") || "none"}`);
console.log(`Skipped external links: ${external.join(", ") || "none"}`);
if (problems.length) {
	console.log(`\nFAILED: ${problems.length} problem(s)`);
	problems.forEach((p) => console.log(`  ${p}`));
	process.exit(1);
}
console.log(`\nALL NAV LINKS PASS (${toCheck.length} URLs: none redirected, all 200 live)`);
