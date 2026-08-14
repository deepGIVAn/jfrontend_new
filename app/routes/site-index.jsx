import { useLoaderData } from "@remix-run/react";
import SiteIndexPage from "../pages/SiteIndexPage";
import { loadSiteIndexGroups } from "../utils/siteIndex";

const TITLE = "Site Index | Dr Jerome Joseph";
const DESCRIPTION =
	"Browse every page on jeromejoseph.com — keynote speaking, AI training, sales training and corporate programmes, organised by topic and region.";

export const meta = () => [
	{ title: TITLE },
	{ name: "description", content: DESCRIPTION },
	{ property: "og:title", content: TITLE },
	{ property: "og:description", content: DESCRIPTION },
	{ property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
	{ property: "og:url", content: "https://jeromejoseph.com/site-index" },
	{ property: "og:type", content: "website" },
	{ name: "twitter:card", content: "summary_large_image" },
	{ name: "twitter:title", content: TITLE },
	{ name: "twitter:description", content: DESCRIPTION },
	{ name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
];

export async function loader() {
	const groups = await loadSiteIndexGroups();
	return { groups };
}

export default function SiteIndexRoute() {
	const { groups } = useLoaderData();
	return <SiteIndexPage groups={groups} />;
}
