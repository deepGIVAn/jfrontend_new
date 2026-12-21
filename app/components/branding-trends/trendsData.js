export const IMAGE_DIR = "/images/branding-trends";
export const FORM_ID = "get-the-report";
export const TRENDS_ID = "the-five-trends";

/** Set this to the report's PDF path (in /public) and the form will also download it after submit. */
export const REPORT_PDF = null;

export const INTRO_PHOTO = {
	name: "dr-jerome-joseph-global-branding-expert",
	widths: [800, 1400, 2200],
	ratio: [2200, 1340],
	alt: "Dr. Jerome Joseph, global branding expert, smiling on a blue stage during a keynote",
};

export const EVOLVE_PHOTO = {
	name: "dr-jerome-joseph-brand-trust-keynote",
	widths: [1000, 1800, 2782],
	ratio: [2782, 1564],
	alt: "Dr. Jerome Joseph on stage during a branding keynote, with the word Trust in red on the screen behind him",
};

export const TRENDS = [
	{
		id: "trend-01",
		number: "01",
		title: "The AI-Powered Brand",
		subtitle: "Winning in the Age of Intelligent Discovery",
		body: [
			"The way people discover brands is changing.",
			"Traditionally, businesses invested in search engines, advertising, websites and social media to attract attention. Today, AI-powered search engines, intelligent assistants and recommendation systems are increasingly influencing how people discover information, evaluate options and make purchasing decisions.",
		],
		opportunity: "Build a brand that is recognised, understood and recommended in an AI-driven world.",
		question:
			"If someone asks an AI assistant to recommend an expert or company in your industry, will your brand be part of the conversation?",
		photo: {
			name: "ai-powered-brand-discovery",
			widths: [800, 1280, 1920],
			ratio: [8, 5],
			alt: "Hands holding a glowing AI symbol, representing how AI-powered search discovers brands",
		},
	},
	{
		id: "trend-02",
		number: "02",
		title: "Human Meets Machine",
		subtitle: "The New Competitive Advantage in Branding",
		body: [
			"AI is transforming the way brands create content, communicate and operate. From generating marketing materials to analysing customer behaviour and personalising experiences, artificial intelligence is creating unprecedented opportunities for efficiency and innovation. But as AI-generated content becomes increasingly common, something else becomes more valuable: the human element.",
		],
		opportunity: "Differentiate your brand through the intelligent combination of AI, creativity and human connection.",
		question: "In a world where everyone has access to AI, what makes your brand uniquely human?",
		photo: {
			name: "human-meets-machine-ai-keynote-malaysia",
			widths: [800, 1280, 1920],
			alt: "Dr. Jerome Joseph on stage in Kuala Lumpur in front of an AI and human keynote screen",
		},
	},
	{
		id: "trend-03",
		number: "03",
		title: "Trust Is the New Brand Currency",
		subtitle: "From Brand Promises to Brand Proof",
		body: [
			"In an increasingly crowded and digitally connected marketplace, attention is easy to attract, but trust is difficult to earn. Consumers are exposed to more marketing messages, online reviews, AI-generated content and competing claims than ever before. As a result, they are becoming more discerning about which brands they believe and support.",
		],
		opportunity: "Build a brand that people do not simply recognise, but genuinely trust.",
		question: "Does your brand simply claim to be trustworthy, or does it consistently prove it?",
		photo: {
			name: "brand-trust-business-handshake",
			widths: [800, 1280, 1920],
			ratio: [8, 5],
			alt: "Business handshake representing brand trust, the new brand currency",
		},
	},
	{
		id: "trend-04",
		number: "04",
		title: "The Rise of Personal Brands",
		subtitle: "People Are the New Power Brands",
		body: [
			"In the future, corporate brands will continue to matter, but the people behind those brands will matter even more. Audiences increasingly want to know the individuals behind businesses, organisations and professional services.",
		],
		opportunity: "Transform your expertise, reputation and personal identity into a strategic professional asset.",
		question: "When people think about your industry, do they think about you?",
		photo: {
			name: "personal-brand-dr-jerome-joseph-stage",
			widths: [800, 1280, 1920],
			ratio: [8, 5],
			alt: "Dr. Jerome Joseph, personal branding expert, with open arms on stage at NHCCE 2024 in Kuala Lumpur",
		},
	},
	{
		id: "trend-05",
		number: "05",
		title: "Beyond Visibility",
		subtitle: "Building Communities, Relevance and Brand Influence",
		body: [
			"For years, brands have focused on gaining more followers, generating more impressions and reaching larger audiences. But visibility alone does not guarantee influence. The next evolution of branding is about creating meaningful relationships and communities around shared interests, values and experiences.",
		],
		opportunity: "Transform an audience into a community and visibility into meaningful influence.",
		question: "Are you simply building an audience, or are you building a community that believes in your brand?",
		photo: {
			name: "brand-visibility-community",
			widths: [800, 1280, 1920],
			ratio: [8, 5],
			alt: "People looking up at the word Visibility in a beam of light, representing brand visibility and community",
		},
	},
];

