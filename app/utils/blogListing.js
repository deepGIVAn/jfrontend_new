import { API_URL } from "../env";

export const BLOGS_PAGE_SIZE = 9;
export const BLOGS_LISTING_TITLE = "AI, Branding, Sales & Culture Insights | Dr. Jerome Joseph";
export const BLOGS_LISTING_DESCRIPTION =
	"Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore's top keynote speaker.";

export function parsePositiveInt(value, fallback = 1) {
	const n = parseInt(value, 10);
	return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function blogsPagePath(page) {
	const n = Number(page);
	if (!Number.isFinite(n) || n <= 1) return "/blogs";
	return `/blogs/page/${n}`;
}

export function blogsPageCanonical(page) {
	return `https://jeromejoseph.com${blogsPagePath(page)}`;
}

const BLOG_LIST_FIELDS = [
	"_id",
	"title",
	"slug",
	"description",
	"imageUrl",
	"createdAt",
	"category",
	"author",
	"isActive",
];

export function toBlogListItem(blog) {
	if (!blog || typeof blog !== "object") return blog;
	const item = {};
	for (const key of BLOG_LIST_FIELDS) {
		if (blog[key] !== undefined) item[key] = blog[key];
	}
	return item;
}

export function toBlogListItems(blogs) {
	if (!Array.isArray(blogs)) return [];
	return blogs.map(toBlogListItem);
}

export async function loadBlogListing({ page, search = "", categories = "" }) {
	let blogs = [];
	let pagination = { total: 0, page, limit: BLOGS_PAGE_SIZE, pages: 1 };

	try {
		const params = new URLSearchParams({ page: String(page), limit: String(BLOGS_PAGE_SIZE) });
		if (search) {
			params.set("search", search);
		} else if (categories) {
			params.set("search", categories.split(",").join("|"));
		}
		const fetchUrl = `${API_URL}/blogs/getall?${params.toString()}`;
		console.log(`[Loader] Fetching blogs from: ${fetchUrl}`);

		const response = await fetch(fetchUrl, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
			},
		});

		if (!response.ok) {
			const text = await response.text();
			console.error(
				`[Loader] HTTP error fetching blogs! Status: ${response.status} ${response.statusText}. Response body:`,
				text.slice(0, 1000)
			);
			return { blogs, pagination, search, categories };
		}

		const responseText = await response.text();
		let data;
		try {
			data = JSON.parse(responseText);
		} catch (parseError) {
			console.error(
				`[Loader] JSON parse error fetching blogs! Status: ${response.status}. Response was not valid JSON. Response body snippet:`,
				responseText.slice(0, 1000)
			);
			throw parseError;
		}

		blogs = toBlogListItems(data?.data || []);
		if (data?.pagination) pagination = data.pagination;
	} catch (error) {
		console.error("[Loader] Error fetching blogs:", error);
	}

	return { blogs, pagination, search, categories };
}

export function blogListingMeta({ data }) {
	const page = data?.pagination?.page || 1;
	const pages = data?.pagination?.pages || 1;
	const isFiltered = Boolean(data?.search || data?.categories);
	const canonical = blogsPageCanonical(isFiltered ? 1 : page);

	const tags = [
		{ title: BLOGS_LISTING_TITLE },
		{ name: "description", content: BLOGS_LISTING_DESCRIPTION },
		{ tagName: "link", rel: "canonical", href: canonical },
		{ property: "og:title", content: BLOGS_LISTING_TITLE },
		{ property: "og:description", content: BLOGS_LISTING_DESCRIPTION },
		{ property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
		{ property: "og:url", content: canonical },
		{ property: "og:type", content: "website" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: BLOGS_LISTING_TITLE },
		{ name: "twitter:description", content: BLOGS_LISTING_DESCRIPTION },
		{ name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
	];

	if (!isFiltered) {
		if (page > 1) {
			tags.push({ tagName: "link", rel: "prev", href: blogsPageCanonical(page - 1) });
		}
		if (page < pages) {
			tags.push({ tagName: "link", rel: "next", href: blogsPageCanonical(page + 1) });
		}
	}

	return tags;
}
