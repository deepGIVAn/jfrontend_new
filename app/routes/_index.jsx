import { useLoaderData } from "@remix-run/react";
import Homepage from "../pages/Homepage";
import { API_URL } from "../env";
import { generatePersonSchema, generateLocalBusinessSchema } from "../utils/schema";

export const meta = () => {
  const title = "Dr. Jerome Joseph | Global AI Keynote Speaker & Corporate Trainer";
  const description = "Dr. Jerome Joseph is a global AI keynote speaker, corporate trainer and brand strategist delivering keynotes, workshops, coaching and advisory worldwide.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export const links = () => [
  { rel: "preload", as: "image", type: "image/avif", href: "/images/1a_obl8fe.avif" },
  { rel: "preload", as: "image", type: "image/avif", href: "/images/reel-poster-720.avif", media: "(min-width: 1024px)" },
];

export async function loader() {
  let blogs = [];
  let testimonials = [];

  try {
    const [response, response2] = await Promise.all([
      fetch(`${API_URL}/blogs/getforhome`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }),
      fetch(`${API_URL}/courses/get-testis/homepage`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }),
    ]);
    const [data, data2] = await Promise.all([response.json(), response2.json()]);
    blogs = data?.data || [];
    testimonials = data2?.data || [];
  } catch (error) {
    console.log("Error fetching blogs:", error);
  }

  return Response.json({ blogs: blogs, testimonials: testimonials });
}

export default function Index() {
  const { blogs, testimonials } = useLoaderData();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema()) }}
      />
      <Homepage blogs={blogs} testimonials={testimonials} />
      {/* Home */}
    </>
  );
}
