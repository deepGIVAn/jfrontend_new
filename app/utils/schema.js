// JSON-LD goes inside a <script> tag, so "<" is escaped: text such as "</script>" in a
// title or FAQ answer can then never close the tag early.
export function jsonLd(schema) {
	return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export function generatePersonSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		"@id": "https://jeromejoseph.com/#person",
		"name": "Dr. Jerome Joseph",
		"alternateName": ["Jerome Joseph", "Dr Jerome Joseph", "The Brand Guru"],
		"url": "https://jeromejoseph.com",
		"image": "https://jeromejoseph.com/images/og-image.png",
		"description": "Dr. Jerome Joseph is a globally recognised keynote speaker, brand strategist, AI thought leader, corporate trainer and bestselling author based in Singapore. He is ranked No. 2 Global Brand Guru (2020 and 2022), inducted into the Speaker Hall of Fame by Asia Professional Speakers Singapore, and has delivered keynotes and masterclasses in 41 countries to more than 1.2 million people.",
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
			"https://www.linkedin.com/in/jeromebrandguru",
			"https://www.youtube.com/jeromejoseph",
			"https://www.instagram.com/jeromebrandguy/",
			"https://www.facebook.com/jeromejoseph",
			"https://x.com/jeromejoseph",
			"https://www.tiktok.com/@drjeromejoseph",
			"https://open.spotify.com/show/5QfQitEu5hjcuvQUL9fdd6"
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
			"No. 2 Global Brand Guru (2020 and 2022)",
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
	};
}

function getBusinessAddress() {
	return {
		"@type": "PostalAddress",
		"streetAddress": "1 Jln Kilang Timor, #06-01, Pacific Tech Centre",
		"addressLocality": "Singapore",
		"postalCode": "159303",
		"addressCountry": "SG"
	};
}

function getBusinessGeo() {
	return {
		"@type": "GeoCoordinates",
		"latitude": "1.2851",
		"longitude": "103.8108"
	};
}

function getBusinessSameAs() {
	return [
		"https://www.linkedin.com/in/jeromebrandguru",
		"https://www.facebook.com/jeromejoseph",
		"https://www.instagram.com/jeromebrandguy"
	];
}

function getConsultingOfferCatalog() {
	const services = [
		{
			name: "Branding Consultation",
			serviceType: "Branding Consultation",
			description: "Expert branding strategy and consultation for individuals and organisations"
		},
		{
			name: "Marketing Strategy",
			serviceType: "Marketing Strategy",
			description: "Strategic marketing guidance to grow brand visibility and acquisition"
		},
		{
			name: "AI Implementation",
			serviceType: "AI Implementation",
			description: "Practical AI adoption for branding, marketing, sales, and leadership"
		},
		{
			name: "Sales Training",
			serviceType: "Sales Training",
			description: "High-impact sales training and coaching programmes"
		},
		{
			name: "Leadership Development",
			serviceType: "Leadership Development",
			description: "Leadership keynotes, coaching, and culture transformation programmes"
		},
		{
			name: "Digital Marketing",
			serviceType: "Digital Marketing",
			description: "Advanced digital marketing strategies and implementation"
		},
		{
			name: "Branding Workshop",
			serviceType: "Branding Workshop",
			description: "Comprehensive branding strategy and implementation workshop"
		},
		{
			name: "AI and Sales Training",
			serviceType: "AI and Sales Training",
			description: "Cutting-edge AI-driven sales and marketing training programs"
		},
		{
			name: "Digital Marketing Masterclass",
			serviceType: "Digital Marketing Masterclass",
			description: "Advanced digital marketing strategies and implementation"
		}
	];

	return {
		"@type": "OfferCatalog",
		"name": "Consulting Services",
		"itemListElement": services.map((service) => ({
			"@type": "Offer",
			"itemOffered": {
				"@type": "Service",
				"name": service.name,
				"serviceType": service.serviceType,
				"description": service.description
			}
		}))
	};
}

