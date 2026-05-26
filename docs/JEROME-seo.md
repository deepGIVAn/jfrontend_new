# Jerome Joseph — Complete Schema Implementation Guide
## jeromejoseph.com (Remix Stack)
### Built from verified research data — May 2026

---

## HOW TO USE THIS GUIDE

Each section below gives you the exact JSON-LD code block plus the Remix route file it goes into. You paste the code into the correct route file using the `dangerouslySetInnerHTML` method shown at the bottom of this guide.

**Never use the fake Product schema again.** Delete every block that contains `"@type": "Product"` with the Sarah Tan / Michael Lee / Priya Nair reviews. It is on every page and is a Google manual action risk.

---

## PART 1: PERSON SCHEMA
### File: `routes/_index.tsx` (homepage) — also add to `routes/about.tsx`

This is the most important schema on the entire site. It tells Google who Jerome is, feeds the Knowledge Graph, and can trigger a Knowledge Panel for his name. Add this to the homepage and the About page.

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Dr. Jerome Joseph",
  "alternateName": ["Jerome Joseph", "Dr Jerome Joseph", "The Brand Guru"],
  "url": "https://jeromejoseph.com",
  "image": "https://jeromejoseph.com/images/1a_obl8fe.avif",
  "description": "Dr. Jerome Joseph is a globally recognised keynote speaker, brand strategist, AI thought leader, corporate trainer and bestselling author based in Singapore. He is ranked No. 2 Global Brand Thought Leader by Global Gurus (2020 and 2022), inducted into the Speaker Hall of Fame by Asia Professional Speakers Singapore, and has delivered keynotes and masterclasses in over 40 countries to more than 1.2 million people.",
  "jobTitle": "Global Keynote Speaker, Brand Strategist & AI Thought Leader",
  "honorificPrefix": "Dr.",
  "nationality": {
    "@type": "Country",
    "name": "Singapore"
  },
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "SG",
    "addressLocality": "Singapore"
  },
  "sameAs": [
    "https://www.linkedin.com/in/jeromejoseph/",
    "https://www.youtube.com/@DrJeromeJoseph",
    "https://jeromejoseph.com"
  ],
  "knowsAbout": [
    "Personal Branding",
    "Brand Strategy",
    "AI in Business",
    "Keynote Speaking",
    "Corporate Training",
    "Sales Training",
    "Leadership Development",
    "Customer Experience",
    "Internal Branding",
    "Digital Marketing"
  ],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional Designation",
      "name": "Certified Speaking Professional (CSP)",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Professional Speakers Australia"
      },
      "dateCreated": "2014"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional Designation",
      "name": "Global Speaking Fellow (GSF / CSPGlobal)",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Global Speakers Federation"
      },
      "dateCreated": "2015"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional Designation",
      "name": "Practising Management Consultant (PMC)",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Singapore Business Advisors and Consultants Council (SBACC)"
      },
      "dateCreated": "2010"
    }
  ],
  "award": [
    "Speaker Hall of Fame Lifetime Achievement Award — Asia Professional Speakers Singapore (2022)",
    "No. 2 Global Brand Thought Leader — Global Gurus (2020 and 2022)",
    "Top 30 Global Gurus in Branding — Global Gurus (2018)",
    "Best Personal Brand Award — Marketing Institute of Singapore (2017)",
    "President's Award — Asia Professional Speakers Singapore (2017)",
    "Best Speaker — 4th Annual Branding and Advertising Forum (2012)"
  ],
  "affiliation": [
    {
      "@type": "Organization",
      "name": "Global Brand Academy",
      "url": "https://jeromejoseph.com"
    },
    {
      "@type": "Organization",
      "name": "Asia Professional Speakers Singapore",
      "url": "https://www.asiaprofessionalspeakers.com"
    }
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "Global Brand Academy",
    "url": "https://jeromejoseph.com"
  },
  "author": [
    {
      "@type": "Book",
      "name": "The 30-Day AI Personal Brand Plan: Build Influence, Visibility & Authority — One Day at a Time",
      "datePublished": "2026",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "The AI Customer Acquisition Playbook: How to Attract, Nurture & Convert Customers at Scale",
      "datePublished": "2025",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "Ultimate Personal Brand Checklist",
      "datePublished": "2024",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "The Brand Playbook: 88 Game-Changing Strategies and Ideas To Win in the Marketplace",
      "datePublished": "2019",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "Stand Out! 30 Principles to Grow Your Personal Brand",
      "datePublished": "2015",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "Get Aligned: 10 Principles to Grow Your Internal Brand",
      "datePublished": "2015",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "Internal Branding: Building / Growing Your Brand from Within",
      "datePublished": "2012",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "The Brand Theatre: Staging Extraordinary Branded Customer Experiences",
      "datePublished": "2007",
      "url": "https://jeromejoseph.com/books"
    },
    {
      "@type": "Book",
      "name": "Turn Me On: A Guide to Personal Branding",
      "datePublished": "2007",
      "url": "https://jeromejoseph.com/books"
    }
  ],
  "alumniOf": [
    {
      "@type": "Organization",
      "name": "Edith Cowan University"
    }
  ],
  "memberOf": [
    {
      "@type": "Organization",
      "name": "Global Speakers Federation"
    },
    {
      "@type": "Organization",
      "name": "Asia Professional Speakers Singapore"
    }
  ]
}
```

---

## PART 2: FAQ SCHEMA — AI KEYNOTE SPEAKER SINGAPORE
### File: `routes/ai-keynote-speaker-singapore.tsx`

These FAQs are built from the real questions L&D directors and event organisers ask before booking Jerome (from verified buyer research). This replaces the generic FAQ that may already be on this page.

```json
{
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
        "text": "Yes. Dr. Jerome Joseph has delivered keynotes and training across Singapore and in over 40 countries to more than 1.2 million people. His Singapore engagements span financial services firms including Prudential Singapore and AIA, technology companies including TikTok, telecommunications leaders including Singtel, pharmaceutical organisations, government-linked bodies and major industry association conferences. He has delivered AI keynotes to audiences of over 3,000 professionals at regional events."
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
}
```

---

## PART 3: FAQ SCHEMA — AI TRAINING FOR CORPORATES SINGAPORE
### File: `routes/ai-training-for-corporates-singapore.tsx`

```json
{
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
      "name": "What does a typical participant walk away with from Jerome Joseph's AI training?",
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
}
```

---

## PART 4: FAQ SCHEMA — SALES TRAINING SINGAPORE
### File: `routes/sales-training-singapore.tsx`

```json
{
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
      "name": "What makes Jerome Joseph's sales training different?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The core difference is the integration of personal branding, AI tools and consultative selling into a single practical framework. Most sales training focuses on technique. Dr. Joseph's programmes train salespeople to sell from trust, authority and value rather than pressure and persuasion. The AI-Powered Sales Advantage framework (Attract, Diagnose, Influence, Commit, Grow) gives teams a complete, repeatable sales process that works in digital-first, relationship-driven selling environments. Clients including TikTok, Prudential Singapore and AIA have engaged Global Brand Academy for sales transformation."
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
}
```

---

## PART 5: FAQ SCHEMA — CORPORATE SPEAKER FOR LEADERSHIP EVENTS
### File: `routes/corporate-speaker-for-leadership-events.tsx`

```json
{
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
}
```

---

## PART 6: FAQ SCHEMA — PERSONAL BRAND COACHING
### File: `routes/personal-brand-coaching.tsx`

```json
{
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
}
```

---

## PART 7: HOW TO ADD SCHEMA IN REMIX

### Method A — `dangerouslySetInnerHTML` (simplest, recommended)

In any Remix route file (e.g. `routes/ai-keynote-speaker-singapore.tsx`), add this inside your component's return statement, inside the `<head>` equivalent section or at the top of the page body:

```tsx
// At the top of your route file
const personSchema = { /* paste the JSON object here — no quotes around the outer object */ };

