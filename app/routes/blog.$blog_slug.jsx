import { BlogsData } from "../data/blogs";
import BlogDetailPage from "../pages/BlogDetailPage";
import { useLoaderData } from "@remix-run/react";

export async function loader({ params }) {
	const { blog_slug } = params;

	const blog = BlogsData.find(blog => blog.slug === blog_slug);

	if (!blog) {
		throw new Response("Blog not found", { status: 404 });
	}

	return { blog };
}

export default function BlogDetail() {
	const { blog } = useLoaderData();
	
	return (
		<>
			<BlogDetailPage blog={blog} />
		</>
	)
}
