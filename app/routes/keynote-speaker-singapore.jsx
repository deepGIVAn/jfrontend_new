import { useLoaderData } from "@remix-run/react";
import { API_URL } from "../env";
import KeynoteSpeakerSingaporePage from "../pages/KeynoteSpeakerSingaporePage";
import {
	KEYNOTE_SPEAKER_SINGAPORE_DESCRIPTION,
	KEYNOTE_SPEAKER_SINGAPORE_FAQS,
	KEYNOTE_SPEAKER_SINGAPORE_PATH,
	KEYNOTE_SPEAKER_SINGAPORE_TITLE,
} from "../data/keynoteSpeakerSingapore";
import { generateKeynoteServiceSchema, generateSingaporeKeynoteFaqSchema } from "../utils/schema";

const canonical = `https://jeromejoseph.com${KEYNOTE_SPEAKER_SINGAPORE_PATH}`;

export const meta = () => {
	const title = KEYNOTE_SPEAKER_SINGAPORE_TITLE;
	const description = KEYNOTE_SPEAKER_SINGAPORE_DESCRIPTION;
	return [
		{ title },
		{ name: "description", content: description },
		{ tagName: "link", rel: "canonical", href: canonical },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
		{ property: "og:url", content: canonical },
		{ property: "og:type", content: "website" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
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
		console.error("Error loading testimonials for keynote speaker Singapore page:", error);
	}
	return { testimonials };
}

export default function KeynoteSpeakerSingapore() {
	const { testimonials } = useLoaderData();
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(generateKeynoteServiceSchema()) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateSingaporeKeynoteFaqSchema(KEYNOTE_SPEAKER_SINGAPORE_FAQS)),
				}}
			/>
			<KeynoteSpeakerSingaporePage testimonials={testimonials} />
		</>
	);
}
