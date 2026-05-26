// import React from 'react'

import Masterclasspage from "../pages/Masterclasspage";

export const meta = () => {
  const title = "Masterclass by Dr. Jerome Joseph | Branding & Leadership Coach";
  const description = "Join Dr. Jerome Joseph’s masterclass to learn leadership, branding, and business growth strategies from Singapore’s top keynote speaker.";
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: "Digital marketing masterclass, Business growth masterclass, Social media masterclass, SEO masterclass" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
    { property: "og:url", content: "https://jeromejoseph.com/masterclasses" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
  ];
}

export default function Masterclasses() {
  return (
    <>
      <Masterclasspage />
    </>
  )
}
