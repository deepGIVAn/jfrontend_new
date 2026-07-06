import { useLoaderData } from "@remix-run/react";
import BlogPage from "../pages/BlogPage";
import { API_URL } from "../env";

export const meta = () => {
	const title = "Blogs | Insights from Dr. Jerome Joseph on Branding & Success";
	const description = "Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore’s top keynote speaker.";
	return [
		{ title },
		{ name: "description", content: description },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
		{ property: "og:url", content: "https://jeromejoseph.com/blogs" },
		{ property: "og:type", content: "website" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
	];
};

export async function loader({ request }) {
	const url = new URL(request.url);
	const page = parseInt(url.searchParams.get('page')) || 1;
	const search = url.searchParams.get('search') || '';
	const categories = url.searchParams.get('categories') || '';

	let blogs = [];
	let pagination = { total: 0, page: 1, limit: 9, pages: 1 };

	try {
		const params = new URLSearchParams({ page, limit: 9 });
		if (search) {
			params.set('search', search);
		} else if (categories) {
			// map selected categories to regex OR pattern — backend searches category field with $regex
			params.set('search', categories.split(',').join('|'));
		}
		const fetchUrl = `${API_URL}/blogs/getall?${params.toString()}`;
		console.log(`[Loader] Fetching blogs from: ${fetchUrl}`);

		const response = await fetch(fetchUrl, {
			method: "GET",
			headers: { 
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
		});

		if (!response.ok) {
			const text = await response.text();
			console.error(`[Loader] HTTP error fetching blogs! Status: ${response.status} ${response.statusText}. Response body:`, text.slice(0, 1000));
			return { blogs: [], pagination };
		}

		const responseText = await response.text();
		let data;
		try {
			data = JSON.parse(responseText);
		} catch (parseError) {
			console.error(`[Loader] JSON parse error fetching blogs! Status: ${response.status}. Response was not valid JSON. Response body snippet:`, responseText.slice(0, 1000));
			throw parseError;
		}

		blogs = data?.data || [];
		if (data?.pagination) pagination = data.pagination;
	} catch (error) {
		console.error("[Loader] Error fetching blogs:", error);
	}

	return { blogs, pagination };
}

export default function Blogspage() {
	const { blogs, pagination } = useLoaderData();

	return <BlogPage blogs={blogs} pagination={pagination} />;
}
