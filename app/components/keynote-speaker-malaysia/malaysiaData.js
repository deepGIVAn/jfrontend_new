/** All copy for /best-keynote-speaker-in-malaysia. The FAQs also feed the FAQPage schema. */

export const IMAGE_DIR = "/images/keynote-speaker-malaysia";

export const CLIENT_LOGOS = [
	["1_m", "KFC logo"],
	["2_m", "Citibank logo"],
	["3_m", "Novo Nordisk logo"],
	["4_m", "OCBC Bank logo"],
	["5_m", "PacificLight logo"],
	["6_m", "Pfizer logo"],
	["7_m", "Prudential logo"],
	["8_m", "QIAGEN logo"],
	["9_m", "The Ritz-Carlton logo"],
	["10_m", "SABIC logo"],
	["11_m", "SAP logo"],
	["12_m", "Sentosa logo"],
	["13_m", "Singapore Airlines logo"],
	["14_m", "Singapore Post logo"],
	["15_m", "Singtel logo"],
	["16_m", "SP Group logo"],
	["17_m", "Standard Chartered logo"],
	["18_m", "TikTok logo"],
	["19_m", "Fuji Xerox logo"],
	["20_m", "Great Eastern logo"],
	["21_m", "GuocoLand logo"],
	["22_m", "Heineken logo"],
	["23_m", "Hologic logo"],
	["24_m", "Honda logo"],
	["25_m", "HSBC logo"],
	["26_m", "Human Capital Leadership Institute logo"],
	["27_m", "Lazada logo"],
	["28_m", "Lexus logo"],
	["29_m", "Manulife logo"],
	["30_m", "Marriott logo"],
	["31_m", "Master Builders Solutions logo"],
	["32_m", "Mercedes-Benz logo"],
	["33_m", "NEA logo"],
	["34_m", "Nike logo"],
	["35_m", "Astellas logo"],
	["36_m", "Baker Hughes logo"],
	["37_m", "BASF logo"],
	["38_m", "Changi Airport Singapore logo"],
	["39_m", "Civil Service College logo"],
	["40_m", "DBS Bank logo"],
	["41_m", "Dell Technologies logo"],
	["42_m", "DHL Express logo"],
	["43_m", "ExxonMobil logo"],
	["44_m", "AIA logo"],
	["45_m", "APB Singapore logo"],
];

export const EVENT_WIDTHS = [480, 960, 1600];

export const RECENT_EVENTS = [
	{
		id: "pdx-2026-penang",
		ray: "#564FFD",
		title: "AI keynote, PDX 2026, Penang",
		facts: ["500 business people", "Setia SPICE Convention Centre", "15–16 July 2026"],
		text: "At the Penang Digitalisation-AI Conference & Exhibition, Dr. Jerome introduced AI through everyday business uses. He covered AI agents, AI-powered marketing and how AI is changing the way customers search. He also joined a seated discussion in front of a live audience.",
		logo: { src: `${IMAGE_DIR}/logos/pdx.webp`, alt: "PDX 2026 Penang, Malaysia logo", className: "h-7 md:h-8" },
		photos: [
			{ name: "malaysia-opening-pdx-2026", alt: "AI keynote speaker Dr. Jerome Joseph raises his hand on stage at PDX 2026 in Penang, Malaysia" },
			{ name: "malaysia-pointing-pdx-2026", alt: "Dr. Jerome Joseph gives an AI keynote beside the PDX 2026 banner in Penang, Malaysia" },
			{ name: "malaysia-banner-pdx-2026", alt: "Keynote speaker Dr. Jerome Joseph speaks at Setia SPICE Convention Centre in Penang, Malaysia" },
			{ name: "malaysia-audience-questions-penang", alt: "Audience members raise their hands during a discussion with Dr. Jerome Joseph in Penang, Malaysia" },
		],
	},
	{
		id: "aia-kuala-lumpur",
		ray: "#F75E5E",
		title: "Sales and marketing programme, AIA, Kuala Lumpur",
		facts: ["Financial planners"],
		text: "This session helped financial planners strengthen their personal brands, explain their value clearly and build client relationships on trust. One practical segment showed 16 lead magnets that planners can create with AI, from checklists to calculators.",
		logo: { src: "/images/ai-training/aia_red.svg", alt: "AIA logo, client in Malaysia", className: "h-12 md:h-14" },
		photos: [
			{ name: "malaysia-ai-and-human-aia", alt: "Dr. Jerome Joseph speaks about AI and people to AIA financial planners in Malaysia", position: "12% center" },
			{ name: "malaysia-aia-stage", alt: "Sales keynote speaker Dr. Jerome Joseph on stage at the AIA event in Malaysia", position: "84% center" },
			{ name: "malaysia-participants-aia", alt: "Participants laugh during an activity at the AIA training session in Malaysia", position: "45% center" },
		],
	},
	{
		id: "brand-mastery-malaysia",
		ray: "#F2B200",
		title: "Brand Mastery, Malaysia",
		facts: ["60 participants"],
		text: "A personal branding programme for professionals who want to build credibility, stand out in a competitive market and grow their influence.",
		logo: { src: "/svg/personal_brand.svg", alt: "Personal branding programme in Malaysia icon", className: "h-11 md:h-12" },
		photos: [
			{ name: "malaysia-keynote-pdx-2026", alt: "Branding keynote speaker Dr. Jerome Joseph makes a point on stage in Malaysia", position: "58% center" },
		],
	},
];

const card = (slug, widths = [480, 800]) => ({ name: slug, widths });

