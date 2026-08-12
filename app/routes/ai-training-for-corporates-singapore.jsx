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
      "name": "What AI training programmes does Dr. Jerome Joseph offer for corporates in Singapore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dr. Jerome Joseph and Global Brand Academy offer a full suite of AI training programmes for corporate teams: AI-Driven Branding, AI-Driven Personal Branding, AI-Driven Marketing, AI-Driven Sales, AI-Driven Content Marketing, AI-Driven Leadership, Digital Branding, The Future of AI Selling, and AI and the Future of Work. Programmes are available as keynotes, half-day workshops, full-day masterclasses and multi-session learning journeys. All are customisable by industry, audience seniority and business objective."
      }
    },
    {
      "@type": "Question",
      "name": "Who attends Dr. Jerome Joseph's AI corporate training in Singapore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Programmes are designed for corporate audiences across all seniority levels. Common attendee profiles include senior leaders and executives seeking AI leadership capability, sales teams needing practical AI-powered selling tools, marketing teams looking to transform content and campaign workflows, HR and L&D leaders managing AI adoption and future skills, and mixed corporate teams moving from AI awareness to practical AI application. Industries served include financial services, banking, insurance, technology, healthcare, pharmaceutical, real estate, professional services and government-linked organisations."
      }
    },
    {
      "@type": "Question",
      "name": "What does a typical participant walk away with from Dr. Jerome Joseph's AI training?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Participants consistently report moving from AI curiosity to AI capability within a single session. Practical outputs include: reusable prompt frameworks (RTF, TAG, BAB and others), AI sales playbooks and prospecting tools, personalised AI content calendar workflows, AI productivity tools for daily work, and a 30-day AI personal brand plan. The training is designed to produce immediate workplace application — not just awareness or theory."
      }
    },
    {
      "@type": "Question",
      "name": "Can the AI training be customised for our industry or internal language?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every AI corporate training programme begins with a pre-programme briefing to understand your organisation's business goals, current AI maturity, audience profile and internal language. Dr. Joseph incorporates industry-specific examples, relevant AI use cases and your organisation's context throughout the session. Clients in financial services, insurance, banking, healthcare and technology regularly request industry-specific customisation, and this is standard practice for all engagements."
      }
    },
    {
      "@type": "Question",
      "name": "How is this different from a generic AI awareness workshop?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most AI workshops stop at awareness — explaining what AI is. Dr. Jerome Joseph's programmes are built around practical application: participants use AI tools during the session, build prompts relevant to their actual work, and leave with reusable assets. The difference is the combination of brand strategy expertise, business context and 30 years of corporate training experience. Participants are not just told what AI can do — they do it, during the programme, in the context of their own work."
      }
    },
    {
      "@type": "Question",
      "name": "What is the typical format — keynote, half-day or full-day?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All AI training topics can be delivered as a 60–90 minute keynote, a half-day masterclass (3–4 hours), a full-day workshop (6–7 hours) or a multi-session learning journey. The keynote format is best for conference openers, leadership forums and large audiences. The half-day and full-day formats allow deeper application, hands-on practice and team exercises. Multi-session series are ideal for organisations rolling out AI capability across departments or regions. Contact jeromejoseph.com to discuss the format that fits your objectives and timeline."
      }
    }
  ]
};

export const meta = () => {
  const title = "AI Training for Corporates Singapore | Dr. Jerome Joseph";
  const description = "Empower your corporate teams with AI branding, sales, marketing, and leadership training programmes in Singapore by Hall of Fame speaker Dr. Jerome Joseph.";
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: "AI Training Singapore, Corporate AI Training, AI Courses Singapore, AI Workshops Singapore, Dr. Jerome Joseph, Global Brand Academy" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/ai-training-for-corporates-singapore" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export async function loader() {
  const slug = "ai-training-for-corporates-singapore";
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
    console.error("Error loading ai-training-for-corporates-singapore page:", error);
    throw new Response("Not Found", { status: 404 });
  }
}

export default function AITrainingForCorporatesSingapore() {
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
