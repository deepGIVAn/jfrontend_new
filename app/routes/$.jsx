import { useLoaderData } from "@remix-run/react";
import NotFoundPage from "../pages/NotFoundPage";
import { API_URL } from "../env";
import TemplatePageOne from "../pages/TemplatePageOne";
import StructuredDataScripts from "../components/common/StructuredDataScripts";
import { loadRedirects } from "../utils/redirects";

export async function loader({ request }) {
	const url = new URL(request.url);
	const pathname = url.pathname;

	// Normalize pathname: replace multiple slashes with a single slash
	const normalizedPathname = pathname.replace(/\/+/g, '/');
	if (normalizedPathname !== pathname) {
		return new Response(null, {
			status: 301,
			headers: {
				Location: normalizedPathname + url.search,
			},
		});
	}

	const cleanPath = normalizedPathname.toLowerCase().replace(/\/$/, '');
	const redirects = await loadRedirects();

	if (redirects[cleanPath] !== undefined && redirects[cleanPath] !== normalizedPathname) {
		return new Response(null, {
			status: 301,
			headers: {
				Location: redirects[cleanPath] + url.search,
			},
		});
	}
	
	// Extract potential slug from pathname (e.g., /some-blog-post -> some-blog-post)
	const slug = pathname.replace(/^\/+/, '');
	
	// Check if this could be a blog page
	if (slug) {
		try {
			const apiResponse = await fetch(`${API_URL}/blogs/page/${slug}`);
			
			if (apiResponse.ok) {
				const data = await apiResponse.json();
				const blogData = data?.data;
				
				const response2 = await fetch(`${API_URL}/courses/get-testis/homepage`, {
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
				});
				const data2 = await response2.json();
				const testimonials = data2?.data || [];
				
				// const response = await fetch(`${API_URL}/courses/get-faqs/contact`, {
				// 	method: "GET",
				// 	headers: {
				// 		"Content-Type": "application/json",
				// 	},
				// });
				// const data1 = await response.json();
				// const faqs = data1?.data || [];
				const faqs = [];
				
				// If blog exists, return the blog data with proper meta
				return Response.json(
					{ 
						url: request.url,
						type: 'blog',
						blogData,
						testimonials,
						faqs
					},
					{ status: 200 }
				);
			}
		} catch (error) {
			console.error('Error checking blog availability:', error);
		}
	}

	// If not a blog or blog doesn't exist, return 404
	return Response.json(
		{ url: request.url, type: 'not-found' },
		{ status: 404, statusText: "Not Found" }
	);
}

export default function NotFound() {
	const data = useLoaderData();

	if (!data) {
		return <NotFoundPage />;
	}

	if (data.type === 'blog') {
		return (
			<>
				<StructuredDataScripts
					articleSchema={data.blogData?.articleSchema}
					faqSchema={data.blogData?.faqSchema}
					howToSchema={data.blogData?.howToSchema}
				/>
				<TemplatePageOne pageData={data.blogData} testimonials={data.testimonials} faqs={data.faqs} />
			</>
		);
	}

	return <NotFoundPage url={data.url} />;
}

export function meta({ data }) {
	if (data?.type === 'blog' && data?.blogData) {
		const title = data.blogData.metatitle || "Dr. Jerome Joseph - Global Keynote Speaker in Singapore";
		const description = data.blogData.metadescription || "Dr. Jerome Joseph is a known corporate trainer and a professional global keynote speaker in Singapore, who has helped Brands to deliver outstanding performance.";
		const ogImage = "https://jeromejoseph.com/images/og-image.png";
		const canonical = `https://jeromejoseph.com/${data.blogData.slug || ""}`;
		return [
			{ title },
			{ name: "description", content: description },
			{ name: "keywords", content: data.blogData.metakeywords || "Dr. Jerome Joseph, Keynote Speaker Singapore, Corporate Trainer, Professional Speaker, Motivational Speaker, Business Consultant" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:image", content: ogImage },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ property: "og:url", content: canonical },
			{ property: "og:type", content: "website" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			{ name: "twitter:image", content: ogImage },
		];
	}

	return [
		{ title: "404 - Page Not Found" },
		{ name: "description", content: "The page you were looking for was not found." },
	];
}