/* Know More text: the original Malaysia page copy, unchanged. */
export const KEYNOTES = [
	{
		title: "The Brand Playbook",
		summary: "Practical strategies for brands that need to stand out in a crowded market.",
		image: card("keynote-the-brand-playbook"),
		subtitle: "Game-Changing Strategies and Ideas to Win in the Marketplace",
		synopsis: [
			"In the rapidly evolving world of branding across Malaysia, having a strong and future-ready strategy is essential for standing out and achieving sustainable growth. Inspired by Dr. Jerome Joseph’s bestselling book “The Brand Playbook: 88 Game-Changing Strategies and Ideas to Win in the Marketplace,” this keynote, delivered by one of the best keynote speakers in Malaysia, offers a powerful deep dive into proven strategies used by top global brands. A prime example is Apple, which has mastered the art of brand differentiation, customer loyalty, and iconic market positioning.",
			"Through this program, you will discover how to apply similar strategies to elevate your brand’s presence, build trust, and accelerate growth within the Malaysian market. As a leading AI innovation speaker in Malaysia, Dr. Jerome blends timeless branding frameworks with cutting-edge AI insights to help organisations stay ahead in an increasingly competitive landscape. He shares practical and actionable methods to differentiate your brand, connect more deeply with customers, and create memorable brand experiences. This further strengthens his reputation as the top AI and branding keynote speaker for conferences and corporate events across Malaysia.",
		],
		outcomes: [
			"Develop comprehensive branding strategies that set your brand apart.",
			"Enhance brand credibility and trust among your target audience.",
			"Implement customer-centric approaches to foster deep connections.",
			"Create memorable and impactful brand experiences.",
			"Drive significant growth and achieve market dominance through innovative techniques.",
		],
		idealFor: [
			"Business Leaders: Seeking to drive brand success through innovative strategies.",
			"Brand Managers: Looking to build a strong, differentiated market presence.",
			"Entrepreneurs: Aiming to elevate their brand and connect deeply with customers.",
			"Marketing Professionals: Wanting to stay ahead of market trends and leverage cutting-edge branding techniques.",
		],
	},
	{
		title: "AI Driven Personal Branding",
		summary: "How professionals can use AI to become more visible without losing their own voice.",
		image: card("keynote-ai-driven-personal-branding"),
		subtitle: "Leveraging AI to Drive Your Personal Brand",
		synopsis: [
			"In today’s digital age, leveraging AI for personal branding is one of the most powerful ways to stand out and accelerate success, especially in the fast-growing Malaysian market. The AI-Driven Personal Branding program shows you how to use AI tools to enhance, strengthen, and scale your personal brand. Inspired by global influencers like Gary Vaynerchuk, who uses AI to analyze trends, personalize content, and deepen audience engagement, this keynote, delivered by a leading keynote speaker and trainer in Malaysia, provides a clear and practical roadmap for integrating AI into your personal branding strategy.",
			"Gary Vee’s ability to use data-driven insights to fuel rapid brand growth demonstrates the true potential of AI in shaping modern personal branding. In this session, Dr. Jerome Joseph, one of the most respected AI innovation and motivational speakers in Malaysia, guides you through actionable steps to implement AI tools, optimize your digital presence, understand audience behaviour, and create personalised experiences that resonate with Malaysian audiences and beyond.",
			"By the end of this keynote, you will be equipped with the knowledge, tools, and confidence to use AI technology effectively. This allows you to elevate your personal brand, increase influence, and achieve long-term, sustainable success in Malaysia’s competitive digital landscape.",
		],
		outcomes: [
			"Implement AI tools to enhance your personal brand.",
			"Personalize content and experiences with AI-driven insights.",
			"Optimize your digital presence using AI analytics.",
			"Leverage AI to analyze trends and inform your branding strategy.",
			"Achieve sustained success by integrating AI into personal branding.",
		],
		idealFor: [
			"Professionals: Looking to build and enhance their personal brand using AI.",
			"Entrepreneurs: Aiming to establish a strong, unique brand identity with AI.",
			"Leaders: Seeking to leverage AI for greater influence and personal branding.",
			"Marketing Professionals: Wanting to apply AI-driven strategies for career advancement.",
		],
	},
	{
		title: "Purpose Driven Leadership",
		summary: "How leaders connect brand purpose with the way people work every day.",
		image: card("keynote-purpose-driven-leadership"),
		subtitle: "Aligning Leadership with Brand Purpose for Lasting Impact",
		synopsis: [
			"In today’s rapidly evolving Malaysian business landscape, leaders who connect their leadership approach with a clear and compelling brand purpose create deeper impact and long-term success. The Purpose-Driven Leadership program is designed to help leaders inspire their teams, strengthen cultural alignment, and anchor decisions around a meaningful mission. Inspired by Patagonia, a global example of purpose-led leadership that seamlessly integrates environmental responsibility into its business model, this keynote, delivered by a leading keynote speaker and trainer in Malaysia, provides practical and actionable strategies for aligning leadership behaviour with brand purpose.",
			"Patagonia’s strong commitment to sustainability sets the benchmark for organisations seeking to lead with intention and integrity. In this session, Dr. Jerome Joseph, widely recognised as one of the most powerful AI motivational speakers in Malaysia, guides you through proven frameworks to embed purpose into your leadership style, build a culture that reflects your brand values, and drive meaningful organisational outcomes.",
			"This program equips you with the tools to lead authentically, engage your team more deeply, and create a lasting legacy. By the end of the keynote, you will understand how to inspire your people, align leadership with brand purpose, and achieve sustainable, long-term success across diverse Malaysian industries and markets.",
		],
		outcomes: [
			"Align leadership practices with your brand's purpose.",
			"Lead with authenticity and inspire your team.",
			"Foster a culture that resonates with your brand values.",
			"Drive impactful results through purpose-driven leadership.",
			"Create a lasting legacy by integrating purpose into your leadership.",
		],
		idealFor: [
			"Business Leaders: Looking to align their leadership with their brand purpose.",
			"HR Professionals: Aiming to foster a purpose-driven organizational culture.",
			"Brand Managers: Seeking to integrate brand values into leadership practices.",
			"Team Leaders: Wanting to inspire their teams through purpose-driven leadership.",
		],
	},
	{
		title: "Future of Selling",
		summary: "What changes when buyers are better informed and technology is part of every sale.",
		image: card("keynote-future-of-selling"),
		subtitle: "Mastering the New Rules of Sales in a Disruptive World",
		synopsis: [
			"In today’s ever-changing sales landscape across Malaysia, adapting to new rules, technologies, and customer expectations is essential for long-term success. The Future of Selling program equips leaders and teams with the strategies needed to excel in a disruptive and fast-paced market. Drawing insights from innovative companies like Amazon, which has transformed global retail through personalised customer experiences, data-driven decisions, and advanced technology, this keynote, delivered by a top keynote speaker and corporate trainer in Malaysia, provides a clear and proven roadmap for staying ahead of the competition.",
			"Under the guidance of Dr. Jerome Joseph, widely recognised as one of Malaysia’s leading AI innovation speakers and AI motivational speakers, this session shows you how to leverage technology, customer insights, AI tools, and emerging trends to navigate the complexities of modern sales. Participants learn how to build smarter sales strategies, enhance customer engagement, and achieve sustainable success in Malaysia’s highly competitive business environment.",
		],
		outcomes: [
			"Understand and implement the latest trends and techniques in sales.",
			"Leverage digital tools and technology to enhance sales performance.",
			"Analyze and adapt to changing consumer behavior.",
			"Develop strategies to stay competitive in a disruptive market.",
			"Transform your sales approach to achieve remarkable results.",
		],
		idealFor: [
			"Sales Executives: Looking to stay ahead with innovative sales strategies.",
			"Business Development Managers: Aiming to enhance their sales techniques and performance.",
			"Marketing Professionals: Seeking to understand and adapt to modern sales trends.",
			"Entrepreneurs: Wanting to leverage new sales techniques to grow their business.",
		],
	},
	{
		title: "Your Brand Legacy",
		summary: "How to build a reputation people remember after the meeting, the role or the career.",
		image: card("keynote-your-brand-legacy"),
		subtitle: "Creating a Brand That You Are Remembered For",
		synopsis: [
			"In an era where brands rise and disappear quickly, establishing a legacy that lasts is the true mark of long-term success. The Your Brand Legacy program helps you build a lasting brand by defining and communicating your unique value with clarity and authenticity. Inspired by iconic brands like Nike, which has consistently expressed its values, vision, and purpose to build a global movement, this keynote, delivered by a leading keynote speaker and trainer in Malaysia, equips you with the tools needed to ensure your brand is remembered for years to come. Nike’s focus on innovation, performance, and inspiration sets a powerful standard for creating a meaningful brand legacy.",
			"In this session, Dr. Jerome Joseph, widely recognised as a top AI innovation speaker in Malaysia, guides you through the process of building a brand that truly reflects your values and long-term vision. You will learn how to define your brand’s unique essence, communicate it with impact, and build emotional connection with your audience. This program outlines the essential steps for creating long-term influence and ensuring your brand remains respected, influential, and cherished within the Malaysian market.",
		],
		outcomes: [
			"Define and articulate your brand's unique value and vision.",
			"Communicate your brand values effectively to build trust and loyalty.",
			"Create a brand strategy that ensures long-term impact and relevance.",
			"Build a lasting emotional connection with your audience.",
			"Foster a legacy that reflects your brand's values and achievements.",
		],
		idealFor: [
			"Business Leaders: Looking to build a lasting brand legacy.",
			"Brand Managers: Aiming to ensure their brand remains relevant and impactful.",
			"Entrepreneurs: Seeking to define and communicate their unique value.",
			"Marketing Professionals: Wanting to create a lasting impact through effective brand communication.",
		],
	},
	{
		title: "Sales Mastery Playbook",
		summary: "A clear system for building trust, winning clients and closing deals in the age of AI.",
		image: card("keynote-sales-mastery-playbook", [480, 640]),
		subtitle: "The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI.",
		synopsis: [
			"The Sales Mastery Playbook™ – The Ultimate System to Build Your Brand, Win Clients and Close Deals in the Age of AI is a game-changing program designed for the modern sales professional in Malaysia’s fast-evolving business landscape. In today’s AI-driven environment, buyers are smarter, more skeptical, and expect greater value, which means traditional sales methods are no longer enough. This program bridges the gap between timeless sales principles and advanced AI-powered strategies and is led by one of the most respected AI innovation speakers in Malaysia.",
			"Built on Dr. Jerome Joseph’s 30 years of global experience in sales, branding, and leadership, this system helps participants build a personal brand that commands attention, builds trust, and accelerates sales outcomes. As a highly sought-after keynote speaker and trainer in Malaysia, Jerome combines branding mastery with deep AI insights to transform how professionals sell. The focus is not only on closing deals but also on building long-term relationships, mastering value-driven conversations, and using technology to sell smarter and more effectively.",
			"This program blends practical frameworks with proven strategies in personal branding, lead generation, AI-driven selling, and key account management. As a leading AI motivational speaker in Malaysia, Dr. Jerome guides participants through a transformation journey that shifts them from transactional sellers to trusted advisors who clients respect, remember, and return to.",
			"Whether you are an entrepreneur, sales professional, or business leader, this system equips you with the tools to build a standout sales brand, attract high-value clients, and drive sustainable growth in the digital era. It is a proven, actionable playbook for anyone ready to elevate their sales performance with advanced AI training programs in Malaysia, supported by one of the best AI and sales keynote speakers in the region.",
		],
		outcomes: [
			"Build a personal sales brand that attracts, engages, and converts high-value clients.",
			"Master modern lead generation strategies powered by AI and automation.",
			"Adopt consultative selling techniques that build trust and drive customer loyalty.",
			"Close more deals with a proven, repeatable sales system rooted in psychology and technology.",
			"Develop scalable, future-proof sales strategies that drive long-term revenue growth.",
		],
		idealFor: [
			"Business Leaders: Looking to improve team sales outcomes through modern, client-focused strategies.",
			"Entrepreneurs: Eager to build strong, value-driven customer relationships and scale through effective key account management and sales performance.",
		],
	},
	{
		title: "The Brand Champion Mindset",
		summary: "How employees become the people who bring your brand to life.",
		image: card("keynote-brand-champion-mindset"),
		subtitle: "Inspiring Employees to Embody and Champion the Brand",
		synopsis: [
			"Creating a brand that employees genuinely believe in, support, and advocate for is essential for long-term organisational success, especially in diverse and fast-growing markets across Malaysia. The Brand Champion Mindset program is designed to inspire employees to embody your brand and become passionate internal advocates. Drawing inspiration from Southwest Airlines, known for its outstanding employee engagement and brand loyalty, this keynote, delivered by a leading keynote speaker and trainer in Malaysia, provides practical and actionable strategies to build a brand champion mindset within your team.",
			"Southwest Airlines’ commitment to a positive culture and employee empowerment shows how a united workforce can elevate a brand from the inside out. In this session, Dr. Jerome Joseph, a respected corporate trainer and AI motivational speaker in Malaysia, guides you through proven frameworks that strengthen employee motivation, deepen brand alignment, and build a unified organisational identity based on purpose and shared values.",
			"This program covers essential steps to align your team’s beliefs with your brand promise, encourage genuine brand advocacy, and enhance internal culture. By the end of the session, you will have the tools and strategies needed to inspire employees to truly live and breathe your brand, supported by Jerome’s powerful branding, leadership, and AI-enabled training programs across Malaysia.",
		],
		outcomes: [
			"Foster a brand champion mindset within your team.",
			"Enhance employee motivation and engagement.",
			"Create a strong, unified brand identity.",
			"Align your team's values with your brand.",
			"Encourage brand advocacy and loyalty among employees.",
		],
		idealFor: [
			"Business Leaders: Looking to build a strong internal culture and brand identity.",
			"HR Professionals: Aiming to enhance employee engagement and motivation.",
			"Brand Managers: Seeking to align internal culture with brand values.",
			"Team Leaders: Wanting to empower their teams and foster brand advocacy.",
		],
	},
	{
		title: "Unbreakable Branding",
		summary: "How to use the strength of your personal brand to keep moving forward.",
		image: card("keynote-unbreakable-branding"),
		subtitle: "Harnessing Your Personal Brand Power to Achieve Success",
		synopsis: [
			"In an increasingly competitive landscape across Malaysia, your personal brand has become one of your most valuable assets and a powerful differentiator that can elevate your career and expand your influence. The Unbreakable Branding program helps you uncover, shape, and amplify your unique identity using proven strategies that highlight your strengths, values, and authentic voice. Inspired by icons like Oprah Winfrey, whose personal brand is built on authenticity, resilience, and meaningful connection, this keynote guides you in defining and expressing the qualities that make you truly distinctive.",
			"Just as Oprah stayed true to her purpose while growing her global influence, Dr. Jerome Joseph, a leading keynote speaker and trainer in Malaysia, global branding expert, and one of the region’s top AI keynote and leadership speakers, provides practical frameworks and actionable tools to strengthen your personal brand. He blends deep branding expertise with cutting-edge insights from AI innovation to help professionals future-proof their presence in a fast-changing digital world.",
			"This program equips you with the skills to stand out confidently, build credibility, and create long-term impact in your field. Ideal for professionals seeking growth through advanced branding mastery and AI-driven training programs in Malaysia, Unbreakable Branding positions you for lasting success in an AI-powered era.",
		],
		outcomes: [
			"Identify and articulate your unique strengths and qualities.",
			"Develop strategies to amplify your personal brand effectively.",
			"Build credibility and trust with your audience.",
			"Enhance your visibility and influence in your field.",
			"Position yourself for career growth and long-term success.",
		],
		idealFor: [
			"Professionals: Looking to build and enhance their personal brand.",
			"Entrepreneurs: Aiming to establish a strong, unique brand identity.",
			"Leaders: Seeking to leverage their personal brand for greater influence.",
			"Marketing Professionals: Wanting to apply personal branding strategies for career advancement.",
		],
	},
];