export function generateOrganizationSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "ProfessionalService",
		"@id": "https://jeromejoseph.com/#organisation",
		"name": "Dr Jerome Joseph",
		"description": "Global keynote speaker, corporate trainer and brand strategist based in Singapore, delivering keynotes, masterclasses, coaching and strategic advisory worldwide.",
		"url": "https://jeromejoseph.com",
		"logo": "https://jeromejoseph.com/images/logo.png",
		"image": "https://jeromejoseph.com/images/og-image.png",
		"telephone": "+65-9271-6973",
		"email": "jerome@jeromejoseph.com",
		"priceRange": "$$$",
		"address": getBusinessAddress(),
		"geo": getBusinessGeo(),
		"founder": {
			"@id": "https://jeromejoseph.com/#person"
		},
		"areaServed": [
			{ "@type": "Country", "name": "Singapore" },
			{ "@type": "Place", "name": "Asia Pacific" },
			{ "@type": "Place", "name": "Worldwide" }
		]
	};
}

export function generateBookSchema(bookTitle, description) {
	return {
		"@context": "https://schema.org",
		"@type": "Book",
		"name": bookTitle,
		"author": {
			"@type": "Person",
			"name": "Dr. Jerome Joseph"
		},
		"description": description || `One of 14 best-selling books by Dr. Jerome Joseph on branding and business strategy.`,
		"genre": ["Business", "Marketing", "Branding"],
		"inLanguage": "en",
		"publisher": {
			"@type": "Organization",
			"name": "Dr. Jerome Joseph Publications" // Update with actual publisher
		}
	};
}

export function generateTestimonialSchema(testimonials) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		"name": "Dr. Jerome Joseph Consulting Services",
		"review": testimonials.map(testimonial => ({
			"@type": "Review",
			"reviewBody": testimonial.text,
			"author": {
				"@type": "Person",
				"name": testimonial.author,
				"jobTitle": testimonial.position || "",
				"worksFor": {
					"@type": "Organization",
					"name": testimonial.company || ""
				}
			},
			"reviewRating": {
				"@type": "Rating",
				"ratingValue": "5",
				"bestRating": "5"
			}
		}))
	};
}

// Generate website schema for better navigation
export function generateWebsiteSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": "https://jeromejoseph.com/#website",
		"name": "Dr. Jerome Joseph",
		"alternateName": ["Jerome Joseph", "Dr Jerome Joseph", "Dr. Jerome Joseph - Official Website"],
		"url": "https://jeromejoseph.com/",
		"description": "Official website of Dr. Jerome Joseph, global keynote speaker, brand strategist and AI trainer based in Singapore, ranked No. 2 Global Brand Guru.",
		"inLanguage": "en",
		"publisher": { "@id": "https://jeromejoseph.com/#person" },
		"author": { "@id": "https://jeromejoseph.com/#person" }
	};
}

// Generate breadcrumb schema for better navigation
export function generateBreadcrumbSchema(breadcrumbs) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		"itemListElement": breadcrumbs.map((breadcrumb, index) => ({
			"@type": "ListItem",
			"position": index + 1,
			"name": breadcrumb.name,
			"item": breadcrumb.url
		}))
	};
}

// Generate course schema
export function generateCourseSchema(courseTitle, description, price) {
	return {
		"@context": "https://schema.org",
		"@type": "Course",
		"name": courseTitle,
		"description": description,
		"provider": {
			"@type": "Person",
			"name": "Dr. Jerome Joseph"
		},
		"instructor": {
			"@type": "Person",
			"name": "Dr. Jerome Joseph"
		},
		"courseMode": "online",
		"hasCourseInstance": {
			"@type": "CourseInstance",
			"courseMode": "online",
			"instructor": {
				"@type": "Person",
				"name": "Dr. Jerome Joseph"
			}
		},
		"offers": price ? {
			"@type": "Offer",
			"price": price,
			"priceCurrency": "USD"
		} : undefined
	};
}

