import VlogPage from "../pages/VlogPage";

export const meta = () => {
  const title = "Jerome Joseph Videos - Keynote Talks, Branding & Leadership Insights";
  const description = "Watch keynote talks, brand insights, and leadership videos by Jerome Joseph to learn branding, sales, and influence strategies.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
    { property: "og:url", content: "https://jeromejoseph.com/videos" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
  ];
};

export default function Vlogs() {
  return (
    <>
      <VlogPage />
    </>
  )
}
