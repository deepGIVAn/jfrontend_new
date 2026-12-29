import { useLoaderData } from "react-router";
import Contactpage from "../pages/Contactpage";
import { API_URL } from "../env";

export const meta = () => {
	const title = "Book Dr. Jerome Joseph | Keynotes, AI Training & Advisory";
	const description = "Book Dr. Jerome Joseph as one of the best keynote Speakers and Motivational Speakers about branding. Contact us at jerome@jeromejoseph.com or +65 9271 6973.";
	return [
		{ title },
		{ name: "description", content: description },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
		{ property: "og:url", content: "https://jeromejoseph.com/contact-us" },
		{ property: "og:type", content: "website" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
	];
};

// Loaders run at build time: a failed API call must stop the build, not bake in an empty section.
export async function loader() {
	let faqs = [];

	const response = await fetch(`${API_URL}/courses/get-faqs/contact`, {
		method: "GET",
		headers: {
			"Content-Type": "application/json",
		},
	});
	const data = await response.json();
	faqs = data?.data || [];

	return ({ faqs: faqs });
}

export default function Contactus() {
	const { faqs } = useLoaderData();
	return (
		<>
			<Contactpage faqs={faqs} />
		</>
	)
}