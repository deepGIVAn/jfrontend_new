// import React from 'react'
import { buildServiceSchema } from "../utils/schema";
import { useLoaderData } from "@remix-run/react";
import Personalbrandcoaching from "../pages/Personalbrandcoaching";
import { API_URL } from "../env";

export const meta = () => {
  const title = "Personal Branding Coach Singapore | Dr. Jerome Joseph";
  const description = "Transform your brand with Dr. Jerome Joseph’s personal branding coaching. Learn expert strategies to grow your personal and business identity.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/personal-brand-coaching" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export async function loader() {
  let testimonials = [];

  try {
    const response2 = await fetch(`${API_URL}/courses/get-testis/personalbrandpage`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data2 = await response2.json();
    testimonials = data2?.data || [];
  } catch (error) {
    console.log("Error fetching testimonials:", error);
  }

  return Response.json({ testimonials: testimonials });
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is personal brand coaching with Dr. Jerome Joseph?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Personal brand coaching with Dr. Jerome Joseph is a structured one-to-one or small-group process using his 5D Personal Branding Framework: Discover (clarify who you are and what you stand for), Define (sharpen your positioning and differentiation), Develop (build your brand assets and story), Deliver (activate your brand consistently across platforms and interactions), and Drive (measure visibility, authority and impact). Coaching is designed for executives, entrepreneurs, financial advisers, consultants and professionals who want to become more visible, credible and influential in their market."
      }
    },
    {
      "@type": "Question",
      "name": "Who is personal brand coaching designed for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Personal brand coaching is ideal for senior executives who need stronger thought leadership and visibility, entrepreneurs and founders building authority in their market, financial advisers and relationship managers who need to build trust and credibility before the first client meeting, professionals transitioning to a new role, industry or market, and leaders preparing for board appointments, media appearances, keynote speaking or major career transitions. Programmes have been delivered for professionals in financial services, technology, healthcare, professional services and entrepreneurship."
      }
    },
    {
      "@type": "Question",
      "name": "What results do clients typically achieve through personal brand coaching?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Clients consistently report stronger clarity on their positioning and what makes them distinctively valuable, a more compelling LinkedIn profile and professional narrative, improved confidence in networking, presenting and client conversations, greater visibility through content creation and thought leadership, and stronger referral trust from clients and peers. Prudential Singapore's financial directors who went through Dr. Joseph's personal branding programme reported measurable improvements in credibility, client trust and personal brand authority. The core transformation is moving from being unknown or undifferentiated to being known, trusted and sought after."
      }
    },
    {
      "@type": "Question",
      "name": "How does the coaching process work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The process begins with a brand audit and discovery session to understand your current positioning, audience, goals and gaps. From there, Dr. Joseph works with you through the 5D Framework to define your brand positioning, develop your story, assets and messaging, and build a practical plan to deliver your brand consistently. Coaching can be delivered in-person in Singapore or virtually, in individual sessions or an intensive format. Contact jeromejoseph.com to enquire about the format, duration and programme options that fit your goals."
      }
    },
    {
      "@type": "Question",
      "name": "Does the coaching incorporate AI tools for personal branding?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Dr. Jerome Joseph integrates AI tools throughout the personal branding coaching process — for brand research, audience insight, content creation, LinkedIn optimisation, thought leadership planning and a 30-day execution plan. His book The 30-Day AI Personal Brand Plan (2026) and the Ultimate Personal Brand Checklist (2024) are both built around this AI-enhanced approach. Clients learn how to use AI as a personal brand accelerator without losing the authenticity and human connection that builds real trust."
      }
    }
  ]
};

export default function PersonalbrandcoachingPage() {
  const { testimonials } = useLoaderData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceSchema({
          name: "Personal Brand Coaching by Dr Jerome Joseph",
          serviceType: "Personal Branding Coaching",
          description: "One-to-one personal branding coaching for leaders, executives and entrepreneurs.",
          url: "https://jeromejoseph.com/personal-brand-coaching",
        })) }}
      />
      <Personalbrandcoaching testimonials={testimonials} />
    </>
  )
}