// Generate FAQ schema
export function generateFAQSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"mainEntity": [
			{
				"@type": "Question",
				"name": "What makes Dr. Jerome Joseph a top AI keynote speaker in Singapore?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Dr. Jerome Joseph combines 30+ years of experience, authorship of 14 best-selling books, and proven impact in branding, leadership, culture and AI innovation. He delivers inspiring, actionable keynotes that elevate brands and audiences in Singapore and globally."
				}
			},
			{
				"@type": "Question",
				"name": "Do you offer AI training in Singapore?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Yes. Dr. Jerome Joseph offers AI training in Singapore including masterclasses, workshops, corporate training programmes, and online courses for beginners to advanced levels. These are designed to help individuals and organisations leverage AI in branding, marketing, innovation, and leadership."
				}
			},
			{
				"@type": "Question",
				"name": "How does personal branding training work with Dr. Jerome Joseph?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Personal branding training with Dr. Jerome includes one-on-one coaching to refine your brand, masterclasses, and workshops aimed at amplifying your influence, authenticity, and leadership presence."
				}
			},
			{
				"@type": "Question",
				"name": "Can Dr. Jerome Joseph speak about AI innovation and its application in branding?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Absolutely. Dr. Jerome is a recognized AI innovator who integrates AI-driven solutions into his keynotes and advisory work. He shows how AI can enhance branding, marketing, customer acquisition, sales, and organizational transformation."
				}
			},
			{
				"@type": "Question",
				"name": "Who would benefit from inspirational speaking and motivational keynotes by Dr. Jerome Joseph?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "His keynotes are ideal for corporate teams, leaders, entrepreneurs, HR professionals, and brands seeking transformation and growth. Whether for branding, personal leadership, organizational culture, or AI adoption, his motivational talks are designed to energize and drive action."
				}
			},
			{
				"@type": "Question",
				"name": "Are there AI courses for beginners available through Dr. Jerome Joseph's academy?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Yes. The online academy of Dr. Jerome offers entry-level AI courses designed for beginners to understand how AI can be used practically in branding, marketing, and business strategy."
				}
			},
			{
				"@type": "Question",
				"name": "What services are included in corporate training with Dr. Jerome Joseph in Singapore?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Corporate training services include masterclasses, workshops, leadership development, AI and branding integration, personal branding coaching, strategic advisory, and tailored programs to address specific business challenges."
				}
			},
			{
				"@type": "Question",
				"name": "How does Dr. Jerome Joseph help improve leadership through keynote speaking and coaching?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Dr. Jerome leverages insights from branding, culture, AI and leadership to help leaders articulate their vision, increase influence, build strong personal brands, lead teams more effectively, and inspire change. His keynote talks and coaching are structured to build both mindset and skills."
				}
			}
		]
	};
}



// Generate local business schema
export function generateLocalBusinessSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		"name": "Dr. Jerome Joseph - AI Keynote Speaker & Corporate Trainer",
		"url": "https://jeromejoseph.com",
		"logo": "https://jeromejoseph.com/images/logo.png",
		"image": "https://jeromejoseph.com/images/logo.png",
		"description": "Dr. Jerome Joseph is a globally recognized AI Keynote Speaker in Singapore, Corporate Trainer, and Personal Branding Coach. He specializes in AI training, inspirational keynotes, leadership talks, and branding workshops.",
		"address": getBusinessAddress(),
		"geo": getBusinessGeo(),
		"telephone": "+65-9271-6973",
		"email": "jerome@jeromejoseph.com",
		"priceRange": "$$",
		"openingHours": "Mo-Fr 09:00-18:00",
		"sameAs": getBusinessSameAs(),
		"knowsAbout": [
			"AI Keynote Speaker in Singapore",
			"AI Training Singapore",
			"Corporate Trainer Singapore",
			"Personal Branding Coaching",
			"AI in Branding",
			"Motivational and Inspirational Speakers",
			"Leadership Keynote Speaker",
			"AI Innovation Speaker Singapore"
		],
		"hasOfferCatalog": getConsultingOfferCatalog()
	};
}

