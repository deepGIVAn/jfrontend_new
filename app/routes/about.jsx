import Aboutpage from "../pages/Aboutpage";

export const meta = () => {
  const title = "About Dr. Jerome Joseph | AI Speaker & Brand Thought Leader";
  const description = "Dr Jerome Joseph is a Hall of Fame keynote speaker ranked #2 Global Brand Thought Leader. 1,000+ brands, 41 countries. Read his story.";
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
      <Aboutpage />
      {/* ABout Us */}
    </>
  )
}
