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
		: "https://jeromejoseph.com/images/og-image.png";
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

	// Clean up legacy WordPress paths or build fallback in articleSchema dynamically
	let cleanArticleSchema = blog?.articleSchema;
	if (cleanArticleSchema && typeof cleanArticleSchema === "string" && cleanArticleSchema.trim()) {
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
				parsed.author = {
					"@type": "Person",
					"name": "Dr. Jerome Joseph"
				};
				cleanArticleSchema = JSON.stringify(parsed);
			}
		} catch (e) {
			if (blog.imageUrl) {
				const fullImgUrl = blog.imageUrl.startsWith("http") ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`;
				cleanArticleSchema = cleanArticleSchema.replace(/https:\/\/jeromejoseph\.com\/wp-content\/uploads\/[^\"]+/g, fullImgUrl);
			}
		}
	} else {
		const fallbackSchema = {
			"@context": "https://schema.org",
			"@type": "Article",
			"headline": blog?.title,
			"image": blog?.imageUrl ? (blog.imageUrl.startsWith("http") ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`) : undefined,
			"datePublished": blog?.createdAt,
			"dateModified": blog?.updatedAt || blog?.createdAt,
			"author": {
				"@type": "Person",
				"name": "Dr. Jerome Joseph"
			},
			"publisher": {
				"@type": "Organization",
				"name": "Dr. Jerome Joseph",
				"logo": {
					"@type": "ImageObject",
					"url": "https://jeromejoseph.com/images/og-image.png"
				}
			}
		};
		cleanArticleSchema = JSON.stringify(fallbackSchema);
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
