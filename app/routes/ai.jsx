// import React from 'react'

import Aipage from "../pages/Aipage";

export const meta = () => {
  const title = "Dr. Jerome Joseph AI Twin | Brand & Business Insights";
  const description = "Meet Dr Jerome Joseph's AI Twin. Ask about branding, sales, leadership and AI and get insights from a Hall of Fame keynote speaker.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:url", content: "https://jeromejoseph.com/ai" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export default function Ai() {
  return (
    <>
      <Aipage />
    </>
  )
}
