import { API_URL } from "../env";
import BlogDetailPage from "../pages/BlogDetailPage";
import { useLoaderData } from "@remix-run/react";
import StructuredDataScripts from "../components/common/StructuredDataScripts";

export const meta = ({ data }) => {
		const blog = data?.blog;
		
		return [
				{ 
						title: blog?.metatitle || blog?.title || "Blogs | Insights from Dr. Jerome Joseph on Branding & Success" 
				},
				{ 
						name: "description", 
						content: blog?.metadescription || "Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore's top keynote speaker." 
				},
		];
};

export async function loader({ params }) {
	const { blog_slug } = params;

	let blog = null;
	let blogs = [];

	try {
		const response = await fetch(`${API_URL}/blogs/getbyslug/${blog_slug}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json();
		blog = data?.data || null;
		// console.log(blog);
	} catch (error) {
		console.log("Error fetching blogs:", error);
	}

	if (!blog) {
		throw new Response("Blog not found", { status: 404 });
	}

	try {
		const response = await fetch(`${API_URL}/blogs/getforhome`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json();
		blogs = data?.data || [];
	} catch (error) {
		console.log("Error fetching blogs:", error);
	}

	return { blog, blogs };
}

export default function BlogDetail() {
	const { blog, blogs } = useLoaderData();

	return (
		<>
			<StructuredDataScripts
				articleSchema={blog?.articleSchema}
				faqSchema={blog?.faqSchema}
				howToSchema={blog?.howToSchema}
			/>
			<BlogDetailPage blog={blog} blogs={blogs} />
		</>
	)
}
