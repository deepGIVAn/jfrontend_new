import Aboutpage from "../pages/Aboutpage";
import { generatePersonSchema } from "../utils/schema";

export const meta = () => {
  const title = "About Dr. Jerome Joseph | AI Speaker & Brand Thought Leader";
  const description = "Discover Dr. Jerome Joseph – Singapore's top keynote speaker specializing in branding, leadership, and business growth. Learn more about him today.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/about" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export default function AboutUs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonSchema()) }}
      />
      <Aboutpage />
      {/* ABout Us */}
    </>
  )
}
