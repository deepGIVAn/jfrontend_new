// import React from 'react'

import Aipage from "../pages/Aipage";

export const meta = () => {
  const title = "Dr. Jerome Joseph AI Twin | Brand & Business Insights";
  const description = "Meet Dr. Jerome Joseph AI - your guide to leadership, branding, and business success. Discover expert insights from Singapore’s top speaker.";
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
