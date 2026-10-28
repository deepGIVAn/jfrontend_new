const COLORS = ["#564FFD", "#FF6C3B", "#83BF4F", "#F2B200", "#71A3EE", "#E85D75", "#9B7EDE", "#3DBEAB"];
const LIVE = "/images/ai-training";

export const SERIES_TABS = [
	{
		title: "AI Keynote Series",
		id: "ai-keynote-series",
		icon: "/svg/ri_speak-ai-fill.svg",
		color: "#71A3EE",
	},
	{
		title: "AI Masterclass Series",
		id: "ai-masterclass-series",
		icon: "/svg/fluent_people-team-32-filled.svg",
		color: "#564FFD",
	},
];

/** Keynote Know More content sourced from /keynotes (same structure), lightly SEO-tuned. */
export const KEYNOTE_PROGRAMS = [
	{
		title: "AI Driven Sales",
		subtitle: "Leveraging AI to Drive Your Sales",
		synopsis:
			"In the competitive world of sales, leveraging AI can significantly transform your approach and drive exceptional results. The AI Driven Sales keynote demonstrates how AI can enhance every stage of the sales process, from customer targeting to engagement and conversion rates. Inspired by the success of Salesforce, which has integrated AI to optimize its sales strategies and improve customer interactions, this AI training Singapore session provides a comprehensive guide to utilizing AI in sales. Salesforce’s use of AI-driven insights and automation has set a benchmark for effective sales strategies, allowing for more precise targeting, personalized engagement, and higher conversion rates. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, ensuring your sales team operates at peak efficiency. By embracing AI, you can gain a competitive edge, improve sales performance, and achieve remarkable outcomes. This programme is designed to equip you with the knowledge and skills needed to harness AI, transforming your sales approach for better results.",
		outcomes: [
			"Enhance customer targeting with AI-driven insights.",
			"Improve sales engagement using AI technologies.",
			"Boost conversion rates through AI-optimized strategies.",
			"Analyze and predict customer behavior with AI analytics.",
			"Transform your sales processes for superior results with AI.",
		],
		idealFor: [
			"Sales Professionals: Seeking to leverage AI for better sales outcomes.",
			"Sales Managers: Aiming to optimize their team's performance with AI.",
			"Business Leaders: Looking to integrate AI into their sales strategy for competitive advantage.",
			"Marketing Professionals: Interested in using AI to enhance sales and customer interactions.",
		],
		imageUrl: `${LIVE}/keynote-ai-driven-sales.avif`,
		imageAlt: "AI Driven Sales keynote — AI training Singapore",
		color: COLORS[0],
	},
	{
		title: "AI Driven Personal Branding",
		subtitle: "Leveraging AI to Drive Your Personal Brand",
		synopsis:
			"In the digital age, harnessing AI for personal branding can set you apart and drive significant success. The AI Driven Personal Branding keynote teaches you how to leverage AI to enhance and amplify your personal brand. Inspired by the approach of influencers like Gary Vaynerchuk, who has adeptly used AI tools to analyze trends, personalize content, and engage more effectively with his audience, this AI training session offers a roadmap for integrating AI into your personal branding strategy. Gary Vee’s ability to use data-driven insights to inform his personal brand's growth showcases the power of AI in achieving remarkable results. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, optimize your digital presence, and create personalized experiences that resonate deeply with your audience. By the end of this session, you'll be equipped to harness AI technology to drive your personal brand forward, ensuring a competitive edge and sustained success.",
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
		imageUrl: `${LIVE}/keynote-ai-driven-personal-branding.webp`,
		imageAlt: "AI Driven Personal Branding keynote — AI training Singapore",
		color: COLORS[1],
	},
	{
		title: "AI Driven Marketing",
		subtitle: "Leveraging AI to Drive Your Marketing",
		synopsis:
			"In the dynamic world of marketing, integrating AI can dramatically enhance your strategies and results. The AI Driven Marketing keynote unlocks the potential of AI to revolutionize your marketing efforts, leveraging data-driven insights and automation for superior outcomes. Inspired by the success of brands like Amazon, which uses AI to optimize its marketing campaigns and provide personalized recommendations, this AI training Singapore keynote offers a deep dive into the transformative power of AI in marketing. Amazon's use of AI enables it to analyze vast amounts of data, predict customer preferences, and automate processes to deliver highly effective marketing strategies. Dr. Jerome Joseph will guide you through the practical steps to integrate AI into your marketing strategies, helping you to optimize campaigns, increase efficiency, and achieve exceptional results. By adopting AI-driven marketing techniques, your brand can stay ahead in a competitive market, enhance customer engagement, and drive significant growth. Embrace the future of marketing with AI and unlock new opportunities for your brand.",
		outcomes: [
			"Implement AI tools to optimize marketing campaigns.",
			"Utilize data-driven insights to enhance marketing strategies.",
			"Increase efficiency through AI-driven automation.",
			"Predict customer preferences and tailor marketing efforts accordingly.",
			"Achieve superior marketing results with AI technology.",
		],
		idealFor: [
			"Marketing Professionals: Looking to integrate AI into their strategies for better results.",
			"Digital Marketers: Aiming to enhance campaign performance with data-driven insights.",
			"Business Leaders: Seeking competitive advantages through innovative marketing techniques.",
			"Entrepreneurs: Wanting to leverage AI to personalize and optimize their marketing efforts.",
		],
		imageUrl: `${LIVE}/keynote-ai-driven-marketing.avif`,
		imageAlt: "AI Driven Marketing keynote — AI training Singapore",
		color: COLORS[2],
	},
	{
		title: "The Future of Selling",
		subtitle: "Mastering the New Rules of Sales in a Disruptive World",
		synopsis:
			"In a constantly changing sales environment, mastering new rules and trends is essential for achieving success. The Future of Selling keynote is designed to help you navigate the evolving sales landscape with strategies tailored to adapt and excel. Drawing inspiration from Salesforce, a company that has revolutionized sales practices with innovative techniques and technologies, this AI training Singapore session provides comprehensive insights into the latest trends and techniques. Salesforce’s ability to leverage data analytics, AI, and cloud-based solutions has set a new standard for sales excellence. Dr. Jerome Joseph will guide you through the cutting-edge strategies that will equip you with the knowledge needed to stay ahead in a competitive market. This programme covers everything from digital transformation to understanding consumer behavior and implementing disruptive sales technologies. By the end of this session, you'll be ready to transform your sales approach, adapt to market shifts, and achieve remarkable results. Embrace the future of selling and lead your team to new heights.",
		outcomes: [
			"Understand and implement the latest trends and techniques in sales.",
			"Leverage digital transformation to enhance sales processes.",
			"Analyze and adapt to changing consumer behavior.",
			"Develop strategies to stay competitive in a disruptive market.",
			"Implement innovative technologies to drive sales success.",
		],
		idealFor: [
			"Sales Executives: Looking to stay ahead with innovative sales strategies.",
			"Business Development Managers: Aiming to enhance their sales techniques and performance.",
			"Marketing Professionals: Seeking to understand and adapt to modern sales trends.",
			"Entrepreneurs: Wanting to leverage new sales techniques to grow their business.",
		],
		imageUrl: `${LIVE}/keynote-future-of-selling.avif`,
		imageAlt: "The Future of Selling keynote — AI training Singapore",
		color: COLORS[3],
	},
	{
		title: "AI Driven Leadership",
		subtitle: "Leveraging AI to Drive Your Leadership",
		synopsis:
			"In the rapidly evolving landscape of modern leadership, integrating AI can significantly enhance decision-making and team performance. The AI Driven Leadership keynote reveals how AI can transform your leadership approach, helping you make more informed decisions and drive team success with intelligent insights. Inspired by the success of Google, a company that uses AI to optimize leadership practices and foster innovation, this AI training session provides a roadmap for leveraging AI to become a more effective leader. Google's use of AI in data analysis and decision-making processes has set a benchmark for innovative leadership. Dr. Jerome Joseph will guide you through the practical application of AI tools to enhance your leadership skills, foster innovation, and lead your team more effectively. This keynote is designed to help you embrace AI, providing the knowledge and strategies to integrate AI into your leadership practices. Elevate your leadership capabilities, drive team success, and foster a culture of innovation with AI-driven insights.",
		outcomes: [
			"Enhance leadership skills with AI-driven insights and tools.",
			"Make more informed and data-driven decisions.",
			"Foster innovation and creativity within your team.",
			"Improve team performance through AI-optimized strategies.",
			"Lead effectively by integrating AI into leadership practices.",
		],
		idealFor: [
			"Business Leaders: Looking to enhance their leadership skills with AI.",
			"Managers: Aiming to improve team performance and foster innovation.",
			"Entrepreneurs: Seeking to leverage AI for better decision-making and leadership.",
			"HR Professionals: Interested in integrating AI into leadership development programmes.",
		],
		imageUrl: `${LIVE}/keynote-ai-driven-leadership.webp`,
		imageAlt: "AI Driven Leadership keynote — AI training Singapore",
		color: COLORS[4],
	},
	{
		title: "Branding 5.0",
		subtitle: "New Media, New Conversations, New Experiences",
		synopsis:
			"As the branding landscape evolves, staying ahead requires embracing new media, innovative conversations, and immersive experiences. The Branding 5.0 keynote explores the future of branding, helping you navigate this dynamic environment to create a brand that resonates deeply in the modern market. Inspired by the forward-thinking strategies of brands like Red Bull, which has pioneered immersive experiences and engaging content to build a loyal following, this AI training Singapore keynote offers insights into leveraging the latest trends and technologies. Red Bull's use of extreme sports, social media engagement, and innovative storytelling exemplifies the potential of Branding 5.0 to create meaningful connections with audiences. Dr. Jerome Joseph will guide you through the practical steps to integrate new media, foster innovative conversations, and design immersive experiences that captivate your audience. By embracing these elements, you can ensure your brand remains relevant, engaging, and impactful. Get ready to explore the cutting-edge of branding and lead your brand into the future with Branding 5.0.",
		outcomes: [
			"Leverage new media to enhance brand visibility and engagement.",
			"Foster innovative conversations that resonate with your audience.",
			"Design immersive brand experiences that captivate and engage.",
			"Utilize the latest trends and technologies to stay ahead of the competition.",
			"Create a brand that resonates deeply in the modern market.",
		],
		idealFor: [
			"Brand Managers: Looking to future-proof their branding strategies.",
			"Marketing Professionals: Aiming to leverage new media and innovative techniques.",
			"Business Leaders: Seeking to create impactful and engaging brand experiences.",
			"Digital Strategists: Wanting to explore the latest trends and technologies in branding.",
		],
		imageUrl: `${LIVE}/keynote-branding-5-0.webp`,
		imageAlt: "Branding 5.0 keynote — AI training Singapore",
		color: COLORS[5],
	},
	{
		title: "AI Driven Branding",
		subtitle: "Leveraging AI to Drive Your Brand",
		synopsis:
			"In the ever-evolving landscape of branding, staying ahead of the curve means integrating advanced technologies like artificial intelligence (AI). The AI Driven Branding keynote unlocks the potential of AI to revolutionize your branding strategies, ensuring smarter and more effective connections with your audience. One standout example is Netflix, which utilizes AI to personalize content recommendations, enhancing user engagement and satisfaction. This AI training Singapore keynote delves into how you can leverage similar AI tools to enhance your brand strategies, create personalized experiences, and optimize performance through AI analytics. Dr. Jerome Joseph will guide you through the transformative power of AI, providing practical insights and techniques to implement these advanced tools in your branding efforts. By harnessing the power of AI, your brand can achieve greater efficiency, deeper customer connections, and a competitive edge in the market. Discover the future of branding with AI and learn to drive your brand towards unprecedented growth and success. Elevate your brand's impact and stay ahead in the digital age with AI-driven branding strategies.",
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
		imageUrl: `${LIVE}/keynote-ai-driven-branding.webp`,
		imageAlt: "AI Driven Branding keynote — AI training Singapore",
		color: COLORS[6],
	},
	{
		title: "AI Driven Content Marketing",
		subtitle: "Leveraging AI to Drive Content Marketing",
		synopsis:
			"In today's digital age, content marketing is crucial for engaging your audience and driving brand success. The AI Driven Content Marketing keynote shows you how to revolutionize your content strategies using AI technology, ensuring that your content is personalized, high-impact, and resonates deeply with your audience. By following the example of brands like Netflix, which utilizes AI to recommend personalized content to its users, you can create content that meets the specific needs and preferences of your audience. This AI training session will guide you through the practical application of AI tools to enhance content effectiveness, automate content creation and distribution processes, and drive higher engagement. Dr. Jerome Joseph will help you harness the power of AI to deliver content that not only captivates but also converts. With AI-driven insights, you can ensure that your content marketing efforts are both efficient and effective, ultimately leading to greater brand loyalty and growth.",
		outcomes: [
			"Implement AI tools to create personalized content.",
			"Enhance content effectiveness using AI analytics.",
			"Automate content creation and distribution processes.",
			"Drive higher engagement with AI-driven content strategies.",
			"Optimize content performance through continuous AI feedback.",
		],
		idealFor: [
			"Content Marketers: Looking to integrate AI into their content strategies for better results.",
			"Digital Marketers: Aiming to enhance content effectiveness and engagement.",
			"Business Leaders: Seeking to optimize content marketing efforts with AI.",
			"Entrepreneurs: Wanting to leverage AI to create impactful, personalized content.",
		],
		imageUrl: `${LIVE}/keynote-ai-driven-content-marketing.avif`,
		imageAlt: "AI Driven Content Marketing keynote — AI training Singapore",
		color: COLORS[7],
	},
].map((item) => ({
	...item,
	popupTitle: `${item.title}: ${item.subtitle}`,
}));