export function generateKeynoteServiceSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		"serviceType": "Keynote Speaking",
		"name": "Keynote Speaking by Dr Jerome Joseph",
		"description": "Customised keynote presentations on branding, artificial intelligence, leadership, culture, customer experience and sales for corporate conferences and leadership events.",
		"provider": { "@id": "https://jeromejoseph.com/#organisation" },
		"areaServed": [
			{ "@type": "Country", "name": "Singapore" },
			{ "@type": "Place", "name": "Asia Pacific" },
			{ "@type": "Place", "name": "Worldwide" }
		],
		"audience": {
			"@type": "BusinessAudience",
			"audienceType": "Corporate event organisers, senior leadership teams, sales organisations"
		},
		"hasOfferCatalog": {
			"@type": "OfferCatalog",
			"name": "Keynote Series",
			"itemListElement": [
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Brand Transformation Keynote" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Personal Branding Keynote" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Culture and Leadership Transformation Keynote" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Customer Experience Keynote" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Sales Keynote" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI and Digital Keynote" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Motivation Keynote" } }
			]
		}
	};
}

/**
 * Parse admin-pasted JSON-LD: raw JSON string or a full script tag wrapper.
 * Returns a parsed object or null if empty/invalid.
 */
export function parseStructuredDataSchema(raw) {
	if (!raw || typeof raw !== "string" || !raw.trim()) return null;

	let content = raw.trim();
	const typedScriptMatch = content.match(
		/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i
	);
	if (typedScriptMatch) {
		content = typedScriptMatch[1].trim();
	} else {
		const genericScriptMatch = content.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
		if (genericScriptMatch) content = genericScriptMatch[1].trim();
	}

	try {
		const parsed = JSON.parse(content);
		return parsed && typeof parsed === "object" ? parsed : null;
	} catch {
		return null;
	}
}

const SITE_ORIGIN = "https://jeromejoseph.com";

const HTML_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function htmlToPlainText(html) {
	return String(html ?? "")
		.replace(/<br\s*\/?>/gi, " ")
		.replace(/<\/(p|div|li|h[1-6])>/gi, " ")
		.replace(/<[^>]*>/g, "")
		.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
			const lower = entity.toLowerCase();
			if (lower.startsWith("#x")) return String.fromCodePoint(parseInt(lower.slice(2), 16));
			if (lower.startsWith("#")) return String.fromCodePoint(parseInt(lower.slice(1), 10));
			return HTML_ENTITIES[lower] ?? match;
		})
		.replace(/\s+/g, " ")
		.trim();
}

// Same rule as the <link rel="canonical"> built in app/root.jsx
export function buildCanonicalUrl(pathname) {
	let cleanPath = String(pathname || "/").toLowerCase().replace(/\/+/g, "/");
	if (cleanPath !== "/" && cleanPath.endsWith("/")) cleanPath = cleanPath.slice(0, -1);
	return `${SITE_ORIGIN}${cleanPath}`;
}

export function buildFaqSchema(faqs) {
	const mainEntity = (Array.isArray(faqs) ? faqs : [])
		.map((faq) => ({ question: htmlToPlainText(faq?.question), answer: htmlToPlainText(faq?.answer) }))
		.filter((faq) => faq.question && faq.answer)
		.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: { "@type": "Answer", text: faq.answer },
		}));
	if (!mainEntity.length) return null;
	return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity };
}

export function buildBreadcrumbSchema({ title, url }) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
			{ "@type": "ListItem", position: 2, name: title, item: url },
		],
	};
}

// generateWebsiteSchema() has no @id, so isPartOf is omitted
export function buildWebPageSchema({ title, description, url }) {
	return {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${url}#webpage`,
		name: title,
		...(description ? { description } : {}),
		url,
		about: { "@id": `${SITE_ORIGIN}/#person` },
		inLanguage: "en",
	};
}

// True if a parsed JSON-LD value (object, array or @graph) contains the given @type
export function schemaHasType(schema, type) {
	if (!schema || typeof schema !== "object") return false;
	if (Array.isArray(schema)) return schema.some((item) => schemaHasType(item, type));
	const types = Array.isArray(schema["@type"]) ? schema["@type"] : [schema["@type"]];
	if (types.includes(type)) return true;
	return Array.isArray(schema["@graph"]) && schema["@graph"].some((item) => schemaHasType(item, type));
}

