import { useLoaderData, isRouteErrorResponse, useRouteError } from "@remix-run/react";
import { buildServiceSchema } from "../utils/schema";
import { API_URL } from "../env";
import TemplatePageOne from "../pages/TemplatePageOne";
import NotFoundPage from "../pages/NotFoundPage";
import { isSearchCrawler } from "../utils/isSearchCrawler";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What makes Dr. Jerome Joseph one of Singapore's top AI keynote speakers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dr. Jerome Joseph brings over 30 years of experience as a brand strategist and business leader, combined with deep practical expertise in AI applications for business. He is ranked No. 2 Global Brand Thought Leader by Global Gurus and inducted into the Speaker Hall of Fame. His AI keynotes are built around real business use cases — not theory — and are consistently described by L&D directors and event organisers as the session that moves audiences from AI curiosity to AI capability, with practical tools and frameworks participants can apply immediately."
      }
    },
    {
      "@type": "Question",
      "name": "Can Dr. Jerome Joseph customise his AI keynote for our specific industry or audience?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every engagement begins with a pre-event briefing covering your audience profile, industry context, business challenges and event objectives. Dr. Joseph has delivered customised AI keynotes for audiences in financial services, banking, insurance, technology, healthcare, pharmaceutical, real estate, professional services and government-linked organisations across Singapore and Asia. He integrates your internal language, relevant industry examples and live AI demonstrations directly into the session."
      }
    },
    {
      "@type": "Question",
      "name": "What will our audience walk away with after an AI keynote by Dr. Jerome Joseph?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Audiences consistently leave with three things: clarity on how AI is reshaping their industry and role, confidence to start using AI tools practically, and a set of immediately usable frameworks, prompts or tools tailored to their business context. For leadership audiences, this often includes AI readiness principles and decision-making frameworks. For sales and marketing audiences, this includes AI prompting techniques and content workflow tools. The goal is always practical capability, not just inspiration."
      }
    },
    {
      "@type": "Question",
      "name": "Has Dr. Jerome Joseph spoken at major conferences and events in Singapore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Dr. Jerome Joseph has delivered keynotes and training across Singapore and in over 41 countries to more than 1.2 million people. His Singapore engagements span financial services firms including Prudential Singapore and AIA, technology companies including TikTok, telecommunications leaders including Singtel, pharmaceutical organisations, government-linked bodies and major industry association conferences. He has delivered AI keynotes to audiences of over 3,000 professionals at regional events."
      }
    },
    {
      "@type": "Question",
      "name": "Can Dr. Jerome Joseph speak at both in-person and virtual events?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Dr. Jerome Joseph delivers keynotes in both in-person and virtual formats. He adapts his session design, audience engagement and interaction approach for each format. Virtual sessions include live AI demonstrations, interactive polls, chat engagement and real-time exercises to maintain energy and participation. Contact the team at jeromejoseph.com to discuss format, logistics and AV requirements."
      }
    },
    {
      "@type": "Question",
      "name": "What keynote topics on AI does Dr. Jerome Joseph offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dr. Jerome Joseph's AI keynote topics include: Future-Ready: Powering Up Business in the Age of AI (using his 3 Power-Up Principles framework); Personal Branding in the Age of AI (using his 5D Personal Branding Framework); Branding in the Age of AI; The Future of Selling: AI-Powered Sales for High-Impact Conversations (using his AI-Powered Sales Advantage framework); AI-Ready Leadership; and AI and the Future of Work. All topics can be delivered as standalone keynotes or extended into half-day or full-day masterclasses."
      }
    },
    {
      "@type": "Question",
      "name": "How do I book Dr. Jerome Joseph as an AI keynote speaker in Singapore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Submit your enquiry through the contact form at jeromejoseph.com/contact-us. Include your event date, audience size, topic area and any specific business objectives. The team will respond with availability, a speaker profile, programme options and a proposal. Early enquiries are recommended as Dr. Joseph's calendar books out several months in advance."
      }
    }
  ]
};

export const meta = () => {
  const title = "AI Keynote Speaker Singapore | Dr. Jerome Joseph";
  const description = "Book Dr. Jerome Joseph, Singapore's top speaker Hall of Fame inductee & No. 2 Global Brand Guru, for high-impact AI keynote presentations & masterclasses.";
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: "AI Keynote Speaker Singapore, AI Speaker Singapore, Best AI Speaker, Dr. Jerome Joseph, Global Brand Guru, Speaking Hall of Fame" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/ai-keynote-speaker-singapore" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export async function loader({ request }) {
  const slug = "ai-keynote-speaker-singapore";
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

    return Response.json({
      blogData,
      testimonials,
      isCrawler: isSearchCrawler(request),
    });
  } catch (error) {
    console.error("Error loading ai-keynote-speaker-singapore page:", error);
    throw new Response("Not Found", { status: 404 });
  }
}

export default function AIKeynoteSpeakerSingapore() {
  const { blogData, testimonials, isCrawler } = useLoaderData();
  const faqs = [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceSchema({
          name: "AI Keynote Speaker in Singapore: Dr Jerome Joseph",
          serviceType: "AI Keynote Speaking",
          description: "AI keynote presentations and masterclasses for conferences and leadership events in Singapore.",
          url: "https://jeromejoseph.com/ai-keynote-speaker-singapore",
          areaServed: [{ "@type": "Country", name: "Singapore" }],
        })) }}
      />
      <TemplatePageOne
        pageData={blogData}
        testimonials={testimonials}
        faqs={faqs}
        isCrawler={isCrawler}
      />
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
