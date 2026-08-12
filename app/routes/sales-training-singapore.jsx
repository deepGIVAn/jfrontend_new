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
      "name": "What sales training programmes does Dr. Jerome Joseph offer in Singapore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dr. Jerome Joseph and Global Brand Academy offer sales training programmes including: The Future of Selling Masterclass (AI-powered sales using the AI-Powered Sales Advantage framework), Consultative Selling, Selling to High-Net-Worth Clients, Powerful Negotiations, Pitch to Win, LinkedIn Mastery and Social Selling, Key Account Management, Strategic Prospecting and Pipeline Quality, AI-Driven Sales, and Sales Training for Financial Advisors and Financial Services teams. Programmes range from 90-minute keynotes to multi-day masterclasses and can be customised for your team, industry and sales context."
      }
    },
    {
      "@type": "Question",
      "name": "Who is the sales training designed for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sales training programmes are designed for corporate sales teams, relationship managers, financial advisers and insurance agents, B2B sales professionals, key account managers, business development leaders, sales directors and chief sales officers. Specific programmes have been developed for financial services, banking, insurance, real estate, technology, professional services and B2B organisations across Singapore and Asia."
      }
    },
    {
      "@type": "Question",
      "name": "What makes Dr. Jerome Joseph's sales training different?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The core difference is the integration of personal branding, AI tools and consultative selling into a single practical framework. Most sales training focuses on technique. Dr. Jerome Joseph's programmes train salespeople to sell from trust, authority and value rather than pressure and persuasion. The AI-Powered Sales Advantage framework (Attract, Diagnose, Influence, Commit, Grow) gives teams a complete, repeatable sales process that works in digital-first, relationship-driven selling environments. Clients including TikTok, Prudential Singapore and AIA have engaged Global Brand Academy for sales transformation."
      }
    },
    {
      "@type": "Question",
      "name": "Can the sales training be delivered for our specific industry?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Dedicated sales programmes have been developed for financial services and insurance, banking and wealth management, real estate, technology, B2B professional services, and sales teams in the Middle East, Southeast Asia, Europe, Australia and the USA. Customisation includes industry examples, relevant objection-handling scenarios, buyer psychology relevant to your client profile, and integration of AI tools your team will actually use."
      }
    },
    {
      "@type": "Question",
      "name": "What will our sales team be able to do differently after the training?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Teams consistently report stronger discovery conversations, more confident objection handling, better preparation using AI research tools, clearer value communication, stronger LinkedIn visibility and trust-building before the first meeting, and more consistent pipeline quality. The most common transformation: salespeople stop pitching features and start having value conversations that build long-term client relationships and referrals."
      }
    }
  ]
};

export const meta = () => {
  const title = "Sales Training Singapore | Professional Sales Courses | Dr. Jerome Joseph";
  const description = "Supercharge sales performance with bespoke sales training programmes in Singapore by Dr. Jerome Joseph. Learn consultative selling & AI sales advantages.";
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: "Sales Training Singapore, Sales Courses Singapore, Sales Training Program, Selling Skills Workshop, B2B Sales Training, Consulting Sales" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/sales-training-singapore" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export async function loader() {
  const slug = "sales-training-singapore";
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
    console.error("Error loading sales-training-singapore page:", error);
    throw new Response("Not Found", { status: 404 });
  }
}

export default function SalesTrainingSingapore() {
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
