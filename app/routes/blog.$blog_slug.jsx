import { API_URL } from "../env";
import BlogDetailPage from "../pages/BlogDetailPage";
import { useLoaderData } from "@remix-run/react";
import StructuredDataScripts from "../components/common/StructuredDataScripts";

export const meta = ({ data }) => {
	const blog = data?.blog;
	const title = blog?.metatitle || blog?.title || "Blogs | Insights from Dr. Jerome Joseph on Branding & Success";
	const description = blog?.metadescription || "Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore's top keynote speaker.";
	const ogImage = blog?.imageUrl 
		? (blog.imageUrl.startsWith('http') ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`) 
		: "https://jeromejoseph.com/images/1a_obl8fe.avif";
	const canonical = `https://jeromejoseph.com/blog/${blog?.slug || ""}`;

	return [
		{ title },
		{ name: "description", content: description },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:image", content: ogImage },
		{ property: "og:url", content: canonical },
		{ property: "og:type", content: "article" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: ogImage },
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

	// Clean up legacy WordPress paths in articleSchema dynamically
	let cleanArticleSchema = blog?.articleSchema;
	if (cleanArticleSchema && typeof cleanArticleSchema === "string") {
		try {
			const parsed = JSON.parse(cleanArticleSchema.trim());
			if (parsed && typeof parsed === "object") {
				if (blog.imageUrl) {
					parsed.image = blog.imageUrl.startsWith("http") ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`;
				}
				if (blog.createdAt) {
					parsed.datePublished = blog.createdAt;
				}
				if (blog.updatedAt) {
					parsed.dateModified = blog.updatedAt;
				}
				cleanArticleSchema = JSON.stringify(parsed);
			}
		} catch (e) {
			if (blog.imageUrl) {
				const fullImgUrl = blog.imageUrl.startsWith("http") ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`;
				cleanArticleSchema = cleanArticleSchema.replace(/https:\/\/jeromejoseph\.com\/wp-content\/uploads\/[^\"]+/g, fullImgUrl);
			}
		}
	}

	return (
		<>
			<StructuredDataScripts
				articleSchema={cleanArticleSchema}
				faqSchema={blog?.faqSchema}
				howToSchema={blog?.howToSchema}
			/>
			<BlogDetailPage blog={blog} blogs={blogs} />
		</>
	)
}
