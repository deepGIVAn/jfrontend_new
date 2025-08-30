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