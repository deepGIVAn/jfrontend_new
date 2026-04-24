import { useLoaderData } from "@remix-run/react";
import BlogPage from "../pages/BlogPage";
import { API_URL } from "../env";

export const meta = () => {
	return [
		{ title: "Blogs | Insights from Dr. Jerome Joseph on Branding & Success" },
		{ name: "description", content: "Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore’s top keynote speaker." },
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
		const response = await fetch(`${API_URL}/blogs/getall?${params.toString()}`, {
			method: "GET",
			headers: { "Content-Type": "application/json" },
		});
		const data = await response.json();
		blogs = data?.data || [];
		if (data?.pagination) pagination = data.pagination;
	} catch (error) {
		console.log("Error fetching blogs:", error);
	}

	return { blogs, pagination };
}

export default function Blogspage() {
	const { blogs, pagination } = useLoaderData();

	return <BlogPage blogs={blogs} pagination={pagination} />;
}
