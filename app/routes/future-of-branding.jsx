import BrandingTrends from "../pages/BrandingTrends";
import { PHONE_PHOTO } from "../components/branding-trends/HeroSection";
import { ALL_IMAGES, FAQS, IMAGE_DIR, TRENDS } from "../components/branding-trends/trendsData";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "../utils/schema";

const PAGE_URL = "https://jeromejoseph.com/future-of-branding";
const PAGE_TITLE = "5 Branding Trends for 2027 and Beyond | Dr. Jerome Joseph";
const PAGE_DESCRIPTION =
	"AI, trust, personal brands and community are changing how brands win. Discover 5 branding trends from Dr. Jerome Joseph and get the free report.";
const PAGE_IMAGE = `https://jeromejoseph.com${IMAGE_DIR}/5-branding-trends-2027-dr-jerome-joseph.jpg`;
const PAGE_IMAGE_ALT = "5 Branding Trends for 2027 and Beyond, a free report by Dr. Jerome Joseph, global branding expert";

const SCHEMAS = [
	{
		...buildWebPageSchema({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, url: PAGE_URL }),
		isPartOf: { "@id": "https://jeromejoseph.com/#website" },
		author: { "@id": "https://jeromejoseph.com/#person" },
		primaryImageOfPage: { "@type": "ImageObject", url: PAGE_IMAGE, width: 1200, height: 630, caption: PAGE_IMAGE_ALT },
		image: ALL_IMAGES.map((image) => ({ "@type": "ImageObject", contentUrl: image.url, url: image.url, caption: image.caption })),
		mainEntity: {
			"@type": "ItemList",
			name: "5 Branding Trends That Will Shape the Future of Business, Leadership and Personal Brands",
			numberOfItems: TRENDS.length,
			itemListElement: TRENDS.map((trend, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: `${trend.title}: ${trend.subtitle}`,
				url: `${PAGE_URL}#${trend.id}`,
				description: trend.opportunity,
				image: `https://jeromejoseph.com${IMAGE_DIR}/${trend.photo.name}.webp`,
			})),
		},
	},
	buildBreadcrumbSchema({ title: "The Future of Branding", url: PAGE_URL }),
	buildFaqSchema(FAQS),
];

// The template hero's photo: desktop and phone versions, as on the other landing pages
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
	{ property: "og:image:alt", content: PAGE_IMAGE_ALT },
	{ property: "og:url", content: PAGE_URL },
	{ property: "og:type", content: "website" },
	{ name: "twitter:card", content: "summary_large_image" },
	{ name: "twitter:title", content: PAGE_TITLE },
	{ name: "twitter:description", content: PAGE_DESCRIPTION },
	{ name: "twitter:image", content: PAGE_IMAGE },
];

export default function BrandingTrendsRoute() {
	return (
		<>
			{SCHEMAS.map((schema) => (
				<script
					key={schema["@type"]}
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			))}
			<BrandingTrends />
		</>
	);
}