export const MASTERCLASSES = [
	{
		title: "Digital Branding Masterclass",
		summary: "Build a strong brand for customers who meet you online first.",
		image: card("masterclass-digital-branding"),
		subtitle: "Building Strong Brands in a Digital-First AI World",
		synopsis: [
			"In today’s fast-paced digital world, mastering digital branding is essential for standing out and engaging audiences across Malaysia. The Digital Branding Masterclass provides advanced strategies and practical insights to strengthen your online presence and create a powerful, lasting digital impact. Inspired by global brands like Starbucks, known for its cohesive, immersive, and highly personalised online experience, this program highlights the techniques that make digital branding truly effective. Starbucks’ ability to engage millions through innovative content and customer-focused digital campaigns serves as a benchmark for modern digital excellence.",
			"Guided by Dr. Jerome Joseph, a leading keynote speaker and trainer in Malaysia, global branding expert, and one of the region’s top AI innovation and corporate trainers, you will learn the core principles of digital branding. These include crafting a strong online identity, leveraging social media with purpose, telling compelling stories, and using digital platforms to build deeper audience engagement.",
			"By the end of this masterclass, you will be equipped with practical tools, proven techniques, and AI-powered strategies to enhance brand visibility, attract your ideal audience, and drive meaningful growth in the digital space. This program is ideal for professionals and organisations in Malaysia who want impactful AI-driven digital branding training and are ready to achieve excellence in the modern digital economy.",
		],
		outcomes: [
			"Develop a strong and cohesive digital brand identity.",
			"Leverage social media and digital platforms for maximum engagement.",
			"Create personalized digital content that resonates with your audience.",
			"Implement innovative digital branding strategies and campaigns.",
			"Enhance your brand's online presence and drive growth.",
		],
		idealFor: [
			"Brand Managers: Looking to strengthen their brand's digital presence.",
			"Marketing Professionals: Aiming to create effective digital campaigns.",
			"Digital Strategists: Seeking to leverage the latest technologies and platforms.",
			"Entrepreneurs: Wanting to build a robust online brand presence.",
		],
	},
	{
		title: "AI-Driven Branding",
		summary: "Use AI to sharpen brand strategy and stay relevant.",
		image: card("masterclass-ai-driven-branding"),
		subtitle: "Leveraging AI to Strengthen Brand Strategy and Relevance",
		synopsis: [
			"In the fast-evolving world of branding across Malaysia, integrating AI presents powerful opportunities to create smarter, more personalised, and more meaningful connections with your audience. The AI-Driven Branding program shows you how AI can transform your branding strategies and position your organisation ahead of the competition. Inspired by innovative brands like Spotify, which uses AI to personalise user experiences and deliver tailored recommendations, this keynote provides a clear roadmap for using AI to deepen engagement and elevate brand performance. Spotify’s ability to analyse user behaviour and deliver customised interactions has become a global benchmark for AI-powered branding.",
			"Guided by Dr. Jerome Joseph, a leading keynote speaker and trainer in Malaysia, global branding expert, and one of the region’s top AI innovation and keynote speakers, you will learn practical and actionable steps to integrate AI tools into your branding ecosystem. From personalising customer experiences to improving performance through AI analytics, Jerome simplifies complex concepts into clear strategies that can be applied immediately in the Malaysian market.",
			"By embracing AI-driven branding, your organisation can achieve stronger customer connection, greater efficiency, and a clear competitive edge. This program is ideal for professionals and organisations seeking advanced AI training programs in Malaysia and modern branding excellence that prepares them for the future.",
		],
		outcomes: [
			"Implement AI tools to enhance your brand strategies.",
			"Personalize brand experiences with AI-driven insights.",
			"Optimize brand performance using AI analytics.",
			"Utilize AI to predict market trends and consumer behavior.",
			"Stay competitive by leveraging cutting-edge AI-driven branding techniques.",
		],
		idealFor: [
			"Brand Managers: Looking to integrate AI into their branding efforts.",
			"Marketing Professionals: Aiming to enhance brand performance with AI.",
			"Business Leaders: Seeking competitive advantages through innovative branding techniques.",
			"Entrepreneurs: Wanting to leverage AI to personalize and optimize brand experiences.",
		],
	},
	{
		title: "AI-Driven Personal Branding",
		summary: "Grow your authority, influence and visibility with AI.",
		image: card("masterclass-ai-driven-personal-branding"),
		subtitle: "Amplifying Authority, Influence, and Visibility with AI",
		synopsis: [
			"In today's competitive digital landscape, leveraging AI for personal branding can set you apart and significantly enhance your individual impact. The AI-Driven Personal Branding program empowers you to use AI tools to amplify your personal brand and create meaningful connections with your audience. Inspired by thought leaders like Neil Patel, who effectively uses AI to analyze trends, tailor content, and optimize online presence, this keynote provides a roadmap for integrating AI into your personal branding strategy. Neil Patel’s use of data-driven insights to grow his personal brand demonstrates the transformative power of AI. Dr. Jerome Joseph will guide you through the practical steps to utilize AI tools, optimize your digital presence, and create personalized experiences that resonate with your audience. By embracing AI, you can achieve greater efficiency, deeper connections, and a competitive edge in your field. This program is designed to help you harness the power of AI to drive your personal brand and make a lasting impact.",
		],
		outcomes: [
			"Implement AI tools to enhance your personal brand.",
			"Personalize content and experiences with AI-driven insights.",
			"Optimize your digital presence using AI analytics.",
			"Leverage AI to analyze trends and inform your branding strategy.",
			"Achieve sustained success by integrating AI into personal branding.",
		],
		idealFor: [
			"Professionals: Looking to build and enhance their personal brand using AI.",
			"Entrepreneurs: Aiming to establish a strong, unique brand identity with AI.",
			"Leaders: Seeking to leverage AI for greater influence and personal branding.",
			"Marketing Professionals: Wanting to apply AI-driven strategies for career advancement.",
		],
	},
	{
		title: "The Future of Selling™",
		summary: "Prepare your sales team for new buyer expectations.",
		image: card("masterclass-future-of-selling"),
		subtitle: "Mastering the New Rules of Sales in a Disruptive World",
		synopsis: [
			"In the rapidly evolving world of sales across Malaysia, the true competitive advantage comes from blending AI technology with human insight to unlock higher performance and deeper customer engagement. The Future of AI Selling program explores how AI and human expertise can work together to transform your sales strategy. It draws inspiration from innovative companies like Salesforce, which has revolutionised sales operations by integrating AI to empower its teams. Salesforce’s use of AI-driven insights, automation, and predictive analytics has reshaped how sales professionals target prospects, personalise interactions, and increase conversion rates.",
			"Guided by Dr. Jerome Joseph, a leading keynote speaker and trainer in Malaysia, globally respected branding expert, and one of the region’s top AI motivational and AI keynote speakers, you will learn practical and actionable steps to integrate AI tools with human judgment to maximise sales effectiveness. Jerome demonstrates how AI can enhance decision-making, support smarter prospecting, and enable more meaningful and high-value customer conversations.",
			"By adopting this hybrid approach, you can strengthen strategic thinking, deepen customer relationships, and achieve exceptional sales results. This program is ideal for professionals and organisations seeking advanced AI sales training programs in Malaysia, future-ready selling skills, and guidance from one of the best AI speakers in the region.",
		],
		outcomes: [
			"Sell to better informed, faster moving buyers",
			"Adapt to digital, hybrid and AI-enabled selling",
			"Strengthen credibility and trust-based influence",
		],
		idealFor: [
			"Sales leaders and commercial heads",
			"Client-facing professionals",
			"Organisations rethinking how they sell",
		],
	},
	{
		title: "Sales Mastery Playbook™",
		summary: "Build your brand, win clients and close deals with one system.",
		image: card("masterclass-sales-mastery-playbook", [480, 640]),
		subtitle: "The Ultimate System to Build Your Brand, Win Clients & Close Deals",
		synopsis: [
			"The Sales Mastery Playbook™ – The Ultimate System to Build Your Brand, Win Clients and Close Deals in the Age of AI is a game-changing program designed for the modern sales professional in Malaysia’s fast-evolving business environment. In today’s fast-changing, AI-driven world, traditional sales methods are no longer enough because buyers are more informed, more selective, and expect significantly higher value. This program bridges the gap between timeless sales principles and advanced AI-powered strategies to help you thrive in this new landscape.",
			"Built on Dr. Jerome Joseph’s 30 years of global sales and branding expertise as a leading keynote speaker and trainer in Malaysia, global brand strategist, and one of the region’s top AI motivational and sales transformation speakers, this system empowers you to build a personal brand that commands attention, earns trust, and accelerates sales outcomes. Rather than focusing only on closing deals, you will learn how to build genuine relationships, master value-driven conversations, and use AI technology to sell smarter, faster, and more effectively.",
			"The program blends practical frameworks with proven strategies in personal branding, lead generation, AI-driven selling, and key account management, helping you shift from a transactional seller to a trusted advisor that clients respect, remember, and return to. Whether you are an entrepreneur, sales professional, or business leader, this system equips you with the tools to build a powerful sales brand, attract high-quality clients, and drive sustainable growth in the digital era.",
			"This is not theory. It is a proven, actionable playbook for anyone ready to elevate their sales performance through advanced AI training programs in Malaysia and future-proof their success with guidance from one of the best AI and sales keynote speakers in the region.",
		],
		outcomes: [
			"Build a personal sales brand that attracts, engages, and converts high-value clients.",
			"Master modern lead generation strategies powered by AI and automation.",
			"Adopt consultative selling techniques that build trust and drive customer loyalty.",
			"Close more deals with a proven, repeatable sales system rooted in psychology and technology.",
			"Develop scalable, future-proof sales strategies that drive long-term revenue growth.",
		],
		idealFor: [
			"Sales Professionals: Seeking to adopt a consultative, customer-centric selling approach to win more deals.",
			"Business Leaders: Looking to improve team sales outcomes through modern, client-focused strategies.",
			"Entrepreneurs: Eager to build strong, value-driven customer relationships and scale through effective key account management and sales performance.",
		],
	},
	{
		title: "Internal Branding™",
		summary: "Help employees understand the brand and live it at work.",
		image: card("masterclass-internal-branding"),
		subtitle: "Growing Your Brand from Within",
		synopsis: [
			"Building a strong brand starts from within, with your employees serving as your most influential brand ambassadors. The Internal Branding program highlights the importance of creating a powerful internal culture that aligns closely with your brand values. Drawing inspiration from Zappos, renowned for its exceptional corporate culture and employee engagement, this program demonstrates how a positive work environment and a sense of ownership can build a loyal, high-performing workforce that truly reflects your brand.",
			"Guided by Dr. Jerome Joseph, a leading keynote speaker and trainer in Malaysia, globally recognised branding expert, and one of the region’s most respected corporate and leadership speakers, you will learn how to build an internal branding strategy that motivates, inspires, and empowers your team. Jerome’s proven frameworks show you how to transform every employee into an enthusiastic advocate who authentically represents your brand in every interaction.",
			"This program helps you align internal culture with your brand vision, strengthen employee engagement, and build a cohesive, values-driven organisational identity. By the end of the session, you will have clear strategies and actionable tools to create a brand that resonates deeply with both employees and customers. This makes the program an ideal fit for organisations across Malaysia seeking modern branding excellence and advanced AI-enabled culture and leadership training.",
		],
		outcomes: [
			"Translate brand values into everyday behaviour",
			"Build belief and understanding inside the team",
			"Create brand ownership at every level",
		],
		idealFor: [
			"HR and internal communications teams",
			"Brand and culture leaders",
			"People managers and team leaders",
		],
	},
	{
		title: "Purpose-Driven Leadership™",
		summary: "Develop leaders who build belief, alignment and performance.",
		image: card("masterclass-purpose-driven-leadership"),
		subtitle: "Creating Leaders Who Inspire Belief, Alignment, and Performance",
		synopsis: [
			"In today’s dynamic Malaysian business environment, leaders who align their actions with a clear and compelling brand purpose are the ones who create meaningful and lasting impact. The Purpose-Driven Leadership program empowers leaders to embody their organisation’s mission, strengthen internal alignment, and build teams that are inspired, connected, and purpose-driven. Drawing inspiration from Patagonia, a brand globally respected for integrating environmental purpose into every part of its business, this keynote, delivered by a leading keynote speaker and trainer in Malaysia, provides practical strategies for aligning leadership behaviour with brand purpose.",
			"Patagonia’s strong commitment to sustainability and corporate responsibility sets a powerful benchmark for organisations that want to lead with authenticity and values. Guided by Dr. Jerome Joseph, a trusted global keynote speaker, respected leadership speaker in Malaysia, and renowned corporate trainer, you will learn how to embed purpose into your leadership style, inspire your people, and build a culture that genuinely reflects your brand’s values.",
			"This program equips you with the essential tools to lead authentically, enhance team engagement, and create lasting organisational impact. By the end of the session, you will be ready to align leadership with brand purpose, inspire your people with clarity and confidence, and build a legacy of long-term, purpose-driven success. This makes it an ideal choice for leaders across Malaysia seeking modern leadership mastery and advanced AI-enabled leadership development.",
		],
		outcomes: [
			"Clarify personal leadership purpose and values",
			"Align leadership behaviour with company direction",
			"Use purpose to build belief and commitment",
		],
		idealFor: [
			"Senior leaders and leadership teams",
			"People managers and functional leaders",
			"Organisations going through change",
		],
	},
	{
		title: "Branded Customer Experience™",
		summary: "Design customer moments that feel like your brand.",
		image: card("masterclass-branded-customer-experience"),
		subtitle: "Designing Memorable Brand Interactions",
		synopsis: [
			"Creating exceptional customer experiences is essential for building lasting loyalty and making your brand truly unforgettable, especially in the fast-growing and highly competitive markets across Malaysia. In the Branded Customer Experience program, you will learn how to design and deliver extraordinary branded interactions that captivate your audience and elevate every touchpoint. Inspired by Disney, a global icon known for its immersive and memorable experiences, this program demonstrates how innovative techniques can transform ordinary interactions into meaningful moments that resonate deeply with customers.",
			"Guided by Dr. Jerome Joseph, a leading keynote speaker and trainer in Malaysia, globally recognised branding expert, experienced corporate trainer, and sought-after leadership speaker, you will explore how to craft remarkable customer experiences that delight, engage, and build strong emotional connections. Jerome breaks down the frameworks behind world-class experiences and shows you how to integrate them into your organisation with clarity and impact.",
			"This keynote equips you with practical strategies to deepen customer loyalty, inspire advocacy, and create a distinctive brand experience that stands out in a crowded Malaysian marketplace. Ideal for organisations across Malaysia pursuing modern customer experience excellence and advanced AI-enabled CX training, this program empowers you to deliver the kind of experiences customers remember, love, and return for.",
		],
		outcomes: [
			"Translate brand values into customer-facing behaviour",
			"Design consistent, memorable interactions",
			"Spot the moments that shape perception",
		],
		idealFor: [
			"Customer experience and service leaders",
			"Operations and frontline teams",
			"Organisations protecting brand consistency",
		],
	},
];

