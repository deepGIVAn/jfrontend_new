// import React from 'react'
import { useLoaderData } from "@remix-run/react";
import { API_URL } from "../env";
import Meetingpage from "../pages/Meetingpage";

export const meta = () => {
  const title = "Meeting Planner & Speaker Resources | Dr. Jerome Joseph";
  const description = "Let Dr. Jerome Joseph, one of the best digital brand speakers in Singapore, help you tailor both personal and corporate programme for your branding solutions.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:url", content: "https://jeromejoseph.com/meeting-planners" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export async function loader() {
  let faqs = [];

  try {
    const response = await fetch(`${API_URL}/courses/get-faqs/meetingplanners`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    faqs = data?.data || [];
  } catch (error) {
    console.log("Error fetching faqs:", error);
  }

  return Response.json({ faqs: faqs });
}

export default function Meetingplanners() {
  const { faqs } = useLoaderData();
  return (
    <>
      <Meetingpage faqs={faqs} />
    </>
  )
}
