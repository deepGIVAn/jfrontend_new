import { useLoaderData } from "@remix-run/react";
import { API_URL } from "../env";
import Strategicadvisory from "../pages/Strategicadvisory";

export const meta = () => {
  const title = "Strategic Advisory Services | Dr. Jerome Joseph Expertise";
  const description = "Unlock growth with Dr. Jerome Joseph’s strategic advisory services. Get expert guidance in branding, leadership, and business strategy today.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
    { property: "og:url", content: "https://jeromejoseph.com/strategic-advisory" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
  ];
};

export async function loader() {
  let testimonials = [];

  try {
    const response2 = await fetch(`${API_URL}/courses/get-testis/strategicadvisory`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data2 = await response2.json();
    testimonials = data2?.data || [];
  } catch (error) {
    console.log("Error fetching testimonials:", error);
  }

  return Response.json({ testimonials: testimonials });
}

export default function StrategicadvisoryPage() {
  const { testimonials } = useLoaderData();

  return (
    <>
      <Strategicadvisory testimonials={testimonials} />
    </>
  )
}
