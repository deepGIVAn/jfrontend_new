// Validates app/data/redirects.csv together with route files whose loader always redirects.
// Usage: node scripts/validate-redirects.mjs [--skip-live]
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const CSV = path.join(ROOT, "app/data/redirects.csv");
const ROUTES_DIR = path.join(ROOT, "app/routes");
const ROUTESPATH_FILE = path.join(ROOT, "app/lib/routes.js");
const PUBLIC_DIR = path.join(ROOT, "public");
const LIVE_ORIGIN = "https://jeromejoseph.com";
const SKIP_LIVE = process.argv.includes("--skip-live");

// Must match the normalisation in app/utils/redirects.js
const normFrom = (p) => {
	let s = p.trim();
	if (!s.startsWith("/")) s = "/" + s;
	s = s.toLowerCase();
	if (s !== "/" && s.endsWith("/")) s = s.slice(0, -1);
	return s;
};
const stripPath = (to) => to.split(/[?#]/)[0];

// ---- CSV rows ----
const rows = fs
	.readFileSync(CSV, "utf8")
	.split(/\r?\n/)
	.map((line, i) => ({ line: i + 1, raw: line.trim() }))
	.slice(1)
	.filter((r) => r.raw)
	.map((r) => {
		const [from = "", to = ""] = r.raw.split(",").map((s) => s.trim().replace(/^"|"$/g, ""));
		return { ...r, from, to, key: normFrom(from), label: `line ${r.line} ${from}` };
	});

// ---- Route files ----
const routePathFromFile = (file) => {
	const n = file.replace(/\.(jsx|tsx|js|ts)$/, "");
	if (n === "_index") return "/";
	const segs = n
		.split(".")
		.filter((s) => s !== "_index" && !s.startsWith("_"))
		.map((s) => s.replace(/_$/, ""));
	return "/" + segs.join("/");
};
const routespathSource = fs.existsSync(ROUTESPATH_FILE) ? fs.readFileSync(ROUTESPATH_FILE, "utf8") : "";
const resolveTarget = (expr) => {
	const literal = expr.match(/^\s*["'`]([^"'`]+)["'`]\s*$/);
	if (literal) return literal[1];
	const constant = expr.match(/^\s*Routespath\.(\w+)\s*$/);
	if (constant) {
		const m = routespathSource.match(new RegExp(`\\b${constant[1]}\\s*:\\s*["'\`]([^"'\`]+)["'\`]`));
		if (m) return m[1];
	}
	return null;
};

const staticRouteFiles = fs.readdirSync(ROUTES_DIR).filter((f) => /\.(jsx|tsx|js|ts)$/.test(f) && !f.includes("$") && !f.includes("["));
// A route redirect = loader whose first statement is a permanent `return redirect(..., 301)`
const routeRedirects = [];
const unresolvedRouteRedirects = [];
for (const file of staticRouteFiles) {
	const src = fs.readFileSync(path.join(ROUTES_DIR, file), "utf8");
	const m = src.match(/export\s+(?:async\s+)?function\s+loader\s*\([^)]*\)\s*\{\s*return\s+redirect\(\s*([^,)]+),\s*(?:301|\{\s*status:\s*301\s*\})\s*\)/);
	if (!m) continue;
	const from = routePathFromFile(file);
	const to = resolveTarget(m[1]);
	if (to === null) unresolvedRouteRedirects.push(`${file}: redirect(${m[1].trim()})`);
	else routeRedirects.push({ from, to, key: normFrom(from), label: `route ${file}` });
}
const routeRedirectKeys = new Set(routeRedirects.map((r) => r.key));
const localRoutes = new Set(staticRouteFiles.map(routePathFromFile).filter((p) => !routeRedirectKeys.has(normFrom(p))));

const failures = {};
const fail = (check, msg) => (failures[check] ||= []).push(msg);

// 1. Duplicate `from` (after normalisation), including CSV rows that a route file already handles
const csvByKey = new Map();
for (const r of rows) {
	if (csvByKey.has(r.key)) fail("1 duplicate from", `${r.label} duplicates line ${csvByKey.get(r.key).line}`);
	else csvByKey.set(r.key, r);
}
// The CSV row stays useful when it agrees: app/utils/sitemapUrls.js reads the CSV to keep redirected URLs out of sitemaps.
const overlapNotes = [];
for (const rr of routeRedirects) {
	const r = csvByKey.get(rr.key);
	if (!r) continue;
	if (normFrom(stripPath(r.to)) === normFrom(stripPath(rr.to))) overlapNotes.push(`${r.label} matches ${rr.label} (same destination ${rr.to})`);
	else fail("1 duplicate from", `${r.label} -> ${r.to} conflicts with ${rr.label} -> ${rr.to}; the route file wins`);
}

// Effective redirect map: a route file wins over the CSV for its own path
const redirectByKey = new Map(csvByKey);
for (const rr of routeRedirects) redirectByKey.set(rr.key, rr);
const allRedirects = [...rows, ...routeRedirects];

// 2. `from` containing #
for (const r of rows) if (r.from.includes("#")) fail("2 from contains #", r.label);

// 3. Loops
// $.jsx and blog.$blog_slug.jsx skip a redirect whose target equals the requested path,
// so a rule like "/videos/,/videos" only strips the trailing slash and is not a loop.
const slashOnly = rows.filter((r) => normFrom(stripPath(r.to)) === r.key && r.from !== r.to);
for (const r of allRedirects) {
	if (slashOnly.includes(r)) continue;
	const seen = new Set([r.key]);
	let cur = normFrom(stripPath(r.to));
	while (redirectByKey.has(cur)) {
		if (seen.has(cur)) { fail("3 loop", `${r.label} loops back via ${cur}`); break; }
		seen.add(cur);
		cur = normFrom(stripPath(redirectByKey.get(cur).to));
	}
}

// 4. Chains: a `to` that is itself redirected (by the CSV or a route file)
for (const r of allRedirects) {
	const target = normFrom(stripPath(r.to));
	const next = redirectByKey.get(target);
	if (target !== r.key && next) fail("4 chain", `${r.label} -> ${r.to} -> ${next.to} (via ${next.label})`);
}

// 6. Lowercase, no trailing slash
for (const r of allRedirects) {
	if (r.to !== r.to.toLowerCase()) fail("6 to not lowercase", `${r.label} -> ${r.to}`);
	if (r.to !== "/" && stripPath(r.to).endsWith("/")) fail("6 to has trailing slash", `${r.label} -> ${r.to}`);
}

// 5. Destination exists: a non-redirecting route in app/routes or a file in public/, else HTTP 200 on the live site
const isLocal = (p) =>
	localRoutes.has(p) || (p !== "/" && fs.existsSync(path.join(PUBLIC_DIR, p)) && fs.statSync(path.join(PUBLIC_DIR, p)).isFile());

const destinations = [...new Set(allRedirects.map((r) => stripPath(r.to)))].sort();
const liveStatus = {};

async function check(dest) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 20000);
	try {
		const res = await fetch(LIVE_ORIGIN + dest, {
			redirect: "manual",
			signal: controller.signal,
			headers: { "User-Agent": "redirect-validator" },
		});
		const loc = res.headers.get("location");
		liveStatus[dest] = loc ? `${res.status} -> ${loc}` : String(res.status);
	} catch (e) {
		liveStatus[dest] = `error: ${e.name}`;
	} finally {
		clearTimeout(timer);
	}
}