/** Masterclass Know More content from Programs.docx (AI & Digital Transformation Series). */
export const MASTERCLASS_PROGRAMS = [
	{
		title: "AI Mastery",
		subtitle: "Practical AI Skills, Tools, and Frameworks for Real-World Application",
		synopsis:
			"AI Mastery is a practical, hands-on AI training Singapore programme designed to build confidence and competence in using AI across everyday business and leadership activities. This programme cuts through complexity to focus on applied AI: how to use tools, prompts, and frameworks to improve productivity, decision-making, and performance. Participants leave with a clear understanding of how to integrate AI into their work immediately. The outcome is practical AI capability that delivers real value, not experimentation.",
		outcomes: [
			"Build foundational AI literacy and confidence",
			"Apply AI tools to everyday business and leadership tasks",
			"Use prompt frameworks to improve output quality and efficiency",
			"Identify high-impact AI use cases relevant to roles and functions",
			"Integrate AI into workflows responsibly and effectively",
		],
		idealFor: [
			"Leaders and managers at all levels",
			"Sales, marketing, and operational teams",
			"Entrepreneurs and professionals",
			"Organisations starting or accelerating AI adoption",
			"Teams seeking practical, hands-on AI capability",
		],
		imageUrl: `${LIVE}/master-ai-mastery.webp`,
		imageAlt: "AI Mastery masterclass AI training Singapore",
		color: COLORS[0],
	},
	{
		title: "AI & the Future of Work™",
		subtitle: "Driving Productivity, Innovation, and Human-AI Collaboration",
		synopsis:
			"AI & the Future of Work™ is designed to help organisations and leaders prepare for how AI is reshaping roles, skills, productivity, and ways of working. This AI training session focuses on practical implications: how work gets done, how teams collaborate, and how leaders redesign workflows for an AI-enabled environment. Participants gain clarity on where AI adds value, where human judgement remains critical, and how to build future-ready capabilities. The outcome is a workforce that is adaptable, productive, and confident working alongside AI.",
		outcomes: [
			"Understand how AI is reshaping jobs, skills, and organisational structures",
			"Identify opportunities to improve productivity through AI-enabled workflows",
			"Redesign work processes for human-AI collaboration",
			"Prepare teams for continuous learning and role evolution",
			"Lead workforce transformation with clarity and confidence",
		],
		idealFor: [
			"Senior leaders and transformation leaders",
			"HR, L&D, and workforce planning teams",
			"People managers and functional leaders",
			"Entrepreneurs and growing organisations",
			"Organisations preparing for the future of work",
		],
		imageUrl: `${LIVE}/master-ai-future-of-work.webp`,
		imageAlt: "AI & the Future of Work masterclass AI training Singapore",
		color: COLORS[1],
	},
	{
		title: "AI-Driven Marketing",
		subtitle: "Using AI to Drive Smarter, Faster, and Scalable Growth",
		synopsis:
			"AI-Driven Marketing is designed to help organisations move beyond manual, fragmented marketing efforts and apply AI to drive smarter, more effective growth. This AI training Singapore masterclass focuses on how AI can enhance marketing strategy, customer insight, content creation, campaign optimisation, and performance measurement. Participants learn how to use AI to improve speed, precision, and scalability while maintaining brand consistency and strategic intent. The outcome is a marketing approach that is data-informed, insight-led, and built for sustainable growth in an AI-enabled marketplace.",
		outcomes: [
			"Apply AI to improve marketing strategy, planning, and execution",
			"Use AI to gain deeper insights into customer behaviour and preferences",
			"Enhance content creation, campaign optimisation, and performance tracking",
			"Increase marketing efficiency, speed, and scalability without brand dilution",
			"Align AI-driven marketing efforts with broader brand and business objectives",
		],
		idealFor: [
			"Marketing and brand leaders",
			"Digital, growth, and performance marketing teams",
			"Sales and commercial leaders supporting demand generation",
			"Entrepreneurs and business owners",
			"Organisations seeking to scale marketing impact using AI",
		],
		imageUrl: `${LIVE}/master-ai-driven-marketing.avif`,
		imageAlt: "AI-Driven Marketing masterclass AI training Singapore",
		color: COLORS[2],
	},
	{
		title: "The Future of Selling™",
		subtitle: "Mastering the New Rules of Sales in a Disruptive World",
		synopsis:
			"The Future of Selling™ is designed to help sales leaders and professionals adapt to rapidly changing buyer behaviour, digital disruption, and AI-enabled decision-making. This AI training programme explores how modern selling has shifted from persuasion to credibility, insight, and trust, and how sales teams must evolve to stay relevant. Participants learn how technology, data, and AI are reshaping the sales journey, while reinforcing the importance of human connection and consultative influence. The outcome is a sales approach that is future-ready, insight-led, and built for sustained performance in complex markets.",
		outcomes: [
			"Understand how buyer behaviour and expectations have evolved",
			"Adapt sales strategies for digital, AI-enabled, and hybrid selling environments",
			"Strengthen consultative selling, credibility, and trust-based influence",
			"Apply insight-led selling techniques to complex and high-value sales",
			"Prepare sales teams to thrive amid disruption and continuous change",
		],
		idealFor: [
			"Sales leaders and commercial heads",
			"Relationship managers and client-facing professionals",
			"Sales enablement and training teams",
			"Entrepreneurs and business owners",
			"Organisations transforming their sales approach for the future",
		],
		imageUrl: `${LIVE}/master-future-of-selling.avif`,
		imageAlt: "The Future of Selling masterclass AI training Singapore",
		color: COLORS[3],
	},
	{
		title: "AI-Driven Sales",
		subtitle: "Transforming Sales Performance with AI-Augmented Selling",
		synopsis:
			"AI-Driven Sales is designed to help organisations enhance sales effectiveness by integrating AI into the sales process without losing the human trust that drives high-value relationships. This AI training Singapore masterclass focuses on how AI can support prospecting, research, sales conversations, forecasting, and follow-up, enabling sales professionals to sell smarter and more confidently. Participants learn how to use AI to prepare better, personalise engagement, and improve conversion across the sales cycle. The outcome is a sales organisation that combines human influence with AI-powered insight to drive sustainable performance.",
		outcomes: [
			"Apply AI to improve sales preparation, research, and prospect profiling",
			"Enhance sales conversations through insight-led, personalised engagement",
			"Use AI to improve pipeline visibility, forecasting, and follow-up discipline",
			"Increase sales productivity and consistency across teams",
			"Integrate AI into selling without compromising trust, credibility, or relationships",
		],
		idealFor: [
			"Sales leaders and sales enablement teams",
			"Relationship managers and consultative sales professionals",
			"Financial advisors and high-value client sales teams",
			"Entrepreneurs and business owners",
			"Organisations seeking to modernise sales performance using AI",
		],
		imageUrl: `${LIVE}/master-ai-driven-sales.avif`,
		imageAlt: "AI-Driven Sales masterclass AI training Singapore",
		color: COLORS[4],
	},
	{
		title: "AI-Driven Branding",
		subtitle: "Leveraging AI to Strengthen Brand Strategy, Relevance, and Growth",
		synopsis:
			"AI-Driven Branding is designed to help organisations apply artificial intelligence strategically to strengthen brand clarity, relevance, and long-term growth. This AI training programme focuses on how AI can enhance brand strategy, positioning, customer insight, and decision-making without diluting brand purpose or human judgement. Participants learn how to use AI to identify market opportunities, sharpen differentiation, and future-proof brand relevance in fast-changing environments. The outcome is a brand that uses AI intelligently to make better decisions, move faster, and stay meaningfully connected to its audience.",
		outcomes: [
			"Understand how AI is reshaping brand strategy, positioning, and brand management",
			"Apply AI to gain deeper customer, market, and brand insights",
			"Strengthen brand relevance and differentiation using AI-driven intelligence",
			"Integrate AI into brand decision-making without losing clarity or consistency",
			"Balance AI automation with human creativity, strategy, and judgement",
		],
		idealFor: [
			"Senior leaders and leadership teams",
			"Brand, marketing, and strategy leaders",
			"Digital and transformation leaders",
			"Entrepreneurs and business owners",
			"Organisations seeking to future-proof their brand in an AI-driven world",
		],
		imageUrl: `${LIVE}/master-ai-driven-branding.avif`,
		imageAlt: "AI-Driven Branding masterclass AI training Singapore",
		color: COLORS[5],
	},
	{
		title: "AI-Driven Content Marketing",
		subtitle: "Creating High-Impact Content at Scale",
		synopsis:
			"AI-Driven Content Marketing is designed to help organisations use AI to create, optimise, and scale content without sacrificing quality, relevance, or brand voice. This AI training Singapore masterclass focuses on how AI can support content strategy, ideation, production, and performance measurement across channels. Participants learn how to build efficient content engines that attract, engage, and convert audiences consistently. The outcome is a content strategy that is scalable, insight-driven, and aligned to brand and business objectives.",
		outcomes: [
			"Use AI to streamline content planning, creation, and optimisation",
			"Improve content relevance through data and audience insights",
			"Maintain brand consistency while scaling content production",
			"Measure and optimise content performance using AI-enabled analytics",
			"Build a sustainable, high-impact content marketing engine",
		],
		idealFor: [
			"Marketing and content leaders",
			"Digital and growth marketing teams",
			"Brand and communications professionals",
			"Entrepreneurs and business owners",
			"Organisations seeking to scale content efficiently",
		],
		imageUrl: `${LIVE}/master-ai-driven-content-marketing.avif`,
		imageAlt: "AI-Driven Content Marketing masterclass AI training Singapore",
		color: COLORS[6],
	},
	{
		title: "AI-Driven Personal Branding",
		subtitle: "Amplifying Authority, Influence, and Visibility with AI",
		synopsis:
			"AI-Driven Personal Branding is designed to help leaders, professionals, and entrepreneurs use AI to build stronger personal brands with greater clarity, consistency, and reach. This AI training session focuses on how AI can support content creation, messaging, positioning, and digital visibility while preserving authenticity and strategic intent. Participants learn how to leverage AI to scale influence, sharpen thought leadership, and stay visible in a crowded digital landscape. The outcome is a future-ready personal brand that uses AI intelligently to enhance credibility, relevance, and impact.",
		outcomes: [
			"Clarify and strengthen personal brand positioning using AI-assisted insights",
			"Use AI to create consistent, high-quality personal brand content at scale",
			"Improve visibility and influence across digital and professional platforms",
			"Balance AI-enabled efficiency with human voice, values, and credibility",
			"Build a sustainable personal brand strategy in an AI-powered world",
		],
		idealFor: [
			"Senior leaders and executives",
			"Entrepreneurs and business owners",
			"Sales professionals and advisors",
			"Consultants, coaches, and subject-matter experts",
			"Professionals seeking to elevate visibility and authority using AI",
		],
		imageUrl: `${LIVE}/master-ai-driven-personal-branding.webp`,
		imageAlt: "AI-Driven Personal Branding masterclass AI training Singapore",
		color: COLORS[7],
	},
].map((item) => ({
	...item,
	popupTitle: `${item.title}: ${item.subtitle}`,
}));
