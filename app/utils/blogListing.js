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