if (!SKIP_LIVE) {
	const queue = [...destinations];
	await Promise.all(
		Array.from({ length: 6 }, async () => {
			while (queue.length) await check(queue.shift());
		})
	);
}

for (const dest of destinations) {
	const local = isLocal(dest);
	const liveOk = liveStatus[dest] === "200";
	if (!local && !liveOk) {
		const usedBy = allRedirects.filter((r) => stripPath(r.to) === dest).length;
		fail("5 destination not found", `${dest} (live: ${liveStatus[dest] ?? "not checked"}, local route: no, used by ${usedBy} rule(s))`);
	}
}
for (const u of unresolvedRouteRedirects) fail("5 destination not found", `could not read target of ${u}`);

console.log(`CSV rows: ${rows.length}`);
console.log(`Route-file redirects: ${routeRedirects.length}`);
for (const rr of routeRedirects) console.log(`  ${rr.from} -> ${rr.to}  (${rr.label.replace("route ", "")})`);
console.log(`Unique destinations: ${destinations.length}${SKIP_LIVE ? " (live check skipped)" : ""}`);
for (const r of slashOnly) console.log(`Note: ${r.label} -> ${r.to} only strips a trailing slash (not a loop)`);
for (const n of overlapNotes) console.log(`Note: ${n}`);
const labels = [
	"1 duplicate from",
	"2 from contains #",
	"3 loop",
	"4 chain",
	"5 destination not found",
	"6 to not lowercase",
	"6 to has trailing slash",
];
for (const label of labels) {
	const list = failures[label] || [];
	console.log(`\n[${list.length ? "FAIL" : "PASS"}] ${label}${list.length ? ` (${list.length})` : ""}`);
	for (const m of list) console.log("  - " + m);
}
const total = Object.values(failures).flat().length;
console.log(`\n${total ? `FAILED: ${total} problem(s)` : "ALL CHECKS PASSED"}`);
process.exit(total ? 1 : 0);
