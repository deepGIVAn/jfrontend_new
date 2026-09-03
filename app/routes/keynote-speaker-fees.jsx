import KeynoteSpeakerFeesPage from "../pages/KeynoteSpeakerFeesPage";

export const meta = () => {
	const title = "Keynote Speaker Fees and Booking | Dr Jerome Joseph";
	const description =
		"Speaker fees, what is included, and how to book Dr Jerome Joseph for a keynote or masterclass in Singapore or internationally.";
	return [
		{ title },
		{ name: "description", content: description },
		{ name: "robots", content: "noindex, nofollow" },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
		{ property: "og:url", content: "https://jeromejoseph.com/keynote-speaker-fees" },
		{ property: "og:type", content: "website" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
	];
};

export default function KeynoteSpeakerFees() {
	return <KeynoteSpeakerFeesPage />;
}
