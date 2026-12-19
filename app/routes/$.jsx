import { redirect, useLoaderData, useLocation } from "react-router";
import NotFoundPage from "../pages/NotFoundPage";
import { API_URL } from "../env";
import TemplatePageOne from "../pages/TemplatePageOne";
import StructuredDataScripts from "../components/common/StructuredDataScripts";
import WebLayout from "../layouts/WebLayout";
import { fixRedirectedLinks } from "../utils/internalLinks.server";
import {
	buildBreadcrumbSchema,
	buildCanonicalUrl,
	buildFaqSchema,
	buildLandingServiceSchema,
	buildWebPageSchema,
	jsonLd,
	parseStructuredDataSchema,
	schemaHasType,
} from "../utils/schema";
import fs from "fs/promises";
import path from "path";

async function getLocalHtmlPage(slug) {
	const cleanSlug = slug.replace(/\/$/, "");
	const possiblePaths = [
		path.join(process.cwd(), "public", cleanSlug, "index.html"),
		path.join(process.cwd(), "public", `${cleanSlug}.html`),
		path.join(process.cwd(), "public", cleanSlug),
	];

	for (const filePath of possiblePaths) {
		try {
			const stat = await fs.stat(filePath);
			if (stat.isFile()) {
				let rawHtml = await fs.readFile(filePath, "utf-8");

				// Extract title
				const titleMatch = rawHtml.match(/<title[^>]*>([^<]+)<\/title>/i);
				const title = titleMatch ? titleMatch[1] : undefined;

				// Extract meta description
				const descMatch = rawHtml.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
				const description = descMatch ? descMatch[1] : undefined;

				// Rewrite relative asset paths
				rawHtml = rawHtml.replace(/(src|href)=["'](?!\/|https?:\/\/|#|mailto:|tel:)([^"']+)["']/gi, (match, attr, relPath) => {
					return `${attr}="/${cleanSlug}/${relPath}"`;
				});

				// Extract styles and link tags
				const styles = (rawHtml.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).join("\n");
				const links = (rawHtml.match(/<link[^>]*rel=["']stylesheet["'][^>]*>/gi) || [])
					.filter(link => !link.includes('gba-layout.css') && !link.includes('jerome-layout.css'))
					.join("\n");

				// Extract body
				const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*)<\/body>/i);
				let bodyContent = bodyMatch ? bodyMatch[1] : rawHtml;

				// Clean up any placeholder tags
				bodyContent = bodyContent
					.replace(/<div\s+id=["'](gba|jerome)-header["'][^>]*>\s*<\/div>/gi, "")
					.replace(/<div\s+id=["'](gba|jerome)-footer["'][^>]*>\s*<\/div>/gi, "")
					.replace(/<script[^>]*src=["'][^"']*(gba|jerome)-layout\.js["'][^>]*>\s*<\/script>/gi, "")
					.replace(/<script[^>]*src=["'][^"']*tailwindcss\/browser[^"']*["'][^>]*>\s*<\/script>/gi, "");

				return {
					title,
					description,
					content: `${links}\n${styles}\n${bodyContent}`,
				};
			}
		} catch {
			// Continue searching
		}
	}
	return null;
}

// Runs at build time only, once per pre-rendered slug (CMS landing pages and local HTML
// pages). Redirects and slash normalising are handled by .htaccess on the static host.
export async function loader({ request }) {
	const url = new URL(request.url);
	const slug = url.pathname.replace(/^\/+/, '').replace(/\/$/, '');

	// 1. CMS dynamic page
	if (slug) {
		// A network or server failure must stop the build, never ship a "not found" page.
		const apiResponse = await fetch(`${API_URL}/blogs/page/${slug}`);
		if (!apiResponse.ok && apiResponse.status !== 404) {
			throw new Error(`[build] /blogs/page/${slug} returned HTTP ${apiResponse.status}`);
		}

		if (apiResponse.ok) {
			const data = await apiResponse.json();
			const blogData = await fixRedirectedLinks(data?.data);

			const response2 = await fetch(`${API_URL}/courses/get-testis/homepage`, {
				method: "GET",
				headers: {
					"Content-Type": "application/json",
				},
			});
			const data2 = await response2.json();
			const testimonials = data2?.data || [];
			const faqs = [];

			return { type: 'blog', blogData, testimonials, faqs };
		}
	}

	// 2. Local static HTML page in the public folder
	if (slug) {
		const localHtml = await getLocalHtmlPage(slug);
		if (localHtml) {
			return { type: 'local-html', htmlData: localHtml, slug };
		}
	}

	throw new Error(`[build] No CMS page or local HTML page found for "/${slug}"`);
}

// In the browser: pre-rendered pages load their saved data file. Any other URL has no
// data file, which means the page does not exist.
export async function clientLoader({ request, serverLoader }) {
	// Page addresses are lowercase; /About-Us style links are sent to the real page.
	const { pathname, search } = new URL(request.url);
	if (pathname !== pathname.toLowerCase()) {
		return redirect(pathname.toLowerCase() + search);
	}

	try {
		return await serverLoader();
	} catch {
		return { type: 'not-found' };
	}
}

function TemplatePageSchema({ blogData, pathname }) {
	const backendSchemas = [blogData?.articleSchema, blogData?.faqSchema, blogData?.howToSchema].map(parseStructuredDataSchema);
	const hasBackendFaq = backendSchemas.some((schema) => schemaHasType(schema, "FAQPage"));
	const hasBackendService = backendSchemas.some((schema) => schemaHasType(schema, "Service"));
	const url = buildCanonicalUrl(pathname);
	const title = blogData?.title || blogData?.metatitle;

	const schemas = [
		hasBackendFaq ? null : buildFaqSchema(blogData?.faqs),
		title ? buildBreadcrumbSchema({ title, url }) : null,
		title ? buildWebPageSchema({ title, description: blogData?.metadescription, url }) : null,
		hasBackendService
			? null
			: buildLandingServiceSchema({
					slug: pathname,
					name: blogData?.heroTitle || title,
					description: blogData?.metadescription,
					url,
			  }),
	].filter(Boolean);

	return schemas.map((schema) => (
		<script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
	));
}

export default function NotFound() {
	const data = useLoaderData();
	const location = useLocation();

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
				<TemplatePageSchema blogData={data.blogData} pathname={location.pathname} />
				<TemplatePageOne pageData={data.blogData} testimonials={data.testimonials} faqs={data.faqs} />
			</>
		);
	}

	if (data.type === 'local-html' && data.htmlData) {
		return (
			<WebLayout bot={true}>
				<div 
					className="w-full min-h-screen pt-20"
					dangerouslySetInnerHTML={{ __html: data.htmlData.content }} 
				/>
			</WebLayout>
		);
	}

	return <NotFoundPage />;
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

	if (data?.type === 'local-html' && data?.htmlData) {
		const title = data.htmlData.title || `${data.slug?.replace(/-/g, " ")} | Dr. Jerome Joseph`;
		const description = data.htmlData.description || "Dr. Jerome Joseph - Global Keynote Speaker, Corporate Trainer & Bestselling Author";
		const canonical = `https://jeromejoseph.com/${data.slug || ""}`;
		return [
			{ title },
			{ name: "description", content: description },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: canonical },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
		];
	}

	return [
		{ title: "404 - Page Not Found" },
		{ name: "description", content: "The page you were looking for was not found." },
	];
}