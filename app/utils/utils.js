export const BlogCategories = [
	{ name: "Personal Branding", value: "personal_branding" },
	{ name: "Brand Strategy", value: "brand_strategy" },
	{ name: "AI and Branding", value: "ai_and_branding" },
	{ name: "Keynote Speaking", value: "keynote_speaking" },
	{ name: "Corporate Training", value: "corporate_training" },
	{ name: "Sales", value: "sales" },
	{ name: "Leadership", value: "leadership" },
	{ name: "Marketing", value: "marketing" },
	{ name: "Customer Experience", value: "customer_experience" },
	{ name: "Case Studies", value: "case_studies" },
];

export const GSABlogCategories = [
	{ name: "Sales Training & Development", value: "sales_training_development" },
	{ name: "Sales Skills & Techniques", value: "sales_skills_techniques" },
	{ name: "AI in Sales & Future of Selling", value: "ai_in_sales_future_of_selling" },
	{ name: "Sales Leadership & Management", value: "sales_leadership_management" },
	{ name: "Sales Prospecting & Lead Generation", value: "sales_prospecting_lead_generation" },
	{ name: "Sales Negotiation & Closing", value: "sales_negotiation_closing" },
	{ name: "B2B & Consultative Selling", value: "b2b_consultative_selling" },
	{ name: "Sales Coaching & Performance", value: "sales_coaching_performance" },
	{ name: "Strategic Account Management", value: "strategic_account_management" },
	{ name: "Sales Strategy & Revenue Growth", value: "sales_strategy_revenue_growth" },
	{ name: "Sales Communication & Influence", value: "sales_communication_influence" },
	{ name: "Sales Psychology & Buyer Behaviour", value: "sales_psychology_buyer_behaviour" },
	{ name: "Sales Technology, CRM & Automation", value: "sales_technology_crm_automation" },
	{ name: "Social Selling & Personal Branding", value: "social_selling_personal_branding" },
	{ name: "Industry-Specific Sales Strategies", value: "industry_specific_sales_strategies" },
	{ name: "Customer Retention & Account Growth", value: "customer_retention_account_growth" },
];

export const STSBlogCategories = GSABlogCategories;

export const GBABlogCategories = [
	{ name: "Corporate Training", value: "corporate_training" },
	{ name: "Brand & Marketing Transformation", value: "brand_marketing_transformation" },
	{ name: "AI & Digital Transformation", value: "ai_digital_transformation" },
	{ name: "Sales Transformation", value: "sales_transformation" },
	{ name: "Leadership Transformation", value: "leadership_transformation" },
	{ name: "Branded Culture Transformation", value: "branded_culture_transformation" },
	{ name: "Customer Experience Transformation", value: "customer_experience_transformation" },
	{ name: "Personal Branding Transformation", value: "personal_branding_transformation" },
	{ name: "Business Growth & Strategy", value: "business_growth_strategy" },
	{ name: "Other", value: "other" },
];

const ALL_CATEGORY_MAP = {
	personal_branding: "Personal Branding",
	brand_strategy: "Brand Strategy",
	ai_and_branding: "AI and Branding",
	keynote_speaking: "Keynote Speaking",
	corporate_training: "Corporate Training",
	sales: "Sales",
	leadership: "Leadership",
	marketing: "Marketing",
	customer_experience: "Customer Experience",
	case_studies: "Case Studies",
	brand_marketing_transformation: "Brand & Marketing Transformation",
	ai_digital_transformation: "AI & Digital Transformation",
	sales_transformation: "Sales Transformation",
	leadership_transformation: "Leadership Transformation",
	branded_culture_transformation: "Branded Culture Transformation",
	customer_experience_transformation: "Customer Experience Transformation",
	personal_branding_transformation: "Personal Branding Transformation",
	business_growth_strategy: "Business Growth & Strategy",
	other: "Other",
	future_of_selling: "Future of Selling",
	ai_for_sales: "AI for Sales",
	sales_excellence: "Sales Excellence",
	sales_leadership: "Sales Leadership",
	sales_training_development: "Sales Training & Development",
	sales_skills_techniques: "Sales Skills & Techniques",
	ai_in_sales_future_of_selling: "AI in Sales & Future of Selling",
	sales_leadership_management: "Sales Leadership & Management",
	sales_prospecting_lead_generation: "Sales Prospecting & Lead Generation",
	sales_negotiation_closing: "Sales Negotiation & Closing",
	b2b_consultative_selling: "B2B & Consultative Selling",
	sales_coaching_performance: "Sales Coaching & Performance",
	strategic_account_management: "Strategic Account Management",
	sales_strategy_revenue_growth: "Sales Strategy & Revenue Growth",
	sales_communication_influence: "Sales Communication & Influence",
	sales_psychology_buyer_behaviour: "Sales Psychology & Buyer Behaviour",
	sales_technology_crm_automation: "Sales Technology, CRM & Automation",
	social_selling_personal_branding: "Social Selling & Personal Branding",
	industry_specific_sales_strategies: "Industry-Specific Sales Strategies",
	customer_retention_account_growth: "Customer Retention & Account Growth",
	// Legacy / content variants
	internal_brand: "Internal Brand",
	brand_customer_experience: "Brand & Customer Experience",
	sales_marketing: "Sales & Marketing",
	brand_transformation: "Brand Transformation",
	sales_transformation_series: "Sales Transformation",
	leadership_transformation_series: "Leadership Transformation",
	culture_transformation_series: "Culture Transformation",
	motivation_personal_development_series: "Motivation & Personal Development",
	customer_experience_series: "Customer Experience",
	personal_branding_series: "Personal Branding",
};

export function formatCategoryName(category) {
	if (!category || typeof category !== "string") return "";
	const trimmed = category.trim();
	if (!trimmed) return "";

	const directMatch = ALL_CATEGORY_MAP[trimmed] || ALL_CATEGORY_MAP[trimmed.toLowerCase()];
	if (directMatch) return directMatch;

	return trimmed
		.replace(/[_-]+/g, " ")
		.split(" ")
		.filter(Boolean)
		.map((word) => {
			const lower = word.toLowerCase();
			if (lower === "ai") return "AI";
			if (lower === "and") return "and";
			return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
		})
		.join(" ");
}

export const FaqPages = [
	{name: "Contact us", value: "contact"},
	{name: "Meeting Planners", value: "meetingplanners"},
]

export const TestiPages = [
	{ value: "homepage", label: "Home" },
	{ value: "personalbrandpage", label: "Personal Branding Coaching" },
	{ value: "strategicadvisory", label: "Strategic Advisory" },
]