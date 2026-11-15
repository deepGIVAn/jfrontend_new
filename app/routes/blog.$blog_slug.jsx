import { API_URL } from "../env";
import BlogDetailPage from "../pages/BlogDetailPage";
import { useLoaderData, isRouteErrorResponse, useRouteError } from "@remix-run/react";
import NotFoundPage from "../pages/NotFoundPage";
import StructuredDataScripts from "../components/common/StructuredDataScripts";
import { loadRedirects } from "../utils/redirects";
import { toBlogListItems } from "../utils/blogListing";
import { fixRedirectedLinks } from "../utils/internalLinks.server";

const FALLBACK_DESCRIPTION =
	"Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore's top keynote speaker.";

export const meta = ({ data }) => {
	const blog = data?.blog;
	const title = blog?.metatitle || blog?.title || "Blogs | Insights from Dr. Jerome Joseph on Branding & Success";
	const description = blog?.metadescription || blog?.description || FALLBACK_DESCRIPTION;
	const ogImage = blog?.imageUrl 
		? (blog.imageUrl.startsWith('http') ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`) 
		: "https://jeromejoseph.com/images/og-image.png";
	const canonical = `https://jeromejoseph.com/blog/${blog?.slug || ""}`;

	return [
		{ title },
		{ name: "description", content: description },
		{ tagName: "link", rel: "canonical", href: canonical },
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

export async function loader({ request, params }) {
	const { blog_slug } = params;
	const url = new URL(request.url);
	const pathname = url.pathname.replace(/\/+/g, "/");
	const cleanPath = pathname.toLowerCase().replace(/\/$/, "");

	const redirects = await loadRedirects();
	if (redirects[cleanPath] !== undefined && redirects[cleanPath] !== pathname) {
		return new Response(null, {
			status: 301,
			headers: {
				Location: redirects[cleanPath] + url.search,
			},
		});
	}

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
		blog = await fixRedirectedLinks(data?.data || null);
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
		blogs = toBlogListItems(data?.data || []);
	} catch (error) {
		console.log("Error fetching blogs:", error);
	}

	return { blog, blogs };
}

export default function BlogDetail() {
	const { blog, blogs } = useLoaderData();

	const fullImageUrl = blog?.imageUrl
		? (blog.imageUrl.startsWith("http") ? blog.imageUrl : `https://jeromejoseph.com${blog.imageUrl}`)
		: undefined;
	const canonicalUrl = `https://jeromejoseph.com/blog/${blog?.slug || ""}`;

	const author = {
		"@type": "Person",
		"@id": "https://jeromejoseph.com/#person",
		"name": "Dr Jerome Joseph",
		"url": "https://jeromejoseph.com/about"
	};
	const publisher = {
		"@type": "Organization",
		"@id": "https://jeromejoseph.com/#organisation",
		"name": "Dr Jerome Joseph",
		"logo": {
			"@type": "ImageObject",
			"url": "https://jeromejoseph.com/images/logo.avif"
		}
	};

	let cleanArticleSchema = blog?.articleSchema;
	if (cleanArticleSchema && typeof cleanArticleSchema === "string" && cleanArticleSchema.trim()) {
		try {
			const parsed = JSON.parse(cleanArticleSchema.trim());
			if (parsed && typeof parsed === "object") {
				parsed["@context"] = parsed["@context"] || "https://schema.org";
				parsed["@type"] = parsed["@type"] || "Article";
				parsed.headline = blog?.title || parsed.headline;
				parsed.description = blog?.description || parsed.description;
				if (fullImageUrl) parsed.image = fullImageUrl;
				if (blog.createdAt) parsed.datePublished = blog.createdAt;
				parsed.dateModified = blog.updatedAt || blog.createdAt || parsed.dateModified;
				parsed.author = author;
				parsed.publisher = publisher;
				parsed.mainEntityOfPage = canonicalUrl;
				cleanArticleSchema = JSON.stringify(parsed);
			}
		} catch (e) {
			cleanArticleSchema = null;
		}
	}

	if (!cleanArticleSchema || (typeof cleanArticleSchema === "string" && !cleanArticleSchema.trim())) {
		const fallbackSchema = {
			"@context": "https://schema.org",
			"@type": "Article",
			"headline": blog?.title,
			"description": blog?.description,
			"image": fullImageUrl,
			"datePublished": blog?.createdAt,
			"dateModified": blog?.updatedAt || blog?.createdAt,
			"author": author,
			"publisher": publisher,
			"mainEntityOfPage": canonicalUrl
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

export function ErrorBoundary() {
	const error = useRouteError();

	if (isRouteErrorResponse(error) && error.status === 404) {
		return <NotFoundPage />;
	}

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-dark-100 text-white p-4">
			<h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
			<p className="text-white/60 mb-6">{error?.message || "An unexpected error occurred."}</p>
			<a href="/" className="px-6 py-3 bg-[#71A3EE] text-white rounded-lg hover:bg-opacity-90 transition-all">
				Go to homepage
			</a>
		</div>
	);
}
