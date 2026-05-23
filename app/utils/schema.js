export function generatePersonSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		"name": "Dr. Jerome Joseph",
		"jobTitle": "Branding Expert & Business Consultant",
		"description": "Author of 12 best-selling books, branding expert with 30 years of experience working with over 1,000 brands in 40 countries. Specializes in AI-driven solutions in branding, sales, and marketing.",
		"url": "https://jeromejoseph.com",
		"image": "https://jeromejoseph.com/images/jerome-joseph.jpg", // Update with actual image URL
		"sameAs": [
			// Add your social media profiles here
			"https://linkedin.com/in/jeromejoseph",
			"https://twitter.com/jeromejoseph"
		],
		"knowsAbout": [
			"Branding",
			"Marketing Strategy", 
			"Sales Training",
			"Artificial Intelligence",
			"Business Consulting",
			"Leadership Development",
			"Digital Marketing"
		],
		"hasOccupation": {
			"@type": "Occupation",
			"name": "Business Consultant",
			"occupationLocation": {
				"@type": "Place",
				"name": "Global"
			},
			"skills": [
				"Brand Strategy",
				"AI Implementation",
				"Sales Training",
				"Digital Marketing",
				"Leadership Coaching"
			]
		},
		"alumniOf": {
			"@type": "EducationalOrganization",
			"name": "Doctoral Program" // Update with actual university
		},
		"award": [
			"12 Best-selling Books Author",
			"Former CEO of Publicly-listed Agency"
		]
	};
}

export function generateOrganizationSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "ProfessionalService",
		"name": "Jerome Joseph Consulting",
		"description": "Expert branding, marketing, and AI consulting services with over 30 years of experience across 1,000+ brands in 40 countries.",
		"url": "https://jeromejoseph.com",
		"founder": {
			"@type": "Person",
			"name": "Dr. Jerome Joseph"
		},
		"serviceType": [
			"Branding Consultation",
			"Marketing Strategy",
			"AI Implementation",
			"Sales Training",
			"Leadership Development",
			"Digital Marketing"
		],
		"areaServed": {
			"@type": "Place",
			"name": "Worldwide"
		},
		"hasOfferCatalog": {
			"@type": "OfferCatalog",
			"name": "Consulting Services",
			"itemListElement": [
				{
					"@type": "Offer",
					"itemOffered": {
						"@type": "Service",
						"name": "Branding Workshop",
						"description": "Comprehensive branding strategy and implementation workshop"
					}
				},
				{
					"@type": "Offer",
					"itemOffered": {
						"@type": "Service",
						"name": "AI and Sales Training",
						"description": "Cutting-edge AI-driven sales and marketing training programs"
					}
				},
				{
					"@type": "Offer",
					"itemOffered": {
						"@type": "Service",
						"name": "Digital Marketing Masterclass",
						"description": "Advanced digital marketing strategies and implementation"
					}
				}
			]
		}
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
		"description": description || `One of 12 best-selling books by Dr. Jerome Joseph on branding and business strategy.`,
		"genre": ["Business", "Marketing", "Branding"],
		"inLanguage": "en",
		"publisher": {
			"@type": "Organization",
			"name": "Jerome Joseph Publications" // Update with actual publisher
		}
	};
}

export function generateTestimonialSchema(testimonials) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		"name": "Jerome Joseph Consulting Services",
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
		"name": "Dr. Jerome Joseph - Official Website",
		"url": "https://jeromejoseph.com",
		"description": "Official website of Dr. Jerome Joseph - Branding Expert, Business Consultant, and Author of 12 best-selling books",
		"author": {
			"@type": "Person",
			"name": "Dr. Jerome Joseph"
		},
		"potentialAction": {
			"@type": "SearchAction",
			"target": "https://jeromejoseph.com/search?q={search_term_string}",
			"query-input": "required name=search_term_string"
		}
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
					"text": "Dr. Jerome Joseph combines over 30 years of experience, authorship of 12 best-selling books, and proven impact in branding, leadership, culture and AI innovation. He delivers inspiring, actionable keynotes that elevate brands and audiences in Singapore and globally."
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
				"name": "Are there AI courses for beginners available through Jerome Joseph's academy?",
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

// Generate review/product schema
export function generateReviewSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Product",
		"name": "Dr. Jerome Joseph - AI Keynote Speaker in Singapore",
		"image": "https://jeromejoseph.com/images/logo.png",
		"description": "Dr. Jerome Joseph is a globally recognized AI Keynote Speaker, corporate trainer, and branding expert in Singapore. He delivers impactful keynotes on AI, personal branding, leadership, and innovation.",
		"brand": {
			"@type": "Person",
			"name": "Dr. Jerome Joseph"
		},
		"aggregateRating": {
			"@type": "AggregateRating",
			"ratingValue": "4.9",
			"reviewCount": "245"
		},
		"review": [
			{
				"@type": "Review",
				"author": {
					"@type": "Person",
					"name": "Sarah Tan"
				},
				"datePublished": "2025-09-20",
				"reviewBody": "Dr. Jerome Joseph delivered an outstanding keynote on AI in Branding. His energy, insights, and practical strategies inspired our entire leadership team. One of the best AI keynote speakers in Singapore!",
				"name": "Inspirational AI Keynote Speaker",
				"reviewRating": {
					"@type": "Rating",
					"ratingValue": "5",
					"bestRating": "5"
				}
			},
			{
				"@type": "Review",
				"author": {
					"@type": "Person",
					"name": "Michael Lee"
				},
				"datePublished": "2025-08-15",
				"reviewBody": "We engaged Dr. Jerome Joseph for AI training in Singapore and the session exceeded expectations. The content was engaging, easy to apply, and tailored to our corporate needs. Highly recommend him for AI and branding training.",
				"name": "AI Training Singapore Excellence",
				"reviewRating": {
					"@type": "Rating",
					"ratingValue": "5",
					"bestRating": "5"
				}
			},
			{
				"@type": "Review",
				"author": {
					"@type": "Person",
					"name": "Priya Nair"
				},
				"datePublished": "2025-07-05",
				"reviewBody": "Jerome's keynote on personal branding and leadership was powerful. His storytelling and real-world strategies make him one of the top motivational and inspirational speakers in Singapore.",
				"name": "Powerful Keynote on Branding & Leadership",
				"reviewRating": {
					"@type": "Rating",
					"ratingValue": "5",
					"bestRating": "5"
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
		"address": {
			"@type": "PostalAddress",
			"streetAddress": "Pacific Tech Centre",
			"addressLocality": "Singapore",
			"postalCode": "159303",
			"addressCountry": "SG"
		},
		"geo": {
			"@type": "GeoCoordinates",
			"latitude": "1.2830",
			"longitude": "103.8510"
		},
		"telephone": "+65-9271-6973",
		"priceRange": "$$",
		"openingHours": "Mo-Fr 09:00-18:00",
		"sameAs": [
			"https://www.linkedin.com/in/jeromebrandguru",
			"https://www.facebook.com/jeromejoseph",
			"https://www.instagram.com/jeromebrandguy",
		],
		"knowsAbout": [
			"AI Keynote Speaker in Singapore",
			"AI Training Singapore",
			"Corporate Trainer Singapore",
			"Personal Branding Coaching",
			"AI in Branding",
			"Motivational and Inspirational Speakers",
			"Leadership Keynote Speaker",
			"AI Innovation Speaker Singapore"
		]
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