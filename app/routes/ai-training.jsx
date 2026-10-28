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
			name: "What is the difference between the AI Keynote Series and AI Masterclass Series?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "A keynote is a focused talk for an event audience. A masterclass gives a team more time for interactive learning around a selected topic. The format and programme scope are agreed before the programme is finalised.",
			},
		},
		{
			"@type": "Question",
			name: "What does the AI training cover?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "The topic depends on the selected programme. AI training Singapore covers AI Mastery, AI and the Future of Work, AI-Driven Marketing, AI-Driven Sales, AI-Driven Branding, AI-Driven Content Marketing, AI-Driven Personal Branding and The Future of Selling™.",
			},
		},
		{
			"@type": "Question",
			name: "Who should attend?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "The programmes are for business leaders, managers, teams and organisations that want to connect AI with their work and business priorities.",
			},
		},
		{
			"@type": "Question",
			name: "Is this a technical AI course?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "No. This is business-focused corporate AI training for leaders and teams. It is not a coding, engineering or technical certification course.",
			},
		},
		{
			"@type": "Question",
			name: "Will participants use AI tools or complete hands-on exercises?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "That depends on the selected programme. Tools, activities and participant outputs are confirmed in the agreed scope. Not every keynote or masterclass includes the same practical exercises.",
			},
		},
		{
			"@type": "Question",
			name: "Do participants need prior AI experience?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Prerequisites depend on the selected programme. The expected level is confirmed when the programme is scoped.",
			},
		},
		{
			"@type": "Question",
			name: "How long is the training?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Duration depends on the programme and scope. The proposed length is confirmed with the organisation; there is no single duration for every AI programme.",
			},
		},
		{
			"@type": "Question",
			name: "Can the programme be tailored?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. The learning focus can be shaped around your objectives, participant roles and business context. The final scope is agreed before delivery.",
			},
		},
		{
			"@type": "Question",
			name: "Is this WSQ or SkillsFuture-funded?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Jerome Joseph’s corporate AI programmes on this page are separate from Global Brand Academy’s scheduled WSQ courses. For official course titles, references and current dates or funding eligibility, see the GBA course pages: AI-Driven Digital Marketing: Mastering the Future — TGS-2024041327 (16.25 hours, 2 days) https://theglobalbrandacademy.com/ai-digital-marketing-course-singapore and AI-Infused Content Marketing – From Concept to Execution — TGS-2024051330 (16 hours, 2 days) https://theglobalbrandacademy.com/ai-content-marketing-course-singapore",
			},
		},
		{
			"@type": "Question",
			name: "Is the training available in Singapore?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. AI training Singapore is available for organisations. Delivery location, format and availability are confirmed for each engagement.",
			},
		},
		{
			"@type": "Question",
			name: "How do we choose a programme?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Start with the business priority and the people who need to learn. Share these with the team to discuss a suitable programme and format.",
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
