import { useLoaderData } from "@remix-run/react";
import AITraining from "../pages/AITraining";
import { API_URL } from "../env";
import {
	KEYNOTE_PROGRAMS,
	MASTERCLASS_PROGRAMS,
} from "../components/ai-training/seriesData";

const PAGE_URL = "https://jeromejoseph.com/ai-training";
const PAGE_TITLE =
	"AI Training Singapore for Leaders & Teams | Dr Jerome Joseph";
const PAGE_DESCRIPTION =
	"Explore AI training Singapore for leaders and teams, with corporate programmes, interactive masterclasses and keynotes led by Dr Jerome Joseph.";
const PAGE_IMAGE = "https://jeromejoseph.com/images/og-image.png";

/** Full Know More programme copy for Google (same text as popups). */
const programmeItemListSchema = {
	"@context": "https://schema.org",
	"@type": "ItemList",
	"@id": `${PAGE_URL}/#programmes`,
	name: "AI Training Singapore programmes",
	itemListElement: [...KEYNOTE_PROGRAMS, ...MASTERCLASS_PROGRAMS].map(
		(item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			item: {
				"@type": "Service",
				name: item.title,
				description: [item.subtitle, item.synopsis]
					.filter(Boolean)
					.join(". "),
				provider: { "@id": "https://jeromejoseph.com/#person" },
				areaServed: { "@type": "Country", name: "Singapore" },
			},
		}),
	),
};

/** WebPage + Person + Service + Breadcrumb (linked via @graph) */
const pageGraphSchema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": `${PAGE_URL}/#webpage`,
			url: PAGE_URL,
			name: PAGE_TITLE,
			description: PAGE_DESCRIPTION,
			image: PAGE_IMAGE,
			about: { "@id": `${PAGE_URL}/#service` },
			mainEntity: { "@id": `${PAGE_URL}/#service` },
			breadcrumb: { "@id": `${PAGE_URL}/#breadcrumb` },
			inLanguage: "en-SG",
			isPartOf: {
				"@type": "WebSite",
				"@id": "https://jeromejoseph.com/#website",
				url: "https://jeromejoseph.com/",
				name: "Dr. Jerome Joseph",
			},
		},
		{
			"@type": "Person",
			"@id": "https://jeromejoseph.com/#person",
			name: "Dr. Jerome Joseph",
			url: "https://jeromejoseph.com/",
			jobTitle: "Brand Strategist, Corporate Trainer and Keynote Speaker",
			image: PAGE_IMAGE,
			address: {
				"@type": "PostalAddress",
				addressCountry: "SG",
			},
			affiliation: {
				"@type": "Organization",
				name: "Global Brand Academy",
				url: "https://theglobalbrandacademy.com/",
			},
			sameAs: ["https://sg.linkedin.com/in/jeromebrandguru"],
		},
		{
			"@type": "Service",
			"@id": `${PAGE_URL}/#service`,
			name: "AI Training Singapore for Leaders and Teams",
			description: PAGE_DESCRIPTION,
			serviceType: "Corporate AI training",
			provider: { "@id": "https://jeromejoseph.com/#person" },
			areaServed: {
				"@type": "Country",
				name: "Singapore",
			},
			audience: {
				"@type": "BusinessAudience",
				audienceType:
					"Leaders, managers, teams and organisations exploring AI for business",
			},
			url: PAGE_URL,
			hasOfferCatalog: {
				"@type": "OfferCatalog",
				name: "AI training formats and topics",
				itemListElement: [
					{ "@type": "OfferCatalog", name: "AI Keynote Series" },
					{ "@type": "OfferCatalog", name: "AI Masterclass Series" },
					{ "@type": "OfferCatalog", name: "AI Mastery" },
					{ "@type": "OfferCatalog", name: "AI and the Future of Work" },
					{ "@type": "OfferCatalog", name: "AI-Driven Marketing" },
					{ "@type": "OfferCatalog", name: "AI-Driven Sales" },
					{ "@type": "OfferCatalog", name: "AI-Driven Branding" },
					{ "@type": "OfferCatalog", name: "AI-Driven Content Marketing" },
					{ "@type": "OfferCatalog", name: "AI-Driven Personal Branding" },
					{ "@type": "OfferCatalog", name: "The Future of Selling" },
				],
			},
		},
		{
			"@type": "BreadcrumbList",
			"@id": `${PAGE_URL}/#breadcrumb`,
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "Home",
					item: "https://jeromejoseph.com/",
				},
				{
					"@type": "ListItem",
					position: 2,
					name: "AI Training Singapore",
					item: PAGE_URL,
				},
			],
		},
	],
};

const faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: [
		{
			"@type": "Question",
			name: "What is AI training for corporates in Singapore?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "AI training for corporates in Singapore helps organisations and teams understand the business impact of artificial intelligence and apply it responsibly across functions.",
			},
		},
		{
			"@type": "Question",
			name: "Who should attend corporate AI training?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "This training is suitable for corporate leaders, managers, teams, and decision-makers across industries.",
			},
		},
		{
			"@type": "Question",
			name: "How is corporate AI training different from technical AI courses?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Corporate AI training focuses on business understanding and practical application, while technical courses focus on tools, coding, or development.",
			},
		},
		{
			"@type": "Question",
			name: "Is this AI training suitable for non-technical corporate teams?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. The training is designed for non-technical professionals and focuses on clarity and real-world business relevance.",
			},
		},
		{
			"@type": "Question",
			name: "What business areas does AI training for companies cover?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "The training covers decision-making, productivity, customer experience, leadership alignment, and organisational readiness.",
			},
		},
		{
			"@type": "Question",
			name: "Why is AI training important for companies in Singapore?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "AI is reshaping how businesses operate in Singapore. Organisations need AI understanding to remain competitive and future-ready.",
			},
		},
		{
			"@type": "Question",
			name: "Does this AI training help with organisational transformation?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. The training supports responsible AI adoption and helps teams align technology with business strategy.",
			},
		},
		{
			"@type": "Question",
			name: "Is this AI training relevant for multinational companies based in Singapore?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. The training is designed for organisations operating in Singapore as well as across regional and global markets.",
			},
		},
	],
};

export const meta = () => {
	return [
		{ title: PAGE_TITLE },
		{ name: "description", content: PAGE_DESCRIPTION },
		{
			name: "keywords",
			content:
				"AI training, AI training Singapore, Corporate AI training Singapore, AI training for leaders, Executive AI training, AI training for corporates, Corporate AI workshop",
		},
		{ property: "og:title", content: PAGE_TITLE },
		{ property: "og:description", content: PAGE_DESCRIPTION },
		{ property: "og:image", content: PAGE_IMAGE },
		{ property: "og:url", content: PAGE_URL },
		{ property: "og:type", content: "website" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: PAGE_TITLE },
		{ name: "twitter:description", content: PAGE_DESCRIPTION },
		{ name: "twitter:image", content: PAGE_IMAGE },
	];
};

export async function loader() {
	let testimonials = [];

	try {
		const response = await fetch(`${API_URL}/courses/get-testis/homepage`, {
			method: "GET",
			headers: { "Content-Type": "application/json" },
		});
		const data = await response.json();
		testimonials = data?.data || [];
	} catch (error) {
		console.log("Error fetching testimonials:", error);
	}

	return Response.json({ testimonials });
}

export default function AITrainingRoute() {
	const { testimonials } = useLoaderData();
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraphSchema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(programmeItemListSchema),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<AITraining testimonials={testimonials} />
		</>
	);
}