const PERSON_ID = `${SITE_ORIGIN}/#person`;
const DEFAULT_AREA_SERVED = [
	{ "@type": "Country", name: "Singapore" },
	{ "@type": "Place", name: "Asia Pacific" },
	{ "@type": "Place", name: "Worldwide" },
];

// Place named in a landing page slug -> areaServed. Longer names first, so
// "southeast-asia" is matched before "asia".
const SLUG_AREAS = [
	["southeast-asia", "Place", "Southeast Asia"],
	["middle-east", "Place", "Middle East"],
	["saudi-arabia", "Country", "Saudi Arabia"],
	["south-korea", "Country", "South Korea"],
	["philippines", "Country", "Philippines"],
	["abu-dhabi", "City", "Abu Dhabi"],
	["hong-kong", "AdministrativeArea", "Hong Kong"],
	["singapore", "Country", "Singapore"],
	["indonesia", "Country", "Indonesia"],
	["australia", "Country", "Australia"],
	["malaysia", "Country", "Malaysia"],
	["maldives", "Country", "Maldives"],
	["thailand", "Country", "Thailand"],
	["vietnam", "Country", "Vietnam"],
	["bahrain", "Country", "Bahrain"],
	["europe", "Place", "Europe"],
	["dubai", "City", "Dubai"],
	["cairo", "City", "Cairo"],
	["egypt", "Country", "Egypt"],
	["india", "Country", "India"],
	["japan", "Country", "Japan"],
	["china", "Country", "China"],
	["qatar", "Country", "Qatar"],
	["oman", "Country", "Oman"],
	["asia", "Place", "Asia"],
	["uae", "Country", "United Arab Emirates"],
	["usa", "Country", "United States"],
	["uk", "Country", "United Kingdom"],
];

function slugHasWord(slug, word) {
	return `-${slug}-`.includes(`-${word}-`);
}

function serviceTypeFromSlug(slug) {
	const isAi = slugHasWord(slug, "ai");
	if (/speaker|keynote/.test(slug)) return isAi ? "AI Keynote Speaking" : "Keynote Speaking";
	if (/training|trainer|workshop/.test(slug)) {
		if (/sales|selling/.test(slug)) return isAi ? "AI Sales Training" : "Sales Training";
		if (isAi) return "AI Training";
		if (/personal-branding/.test(slug)) return "Personal Branding Training";
		return "Corporate Training";
	}
	if (/strategy/.test(slug)) return "Strategic Advisory";
	return null;
}

function areaServedFromSlug(slug) {
	const areas = SLUG_AREAS.filter(([word]) => slugHasWord(slug, word)).map(([, type, name]) => ({ "@type": type, name }));
	if (areas.some((area) => area.name === "Dubai")) areas.push({ "@type": "Country", name: "United Arab Emirates" });
	return areas.length ? areas : DEFAULT_AREA_SERVED;
}

// Service schema for a speaking or training page: what the service is, who provides it
// (the site-wide Person record) and where it is offered.
export function buildServiceSchema({ name, description, url, serviceType, areaServed }) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		"@id": `${url}#service`,
		name,
		serviceType,
		...(description ? { description } : {}),
		url,
		provider: { "@id": PERSON_ID },
		areaServed: areaServed || DEFAULT_AREA_SERVED,
	};
}

// Service schema for a CMS landing page, worked out from its slug. Returns null for pages
// that are not a service (for example "how-to-..." guides).
export function buildLandingServiceSchema({ slug, name, description, url }) {
	const cleanSlug = String(slug || "").toLowerCase().replace(/^\/+|\/+$/g, "");
	if (!cleanSlug || !name || cleanSlug.startsWith("how-to-")) return null;
	const serviceType = serviceTypeFromSlug(cleanSlug);
	if (!serviceType) return null;
	return buildServiceSchema({ name, description, url, serviceType, areaServed: areaServedFromSlug(cleanSlug) });
}
