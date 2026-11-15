import { isRouteErrorResponse, useLoaderData, useRouteError } from "@remix-run/react";
import BlogPage from "../pages/BlogPage";
import NotFoundPage from "../pages/NotFoundPage";
import { blogListingMeta, blogsPagePath, parsePositiveInt } from "../utils/blogListing";
import { loadBlogListing } from "../utils/blogListing.server";

export const meta = blogListingMeta;

export async function loader({ request, params }) {
	const page = parsePositiveInt(params.page, NaN);
	if (!Number.isFinite(page)) {
		throw new Response("Blog page not found", { status: 404 });
	}

	if (page === 1) {
		return new Response(null, {
			status: 301,
			headers: { Location: "/blogs" },
		});
	}

	const url = new URL(request.url);
	const search = url.searchParams.get("search") || "";
	const categories = url.searchParams.get("categories") || "";
	if (search || categories) {
		const next = new URLSearchParams({ page: String(page) });
		if (search) next.set("search", search);
		if (categories) next.set("categories", categories);
		return new Response(null, {
			status: 301,
			headers: { Location: `/blogs?${next.toString()}` },
		});
	}

	const result = await loadBlogListing({ page });
	const totalPages = result.pagination?.pages || 1;
	const total = result.pagination?.total || 0;
	// The listing got shorter when redirected posts were removed. Old page numbers past the
	// end go to the last page instead of returning 404.
	if (total > 0 && page > totalPages) {
		return new Response(null, {
			status: 301,
			headers: { Location: blogsPagePath(totalPages) },
		});
	}

	return result;
}

export default function BlogsPaginatedPage() {
	const { blogs, pagination } = useLoaderData();

	return <BlogPage blogs={blogs} pagination={pagination} />;
}

export function ErrorBoundary() {
	const error = useRouteError();

	if (isRouteErrorResponse(error) && error.status === 404) {
		return <NotFoundPage />;
	}

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-dark-100 text-white p-4">
			<h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
			<p className="text-white/60 mb-6">{error?.message || "An unexpected error occurred."}</p>
			<a href="/blogs" className="px-6 py-3 bg-[#71A3EE] text-white rounded-lg hover:bg-opacity-90 transition-all">
				Go to blogs
			</a>
		</div>
	);
}
