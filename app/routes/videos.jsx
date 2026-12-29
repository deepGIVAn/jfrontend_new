import VlogPage from "../pages/VlogPage";

export const meta = () => {
  const title = "AI Keynote Videos & Branding Talks | Dr. Jerome Joseph";
  const description = "Watch keynote talks, brand insights, and leadership videos by Dr. Jerome Joseph to learn branding, sales, and influence strategies.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/videos" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { tagName: "link", rel: "canonical", href: "https://jeromejoseph.com/videos" },
  ];
};

export default function Vlogs() {
  return (
    <>
      <VlogPage />
    </>
  )
}
