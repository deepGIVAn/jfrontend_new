import { useLoaderData } from "react-router";
import { API_URL } from "../env";
import Strategicadvisory from "../pages/Strategicadvisory";

export const meta = () => {
  const title = "Brand & AI Strategic Advisor | Dr. Jerome Joseph";
  const description = "Unlock growth with Dr. Jerome Joseph’s strategic advisory services. Get expert guidance in branding, leadership, and business strategy today.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/strategic-advisory" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

// Loaders run at build time: a failed API call must stop the build, not bake in an empty section.
export async function loader() {
  let testimonials = [];

  const response2 = await fetch(`${API_URL}/courses/get-testis/strategicadvisory`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data2 = await response2.json();
  testimonials = data2?.data || [];

  return ({ testimonials: testimonials });
}

export default function StrategicadvisoryPage() {
  const { testimonials } = useLoaderData();

  return (
    <>
      <Strategicadvisory testimonials={testimonials} />
    </>
  )
}
