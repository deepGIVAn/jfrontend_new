import { useLoaderData } from "@remix-run/react";
import NotFoundPage from "../pages/NotFoundPage";
import { API_URL } from "../env";
import TemplatePageOne from "../pages/TemplatePageOne";
import StructuredDataScripts from "../components/common/StructuredDataScripts";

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
	const redirects = {
		'/index.php': '/',
		'/about-jerome': '/about',
		'/coaching': '/personal-brand-coaching',
		'/motivational-speaker-malaysia': '/best-keynote-speaker-in-malaysia',
		'/keynote-speakers-in-indonesia': '/ai-keynote-speaker-indonesia',
		'/workshops': '/strategic-advisory',
		'/how-ai-is-shaping-leadership-development-in-corporate-training': '/ai-training-for-corporates-singapore',
		'/how-to-choose-the-best-keynote-speaker-that-fits-your-needs':'/how-to-choose-the-right-keynote-speaker',
		'/how-ai-is-changing-the-world-of-branding': '/blog/how-ai-is-changing-the-world-of-branding',
		'/blog/personal-branding-coaching-for-entrepreneurs': '/blog/what-is-included-in-personal-branding-coaching',
		'/personal-branding-marketing-strategies-for-personal-development': '/blog/personal-branding-marketing-strategy',
		'/motivational-speaker-singapore': '/sales-motivation-speaker-for-corporates',
		'/the-future-of-keynote-speaking-in-asia-trends-and-insights': '/blog/the-future-of-keynote-speaking-in-asia-trends-and-insights',
		'/keynote-speaker-guest-speaker-difference': '/blog/keynote-speaker-guest-speaker-difference',
		'/personal-branding-quotes-captions': '/blog/personal-branding-quotes-captions',
	};

	if (redirects[cleanPath] !== undefined) {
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
		return [
			{ title: data.blogData.metatitle || "Dr. Jerome Joseph - Global Keynote Speaker in Singapore" },
			{ name: "description", content: data.blogData.metadescription || "Dr. Jerome Joseph is a known corporate trainer and a professional global keynote speaker in Singapore, who has helped Brands to deliver outstanding performance." },
			{ name: "keywords", content: data.blogData.metakeywords || "Dr. Jerome Joseph, Keynote Speaker Singapore, Corporate Trainer, Professional Speaker, Motivational Speaker, Business Consultant" },
		];
	}

	return [
		{ title: "404 - Page Not Found" },
		{ name: "description", content: "The page you were looking for was not found." },
	];
}