import { useLoaderData } from "@remix-run/react";
import KeynoteSpeakerDubai from "../pages/KeynoteSpeakerDubai";
import { API_URL } from "../env";
import {
	KEYNOTE_PROGRAMS,
	MASTERCLASS_PROGRAMS,
} from "../components/keynote-speaker-dubai/seriesData";

const PAGE_URL = "https://jeromejoseph.com/keynote-speaker-dubai";
const PAGE_TITLE =
	"Keynote Speaker Dubai and UAE | AI, Branding, Leadership";
const PAGE_DESCRIPTION =
	"Book Dr. Jerome Joseph, keynote speaker Dubai, for corporate events. Keynotes and masterclasses on AI, branding, leadership and sales for your team.";
const PAGE_IMAGE = "https://jeromejoseph.com/images/og-image.png";

/** Full Know More programme copy for Google (same text as popups). */
const programmeItemListSchema = {
	"@context": "https://schema.org",
	"@type": "ItemList",
	"@id": `${PAGE_URL}/#programmes`,
	name: "Keynote Speaker Dubai programmes",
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
				areaServed: { "@type": "Country", name: "United Arab Emirates" },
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
			inLanguage: "en-AE",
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
			name: "Keynote Speaker Dubai for Branding, Leadership and AI",
			description: PAGE_DESCRIPTION,
			serviceType: "Corporate keynote speaking",
			provider: { "@id": "https://jeromejoseph.com/#person" },
			areaServed: {
				"@type": "Country",
				name: "United Arab Emirates",
			},
			audience: {
				"@type": "BusinessAudience",
				audienceType:
					"Event organisers, CEOs, sales leaders, marketing teams and HR heads booking a Dubai keynote",
			},
			url: PAGE_URL,
			hasOfferCatalog: {
				"@type": "OfferCatalog",
				name: "Keynote and masterclass formats",
				itemListElement: [
					{ "@type": "OfferCatalog", name: "Keynote Series" },
					{ "@type": "OfferCatalog", name: "Masterclass Series" },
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
					name: "Keynote Speaker Dubai",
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
			name: "Has Dr. Jerome spoken at keynote events in Dubai?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. Dr. Jerome has travelled to Dubai to speak at keynote events. He is based in Singapore and travels for conferences, leadership events and company events.",
			},
		},
		{
			"@type": "Question",
			name: "What do the keynotes cover?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Four themes: brand, sales, leadership and AI. The eight keynotes are listed above, each with its own synopsis. You can also browse all of his keynotes.",
			},
		},
		{
			"@type": "Question",
			name: "Who is this keynote right for?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Event organisers, CEOs and senior leaders, sales teams, marketing and brand teams, and HR and learning heads.",
			},
		},
		{
			"@type": "Question",
			name: "Should we choose a keynote or a masterclass?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "A keynote is a focused talk for your whole event audience. A masterclass gives a team more time and interactive learning on one topic. Many events use both.",
			},
		},
		{
			"@type": "Question",
			name: "Can the talk be tailored to our company or industry?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. It is customised to your audience, industry and goals. Most bookings include a pre-event strategy call.",
			},
		},
		{
			"@type": "Question",
			name: "How do we choose the right keynote?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Tell us your audience, theme and goal. We will suggest the talk that fits. If your event is about AI, see his AI keynote speaker Dubai page. For teams that want to build AI skills, you can also read about his AI training for corporates Dubai.",
			},
		},
		{
			"@type": "Question",
			name: "How do we book, and what does it cost?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Send your date, venue and audience size. Fees depend on the format, session length, audience and travel, so we advise once we know your event.",
			},
		},
		{
			"@type": "Question",
			name: "How far ahead should we book?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Two to three months ahead is recommended. If your date is closer, send your enquiry and we will check.",
			},
		},
		{
			"@type": "Question",
			name: "How long is a session?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "It depends on the programme and is agreed with you before the event.",
			},
		},
		{
			"@type": "Question",
			name: "Can he speak in other Gulf countries?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Yes. Read about his work as a keynote speaker Qatar and as an AI keynote speaker Saudi Arabia.",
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
				"keynote speaker Dubai, branding keynote speaker Dubai, leadership keynote speaker Dubai, sales keynote speaker Dubai, corporate keynote speaker Dubai, Dr. Jerome Joseph",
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

export default function KeynoteSpeakerDubaiRoute() {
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
			<KeynoteSpeakerDubai testimonials={testimonials} />
		</>
	);
}
