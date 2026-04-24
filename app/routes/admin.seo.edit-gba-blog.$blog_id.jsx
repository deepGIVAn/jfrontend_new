import { useLoaderData } from "@remix-run/react";
import { API_URL } from "../env";
import AdminGBABlogPostPage from "../pages/admin/AdminGBABlogPostPage";

export async function loader({ params }) {
	const { blog_id } = params;

	let blog = null;

	try {
		const response = await fetch(`${API_URL}/gbablogs/getbyid/${blog_id}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json();
		blog = data?.data || null;

	} catch (error) {
		console.log("Error fetching blog:", error);
	}

	if (!blog) {
		throw new Response("Blog not found", { status: 404 });
	}

	return Response.json({ blog });
}

export default function AdminBlogPostEdit() {
	const { blog } = useLoaderData();

	return <AdminGBABlogPostPage blog={blog} />;
}