/** Photos on this page with their descriptions. Used by the page schema and the image sitemap. */
export const PAGE_IMAGES = [INTRO_PHOTO, ...TRENDS.map((trend) => trend.photo), EVOLVE_PHOTO].map((photo) => ({
	url: `https://jeromejoseph.com${IMAGE_DIR}/${photo.name}.webp`,
	caption: photo.alt,
}));

/* Event photos for the gallery: each one is from a real session. */
export const GALLERY = [
	{ name: "branding-keynote-vietnam-stage", caption: "Branding keynote in Vietnam", alt: "Dr. Jerome Joseph delivering a branding keynote on stage in Vietnam" },
	{ name: "ai-keynote-malaysia-aia-stage", caption: "AI keynote for AIA, Kuala Lumpur", alt: "Dr. Jerome Joseph on stage at an AIA event in Kuala Lumpur, Malaysia" },
	{ name: "branding-keynote-india-audience", caption: "Branding keynote in India", alt: "Dr. Jerome Joseph speaking to a business audience in India" },
	{ name: "ai-mastery-hospitality-maldives", caption: "AI Mastery for Hospitality Leaders, Maldives", alt: "Hospitality leaders in the Maldives taking part in Dr. Jerome Joseph's AI Mastery workshop" },
	{ name: "apss-convention-singapore-group", caption: "Host of APSS Convention 2026, Singapore", alt: "Dr. Jerome Joseph hosting APSS Convention 2026 at One Farrer Hotel, Singapore" },
	{ name: "branding-keynote-vietnam-audience", caption: "Brand storytelling keynote, Vietnam", alt: "Dr. Jerome Joseph presenting a brand storytelling keynote in Vietnam" },
	{ name: "ai-tools-workshop-malaysia-aia", caption: "AI tools workshop, Kuala Lumpur", alt: "Dr. Jerome Joseph presenting AI lead magnets to financial planners in Kuala Lumpur" },
	{ name: "leadership-keynote-india-stage", caption: "Leadership keynote in India", alt: "Dr. Jerome Joseph delivering a leadership keynote in India" },
	{ name: "hospitality-leaders-workshop-maldives", caption: "Workshop with hospitality leaders, Maldives", alt: "Hospitality leaders working on AI use cases in a Maldives workshop led by Dr. Jerome Joseph" },
	{ name: "apss-convention-singapore-host", caption: "APSS Convention 2026, Singapore", alt: "Dr. Jerome Joseph on stage at APSS Convention 2026 in Singapore" },
	{ name: "pdx-2026-penang-keynote", caption: "AI keynote at PDX 2026, Penang", alt: "Dr. Jerome Joseph delivering an AI keynote at PDX 2026, Setia SPICE Convention Centre, Penang" },
	{ name: "aia-participants-kuala-lumpur", caption: "Participants at an AIA session, Kuala Lumpur", alt: "Participants smiling during Dr. Jerome Joseph's session for AIA in Kuala Lumpur" },
];

/** Every photo on the page with its description: used by the page schema and the image sitemap. */
export const ALL_IMAGES = [
	...PAGE_IMAGES,
	...GALLERY.map((photo) => ({ url: `https://jeromejoseph.com${IMAGE_DIR}/${photo.name}.webp`, caption: photo.alt })),
];
export const SITEMAP_IMAGES = ALL_IMAGES.map((image) => image.url);

/* Questions people ask before they sign up. Plain text: the page and the FAQ schema share them. */
export const FAQS = [
	{
		question: "What will I learn from the 5 Branding Trends Report?",
		answer:
			"You'll see the five shifts changing branding right now: the AI-powered brand, human meets machine, trust as the new brand currency, the rise of personal brands and building communities beyond visibility. For each one you get the opportunity it creates and the big question to ask about your own brand.",
	},
	{
		question: "Who is this report for?",
		answer:
			"Business owners, entrepreneurs, CEOs, corporate leaders, professional speakers and ambitious professionals. If you want your personal or business brand to stay relevant, visible and ahead of the competition, it's written for you.",
	},
	{
		question: "Is the report really free?",
		answer:
			"Yes. The report is complimentary. Enter your name, email and company in the form above and it's sent straight to your inbox.",
	},
	{
		question: "I'm not in marketing. Is this still relevant to me?",
		answer:
			"Yes. Personal brands now matter as much as company brands, and people increasingly want to know the individuals behind a business. Whatever your role, the way you are discovered, trusted and remembered is your brand.",
	},
	{
		question: "Why should I act on these trends now?",
		answer:
			"AI assistants and recommendation systems are already shaping how people find and choose brands. Brands that adapt early are the ones recommended, trusted and remembered, while others have to catch up.",
	},
	{
		question: "Will I get spam after downloading?",
		answer:
			"No. You'll receive the report and relevant updates from Dr. Jerome Joseph, and you can unsubscribe from marketing emails at any time.",
	},
	{
		question: "Can Dr. Jerome Joseph speak about these trends at our event or train our team?",
		answer:
			"Yes. Dr. Jerome Joseph is an international keynote speaker and strategic brand advisor. He can turn these trends into a keynote for your event or a hands-on session for your team.",
	},
];
