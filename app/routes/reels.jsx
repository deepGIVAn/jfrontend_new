import ReelsPage from "../pages/ReelsPage";

export const meta = () => {
  const title = "Dr. Jerome Joseph Reels | Short Keynote and Branding Videos";
  const description = "Watch short reels from Dr. Jerome Joseph on branding, AI, sales and leadership, filmed at keynotes and training sessions across Asia.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/reels" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export default function Reel() {
  return (
    <>
      <ReelsPage />
    </>
  )
}