/** Work across Asia, taken from the overviews in "SEO Location Assets". `flag` is a file in the flags folder. */
export const ENGAGEMENTS = [
	{
		name: "Vietnam",
		flag: "vietnam",
		overview:
			"A sales session on changing customer expectations and modern selling. It gave sales professionals fresh ways to strengthen relationships and grow the business.",
	},
	{
		name: "India",
		flag: "india",
		overview:
			"A branding keynote for 1,000 people on standing out and building trust. Also a two-day personal branding and leadership programme for 200 participants, including 100 leaders.",
	},
	{
		name: "Maldives",
		flag: "maldives",
		overview:
			"Internal AI workshops for resort teams. They explored how AI can improve resort operations, guest experience and productivity across departments.",
	},
	{
		name: "Singapore",
		flag: "singapore",
		overview:
			"A session on the future of selling, and how technology, customer intelligence and human connection are changing the way organisations win customers.",
	},
	{
		name: "Saudi Arabia",
		flag: "saudi-arabia",
		overview:
			"Digital branding in the age of AI for 20 to 30 brand and marketing professionals, on building stronger, more relevant brands.",
	},
	{
		name: "Maybank",
		flag: "malaysia",
		overview: "Marketing and AI Mastery for 35 participants, on using AI in everyday marketing work.",
	},
	{
		name: "NTUC",
		flag: "singapore",
		overview: "A Future of Selling keynote for 700 sales people.",
	},
	{
		name: "SMRT",
		flag: "singapore",
		overview: "A storytelling session on turning strategies, ideas and messages into stories that inspire people and drive action.",
	},
];

