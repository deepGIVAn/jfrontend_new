// import React from 'react'
import BookPage from "../pages/BookPage";

export const meta = () => {
  const title = "Books by Dr. Jerome Joseph | Branding & Leadership Insights";
  const description = "Discover books by Dr. Jerome Joseph covering branding, leadership, and success strategies. Learn from Singapore’s top keynote speaker today.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
    { property: "og:url", content: "https://jeromejoseph.com/books" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
  ];
};

export default function Books() {
  return (
    <>
      <BookPage />
    </>
  )
}
