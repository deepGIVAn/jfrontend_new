// import React from 'react'
import { useLoaderData } from "@remix-run/react";
import { API_URL } from "../env";
import Meetingpage from "../pages/Meetingpage";

export const meta = () => {
  return [
    { title: "Meeting Planner & Speaker Resources | Dr. Jerome Joseph" },
    { name: "description", content: "Let Dr. Jerome Joseph, one of the best digital brand speakers in Singapore, help you tailor both personal and corporate programme for your branding solutions." },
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