export const GALLERY = [
	{
		name: "malaysia-opening-pdx-2026",
		alt: "AI keynote speaker Dr. Jerome Joseph raises his hand on stage at PDX 2026 in Penang, Malaysia",
		caption: "AI keynote at PDX 2026, Setia SPICE Convention Centre, Penang",
	},
	{
		name: "malaysia-ai-tools-aia",
		alt: "Dr. Jerome Joseph shows AIA financial planners in Malaysia 16 lead magnets they can create with AI",
		caption: "Sharing AI tools with AIA financial planners, Kuala Lumpur",
	},
	{
		name: "malaysia-audience-questions-penang",
		alt: "Audience members raise their hands during a discussion with Dr. Jerome Joseph in Penang, Malaysia",
		caption: "Live discussion with the audience at PDX 2026",
	},
	{
		name: "malaysia-keynote-pdx-2026",
		alt: "Branding keynote speaker Dr. Jerome Joseph makes a point on stage in Malaysia",
		caption: "AI keynote at PDX 2026, Setia SPICE Convention Centre, Penang",
	},
	{
		name: "malaysia-participants-aia",
		alt: "Participants laugh during an activity at the AIA training session in Malaysia",
		caption: "Participants take part in an activity at the AIA session",
	},
	{
		name: "malaysia-ai-and-human-aia",
		alt: "Dr. Jerome Joseph speaks about AI and people to AIA financial planners in Malaysia",
		caption: "Sharing AI tools with AIA financial planners, Kuala Lumpur",
	},
	{
		name: "malaysia-aia-stage",
		alt: "Sales keynote speaker Dr. Jerome Joseph on stage at the AIA event in Malaysia",
		caption: "Sharing AI tools with AIA financial planners, Kuala Lumpur",
	},
	{
		name: "malaysia-pointing-pdx-2026",
		alt: "Dr. Jerome Joseph gives an AI keynote beside the PDX 2026 banner in Penang, Malaysia",
		caption: "AI keynote at PDX 2026, Setia SPICE Convention Centre, Penang",
	},
	{
		name: "malaysia-ai-and-jobs-pdx-2026",
		alt: "Dr. Jerome Joseph talks about AI and jobs during his keynote in Penang, Malaysia",
		caption: "AI keynote at PDX 2026, Setia SPICE Convention Centre, Penang",
	},
	{
		name: "malaysia-banner-pdx-2026",
		alt: "Keynote speaker Dr. Jerome Joseph speaks at Setia SPICE Convention Centre in Penang, Malaysia",
		caption: "AI keynote at PDX 2026, Setia SPICE Convention Centre, Penang",
	},
];

