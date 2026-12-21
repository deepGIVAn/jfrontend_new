import { useLoaderData } from "@remix-run/react";
import KeynoteSpeakerMalaysia from "../pages/KeynoteSpeakerMalaysia";
import { API_URL } from "../env";
import { FAQS, KEYNOTES, MASTERCLASSES } from "../components/keynote-speaker-malaysia/malaysiaData";
import { PHONE_PHOTO } from "../components/keynote-speaker-malaysia/HeroSection";
import { EVENT_IMAGES } from "../components/keynote-speaker-malaysia/pageImages";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema, buildWebPageSchema } from "../utils/schema";

const PAGE_URL = "https://jeromejoseph.com/best-keynote-speaker-in-malaysia";
const PAGE_TITLE = "Best Keynote Speaker in Malaysia | Dr. Jerome Joseph";
const PAGE_DESCRIPTION =
	"Planning an event in Malaysia? See Dr. Jerome Joseph's recent work in Penang and Kuala Lumpur, with keynotes on AI, branding, sales and leadership.";
const PAGE_IMAGE =
	"https://jeromejoseph.com/images/keynote-speaker-malaysia/og-keynote-speaker-malaysia.jpg";
const IMAGE_ALT = "Dr. Jerome Joseph speaking on stage at PDX 2026 in Penang, Malaysia";

const SCHEMAS = [
	{
		...buildWebPageSchema({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, url: PAGE_URL }),
		mainEntity: { "@id": `${PAGE_URL}#service` },
		primaryImageOfPage: { "@type": "ImageObject", url: PAGE_IMAGE, width: 1200, height: 630, caption: IMAGE_ALT },
		image: EVENT_IMAGES.map((image) => ({
			"@type": "ImageObject",
			contentUrl: image.url,
			caption: image.caption,
			contentLocation: { "@type": "Country", name: image.country },
		})),
	},
	{
		...buildServiceSchema({
			name: "Keynote Speaker in Malaysia for AI, Branding, Sales and Leadership",
			description: PAGE_DESCRIPTION,
			url: PAGE_URL,
			serviceType: "Keynote Speaking",
			areaServed: [
				{ "@type": "Country", name: "Malaysia" },
				{ "@type": "City", name: "Kuala Lumpur" },
				{ "@type": "State", name: "Penang" },
			],
		}),
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: "Keynotes and masterclasses",
			itemListElement: [...KEYNOTES, ...MASTERCLASSES].map((item) => ({
				"@type": "Offer",
				itemOffered: { "@type": "Service", name: item.title, description: item.summary },
			})),
		},
	},
	buildBreadcrumbSchema({ title: "Keynote Speaker in Malaysia", url: PAGE_URL }),
	buildFaqSchema(FAQS),
];

export const links = () => [
	{ rel: "preload", as: "image", type: "image/avif", href: "/images/1a_obl8fe.avif", media: "(min-width: 768px)", fetchPriority: "high" },
	{ rel: "preload", as: "image", type: "image/avif", imageSrcSet: PHONE_PHOTO, imageSizes: "100vw", media: "(max-width: 767px)", fetchPriority: "high" },
];

export const meta = () => [
	{ title: PAGE_TITLE },
	{ name: "description", content: PAGE_DESCRIPTION },
	{ property: "og:title", content: PAGE_TITLE },
	{ property: "og:description", content: PAGE_DESCRIPTION },
	{ property: "og:image", content: PAGE_IMAGE },
	{ property: "og:image:width", content: "1200" },
	{ property: "og:image:height", content: "630" },
	{ property: "og:image:alt", content: IMAGE_ALT },
	{ property: "og:url", content: PAGE_URL },
	{ property: "og:type", content: "website" },
	{ name: "twitter:card", content: "summary_large_image" },
	{ name: "twitter:title", content: PAGE_TITLE },
	{ name: "twitter:description", content: PAGE_DESCRIPTION },
	{ name: "twitter:image", content: PAGE_IMAGE },
];

// Reviews are kept in memory so visitors do not wait for the backend on every page view.
// If it is slow or down, the page still shows the featured reviews from malaysiaData.js.
const CACHE_MS = 10 * 60 * 1000;
let cache = { at: 0, testimonials: [] };

export async function loader() {
	if (Date.now() - cache.at > CACHE_MS) {
		try {
			const response = await fetch(`${API_URL}/courses/get-testis/homepage`, {
				signal: AbortSignal.timeout(1500),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			const data = await response.json();
			cache = { at: Date.now(), testimonials: data?.data || [] };
		} catch (error) {
			console.error("Malaysia page: could not load testimonials:", error.message);
			// Try again in a minute, not on every request
			cache = { ...cache, at: Date.now() - CACHE_MS + 60 * 1000 };
		}
	}
	return Response.json({ testimonials: cache.testimonials });
}

export default function BestKeynoteSpeakerInMalaysia() {
	const { testimonials } = useLoaderData();
	return (
		<>
			{SCHEMAS.map((schema) => (
				<script
					key={schema["@type"]}
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			))}
			<KeynoteSpeakerMalaysia testimonials={testimonials} />
		</>
	);
}
