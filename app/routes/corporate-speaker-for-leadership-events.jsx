import { useLoaderData, isRouteErrorResponse, useRouteError } from "@remix-run/react";
import { API_URL } from "../env";
import TemplatePageOne from "../pages/TemplatePageOne";
import NotFoundPage from "../pages/NotFoundPage";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why do organisations choose Dr. Jerome Joseph as a corporate speaker for leadership events?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Organisations choose Dr. Jerome Joseph because he combines sharp business insight with high-energy delivery and practical application. With over 30 years of experience, a Speaker Hall of Fame induction, a No. 2 Global Brand Thought Leader ranking, and keynotes delivered in 40+ countries to 1.2+ million people, he brings both credibility and energy to leadership conferences. His leadership topics — AI-Ready Leadership, Purpose-Driven Leadership, Brand Leadership, and The Future of Selling — are consistently rated as the sessions that create the strongest mindset shift and post-event action."
      }
    },
    {
      "@type": "Question",
      "name": "What leadership topics does Dr. Jerome Joseph speak on?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leadership keynote topics include: AI-Ready Leadership: Leading in the Age of AI (strategic AI adoption, decision-making, productivity and culture); Purpose-Driven Leadership (connecting purpose to behaviour, performance and influence); Brand Leadership (leading with clarity, values and commercial relevance); Future-Ready: Powering Up Business in the Age of AI (using his 3 Power-Up Principles: Power Up with AI, Power Up Your Brand, Power Up Humanity); and The Future of Selling for sales leadership audiences. All topics connect strategic thinking with practical leader behaviours."
      }
    },
    {
      "@type": "Question",
      "name": "Can Dr. Jerome Joseph open or close our leadership conference?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Dr. Jerome Joseph is regularly engaged as both a conference opener and a closing keynote speaker. His opening keynotes are designed to set the tone, create energy and frame the event's strategic themes. His closing keynotes are designed to consolidate the event's key messages, inspire action and send attendees away with momentum and clarity. Contact the team to discuss which format best suits your event objectives."
      }
    },
    {
      "@type": "Question",
      "name": "Has he spoken for senior leadership audiences, including CEOs and board-level leaders?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Dr. Jerome Joseph regularly speaks for senior executive audiences including C-suite leaders, board directors, country managers, regional heads and high-potential talent cohorts. His clients in Singapore and Asia include SENAAT (Abu Dhabi), Singtel, Prudential Singapore, AIA, OCBC, Zuellig Pharma, Novo Nordisk, TikTok and government bodies including Singapore Customs and the Singapore Police Force. He is experienced in adapting his delivery to the expectations and sophistication of senior leadership audiences."
      }
    },
    {
      "@type": "Question",
      "name": "What does an event organiser need to prepare when engaging Dr. Jerome Joseph?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The process is straightforward. After booking confirmation, Dr. Joseph's team will request a pre-event briefing form covering your audience profile, event theme, desired outcomes and any specific business context. He will then prepare a customised session outline for your review. On the day, he requires standard AV setup, a lapel or handheld microphone, clicker with HDMI or USB-C connection, and a brief technical check before the session. His team can also provide speaker profile, bio, headshots and promotional copy to support your event marketing."
      }
    }
  ]
};

export const meta = () => {
  const title = "Corporate Speaker for Leadership Events | Dr. Jerome Joseph";
  const description = "Book Dr. Jerome Joseph, Hall of Fame corporate speaker, for leadership events, business retreats, and annual conferences in Singapore and worldwide.";
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: "Corporate Speaker, Leadership Speaker, Business Conference Speaker, Keynote Speaker Leadership, Singapore Keynote Speaker, Dr. Jerome Joseph" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/corporate-speaker-for-leadership-events" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export async function loader() {
  const slug = "corporate-speaker-for-leadership-events";
  try {
    const apiResponse = await fetch(`${API_URL}/blogs/page/${slug}`);
    if (!apiResponse.ok) {
      throw new Response("Not Found", { status: 404 });
    }
    const data = await apiResponse.json();
    const blogData = data?.data;

    const response2 = await fetch(`${API_URL}/courses/get-testis/homepage`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const data2 = await response2.json();
    const testimonials = data2?.data || [];

    return Response.json({ blogData, testimonials });
  } catch (error) {
    console.error("Error loading corporate-speaker-for-leadership-events page:", error);
    throw new Response("Not Found", { status: 404 });
  }
}

export default function CorporateSpeakerForLeadershipEvents() {
  const { blogData, testimonials } = useLoaderData();
  const faqs = [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <TemplatePageOne pageData={blogData} testimonials={testimonials} faqs={faqs} />
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFoundPage />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-dark-100 text-white p-4">
      <h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
      <p className="text-white/60 mb-6">{error?.message || "An unexpected error occurred."}</p>
      <a href="/" className="px-6 py-3 bg-[#71A3EE] text-white rounded-lg hover:bg-opacity-90 transition-all">
        Go to homepage
      </a>
    </div>
  );
}
