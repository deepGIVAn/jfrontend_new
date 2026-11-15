import { useLoaderData } from "@remix-run/react";
import BlogPage from "../pages/BlogPage";
import { blogListingMeta, blogsPagePath, parsePositiveInt } from "../utils/blogListing";
import { loadBlogListing } from "../utils/blogListing.server";

export const meta = blogListingMeta;

export async function loader({ request }) {
	const url = new URL(request.url);
	const search = url.searchParams.get("search") || "";
	const categories = url.searchParams.get("categories") || "";
	const queryPage = parsePositiveInt(url.searchParams.get("page"), 1);
	const isFiltered = Boolean(search || categories);

	if (!isFiltered && url.searchParams.has("page")) {
		return new Response(null, {
			status: 301,
			headers: { Location: blogsPagePath(queryPage) },
		});
	}

	return loadBlogListing({ page: queryPage, search, categories });
}

export default function Blogspage() {
	const { blogs, pagination } = useLoaderData();

	return <BlogPage blogs={blogs} pagination={pagination} />;
}
