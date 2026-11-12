import { useLoaderData } from "@remix-run/react";
import CorporateTrainingSingapore from "../pages/CorporateTrainingSingapore";
import { API_URL } from "../env";

const PAGE_URL = "https://jeromejoseph.com/corporate-training-singapore";
const PAGE_TITLE =
	"Corporate Training Singapore | Brand, Sales & AI | Dr. Jerome Joseph";
const PAGE_DESCRIPTION =
	"Plan corporate training in Singapore for leaders, sales teams and staff. Explore sales, leadership, AI, culture and brand programmes by Dr Jerome Joseph.";
const PAGE_IMAGE = "https://jeromejoseph.com/images/og-image.png";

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
			name: "Corporate Training in Singapore",
			description: PAGE_DESCRIPTION,
			serviceType: "Corporate training",
			provider: { "@id": "https://jeromejoseph.com/#person" },
			areaServed: {
				"@type": "Country",
				name: "Singapore",
			},
			audience: {
				"@type": "BusinessAudience",
				audienceType:
					"Organisations, HR and L&D leaders, leadership and sales teams",
			},
			url: PAGE_URL,
			hasOfferCatalog: {
				"@type": "OfferCatalog",
				name: "Corporate training programme areas",
				itemListElement: [
					{ "@type": "OfferCatalog", name: "Sales" },
					{ "@type": "OfferCatalog", name: "Leadership" },
					{ "@type": "OfferCatalog", name: "AI and the Future of Work" },
					{ "@type": "OfferCatalog", name: "Brand and Strategy" },
					{ "@type": "OfferCatalog", name: "Culture and Internal Branding" },
					{ "@type": "OfferCatalog", name: "Customer Experience" },
					{
						"@type": "OfferCatalog",
						name: "Personal Brand, Presence and Communication",
					},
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
					name: "Corporate Training Singapore",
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
			name: "Who is this corporate training for?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Programmes are designed for leadership teams, sales and client-facing teams, marketing professionals and organisations working on brand, culture or customer experience. HR and L&D teams can discuss a programme for a particular department or several teams.",
			},
		},
		{
			"@type": "Question",
			name: "Can training be run in-house or online?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. Programmes can be delivered for your organisation in person or online. The activities and timing are adapted to the delivery format and agreed learning goals.",
			},
		},
		{
			"@type": "Question",
			name: "What is the difference between a keynote and a workshop?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "A keynote introduces ideas and sets direction. A workshop gives participants time to practise skills, discuss real situations and receive feedback. The right choice depends on your goal, rather than audience size alone.",
			},
		},
		{
			"@type": "Question",
			name: "How long does a programme take?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Keynotes typically run for 45–90 minutes. Workshops can run for half a day, one day or two days. A longer programme can combine sessions, coaching and application over time.",
			},
		},
		{
			"@type": "Question",
			name: "How many people can attend?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "The recommended group size depends on the topic and the amount of practice and feedback required. Share your expected attendance so the team can recommend a suitable format and facilitation plan.",
			},
		},
		{
			"@type": "Question",
			name: "How much does corporate training cost?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Fees depend on the programme, duration, level of customisation, delivery format and any coaching or licensing included. Share your requirements for a proposal setting out the fee and scope.",
			},
		},
		{
			"@type": "Question",
			name: "How can we assess whether the training has worked?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Start with clear learning goals. Practical exercises, participant feedback and agreed actions can help assess learning. For longer programmes, discuss follow-up reviews and relevant workplace measures when agreeing the scope.",
			},
		},
		{
			"@type": "Question",
			name: "Are any programmes WSQ-accredited?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Selected programmes are offered separately through Global Brand Academy. Examples include Brand Mastery and the AI-Driven Digital Marketing Masterclass. Accreditation, course availability and funding eligibility depend on the specific course and current requirements. View Brand Mastery and AI-Driven Digital Marketing on theglobalbrandacademy.com for funding information.",
			},
		},
		{
			"@type": "Question",
			name: "Do you work with teams outside Singapore?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. Dr. Jerome is based in Singapore and has delivered programmes in 41 countries. Regional programmes can be adapted for different markets and delivered in person or online.",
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
				"corporate training singapore, corporate training companies in singapore, corporate training courses singapore, corporate training providers in singapore, corporate leadership training singapore, singapore corporate training agency",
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

export default function CorporateTrainingSingaporeRoute() {
	const { testimonials } = useLoaderData();
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraphSchema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<CorporateTrainingSingapore testimonials={testimonials} />
		</>
	);
}