// Inside your component return:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
/>
```

### Method B — Remix `meta` export (for OG tags + schema together)

```tsx
export const meta: MetaFunction = () => {
  return [
    { title: "AI Keynote Speaker Singapore | Dr. Jerome Joseph" },
    { name: "description", content: "AI keynote speaker in Singapore by Dr. Jerome Joseph..." },
    { property: "og:title", content: "AI Keynote Speaker Singapore | Dr. Jerome Joseph" },
    { property: "og:description", content: "AI keynote speaker in Singapore..." },
    { property: "og:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
    { property: "og:url", content: "https://jeromejoseph.com/ai-keynote-speaker-singapore" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "AI Keynote Speaker Singapore | Dr. Jerome Joseph" },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
  ];
};
```

> **Note:** The Remix `meta` export handles regular meta tags (title, description, OG). For JSON-LD schema, use `dangerouslySetInnerHTML` inside the component — the meta export does not support `<script>` tags with JSON content.

### Removing the Fake Product Schema

Search your entire codebase for `"@type": "Product"` or `application/ld+json`. Every file that contains the Product schema block (with Sarah Tan, Michael Lee, Priya Nair as reviewers) needs that entire `<script type="application/ld+json">...</script>` block deleted. Do not edit it — delete the whole block. The FAQPage and LocalBusiness schemas on those pages are fine and should be kept.

---

## PRIORITY ORDER FOR IMPLEMENTATION

| Week | Action |
|------|--------|
| **Week 1** | Delete all fake Product schema site-wide. Add Person schema to homepage and About page. Add OG tags to all pages via meta export. |
| **Week 2** | Add the FAQ schemas from this guide to the 5 landing pages above. Add OG tags to all remaining landing pages and blog posts. |
| **Month 2** | Add Person schema to all remaining landing pages (copy the same block). Expand FAQ schema to the remaining key landing pages (Dubai, Asia, training pages). |

---

*Prepared May 2026 | Built from verified Jerome Joseph / Global Brand Academy research data*
