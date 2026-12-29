import { API_URL } from "../env";
import { BLOGS_PAGE_SIZE, toBlogListItems } from "./blogListing";
import { loadRedirects } from "./redirects";

const FETCH_LIMIT = 100;
const FETCH_MAX_PAGES = 50;
const FETCH_TIMEOUT_MS = 15000;
const CACHE_MS = 5 * 60 * 1000;
const cache = new Map();

// A post whose /blog/<slug> address is a redirect source no longer has a page of its own,
// so it must not get a card in the listing (the card would link to a 301).
function isRedirected(blog, redirects) {
	const pathname = `/blog/${String(blog?.slug || "").trim().toLowerCase()}`;
	const dest = redirects[pathname];
	return dest !== undefined && dest !== pathname;
}

async function fetchAllBlogs(searchParam) {
	const items = [];
	for (let page = 1; page <= FETCH_MAX_PAGES; page += 1) {
		const params = new URLSearchParams({ page: String(page), limit: String(FETCH_LIMIT) });
		if (searchParam) params.set("search", searchParam);
		const response = await fetch(`${API_URL}/blogs/getall?${params.toString()}`, {
			method: "GET",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
			signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		});
		if (!response.ok) throw new Error(`/blogs/getall returned HTTP ${response.status}`);
		const json = await response.json();
		if (!Array.isArray(json?.data)) throw new Error("/blogs/getall returned an unexpected response");
		items.push(...json.data);
		if (json.data.length === 0 || page >= (json.pagination?.pages ?? 1)) break;
	}
	return items;
}

// Every post that still has its own page, in the backend's order. Cached for a few minutes.
async function getLiveBlogs(searchParam = "") {
	const cached = cache.get(searchParam);
	if (cached && Date.now() - cached.at < CACHE_MS) return cached.blogs;

	try {
		const [items, redirects] = await Promise.all([fetchAllBlogs(searchParam), loadRedirects()]);
		const blogs = toBlogListItems(items.filter((blog) => !isRedirected(blog, redirects)));
		if (!searchParam) cache.set(searchParam, { at: Date.now(), blogs });
		return blogs;
	} catch (error) {
		console.error("[Loader] Could not build the filtered blog list:", error);
		return cached ? cached.blogs : null;
	}
}

// Fallback: the backend's own pagination (may include redirected posts). Only used when
// the full list cannot be read, so the listing never goes empty.
async function loadBackendPage({ page, searchParam }) {
	let blogs = [];
	let pagination = { total: 0, page, limit: BLOGS_PAGE_SIZE, pages: 1 };
	try {
		const params = new URLSearchParams({ page: String(page), limit: String(BLOGS_PAGE_SIZE) });
		if (searchParam) params.set("search", searchParam);
		const response = await fetch(`${API_URL}/blogs/getall?${params.toString()}`, {
			method: "GET",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
		});
		if (!response.ok) {
			console.error(`[Loader] HTTP error fetching blogs! Status: ${response.status} ${response.statusText}`);
			return { blogs, pagination };
		}
		const data = await response.json();
		blogs = toBlogListItems(data?.data || []);
		if (data?.pagination) pagination = data.pagination;
	} catch (error) {
		console.error("[Loader] Error fetching blogs:", error);
	}
	return { blogs, pagination };
}

export async function countLiveBlogs() {
	const blogs = await getLiveBlogs();
	return blogs ? blogs.length : null;
}

export async function loadBlogListing({ page, search = "", categories = "" }) {
	const searchParam = search || (categories ? categories.split(",").join("|") : "");

	const all = await getLiveBlogs(searchParam);
	if (!all) {
		const fallback = await loadBackendPage({ page, searchParam });
		return { ...fallback, search, categories };
	}

	const total = all.length;
	const pages = Math.max(1, Math.ceil(total / BLOGS_PAGE_SIZE));
	const start = (page - 1) * BLOGS_PAGE_SIZE;
	return {
		blogs: all.slice(start, start + BLOGS_PAGE_SIZE),
		pagination: { total, page, limit: BLOGS_PAGE_SIZE, pages },
		search,
		categories,
	};
}