export const VIDEOS = [
	{ name: "video-tesla-car", src: "/media/tesla_car.mp4", label: "AI trends" },
	{ name: "video-future-self", src: "/media/future_self.mp4", label: "Leadership" },
	{ name: "video-disney-story", src: "/media/disney_story.mp4", label: "Branding" },
	{ name: "video-chatgpt-wife", src: "/media/chatgpt_wife.mp4", label: "Generative AI" },
];

export const FAQS = [
	{
		question: "Has Dr. Jerome Joseph spoken in Malaysia before?",
		answer:
			"Yes. He gave an AI keynote to 500 business people at PDX 2026 in Penang. He also delivered a sales and marketing programme for AIA financial planners in Kuala Lumpur, and a Brand Mastery programme for 60 participants.",
	},
	{
		question: "How do I choose the best keynote speaker for an event in Malaysia?",
		answer:
			"Start with the change you want to see after the event. Then check three things: proof of work with similar audiences, video of the speaker on stage, and willingness to adapt the content. Dr. Jerome is a strong fit when your theme is AI, branding, sales or leadership.",
	},
	{
		question: "Which topics does he speak on?",
		answer:
			"His main topics are AI for business, branding, personal branding, the future of selling, sales mastery, customer experience and purpose-driven leadership.",
	},
	{
		question: "Can the keynote be adapted to our industry?",
		answer:
			"Yes. Tell us about your industry, audience and event theme, and the examples and focus can be shaped around them.",
	},
	{
		question: "Does he offer corporate training in Malaysia as well as keynotes?",
		answer:
			"Yes. Masterclasses cover digital branding, AI-driven branding, sales, internal branding, leadership and customer experience.",
	},
	{
		question: "Which Malaysian cities can he travel to?",
		answer:
			"His recent work includes Penang and Kuala Lumpur. He is available for events elsewhere in Malaysia, including Johor, Selangor, Sabah and Sarawak.",
	},
	{
		question: "Does he offer virtual or hybrid sessions?",
		answer: "Yes. He speaks in person, virtually and at hybrid events.",
	},
	{
		question: "How do we book him?",
		answer:
			"Send the enquiry form, message us on WhatsApp or schedule a call. Include your date, city, audience size and theme so we can reply with availability.",
	},
];

/** Shown first. The rest of the wall comes from the testimonials in the admin dashboard. */
export const FEATURED_TESTIMONIALS = [
	{
		name: "Chang Huan",
		designation: "Sr. Associate Director, PropNex",
		review:
			"The insights and strategies were not only practical, but tailored specifically to what we, as real estate professionals need.",
	},
	{
		name: "Afeef",
		designation: "President, Maldives Association for HR Professionals",
		review: "That is one speaker I want to get onto the stage!",
	},
	{
		name: "Raja",
		designation: "Senior Leader, Dr. Reddy's",
		review:
			"The session was fantastic! He explained the concepts very clearly and every participant participated with enthusiasm!",
	},
	{
		name: "Herbert",
		designation: "Social Media/Digital Marketer",
		review:
			"Dr Jerome's teaching style is fun and engaging, making complex ideas easy to understand and apply.",
	},
	{
		name: "",
		designation: "HRD, Digital and AI Workshop attendee",
		review: "Jerome's presentation style is very energetic and very easy to understand.",
	},
];
