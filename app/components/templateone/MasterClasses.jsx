import SectionTitle from "../SectionTitle";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import Button from "../Button";
import { useState } from "react";
import PopupOverlay from "../common/PopupOverlay";
import { useLenis } from "../LenisProvider";

export default function MasterClasses({ page }) {
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupData, setPopupData] = useState(null);
	const lenis = useLenis();

	const closePopup = () => {
		setPopupData(null);
		setIsPopupOpen(false);
	}

	const openPopup = (keynoteData) => {
		if (!keynoteData) return;
		setPopupData(keynoteData);
		setIsPopupOpen(true);
	}

	const gotoContact = () => {
		const element = document.getElementById(`contact-form`);
		if (element && lenis.current) {
			lenis.current.scrollTo(element, { offset: -360, duration: 5.5 });
		}
	}

	return (
		<>
			<div className='w-full bg-dark-100 text-white relative' id='hero-section'>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] md:pt-[50px] pb-[20px] md:py-[20px] px-4 xl:px-0 relative z-[5]">
					<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						<SectionTitle
							text={page.masterclassTitle || ''}
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							{page.masterclassSubtitle || ''}
						</div>
					</div>
				</div>
				<div className="py-0 pb-[60px] md:py-[1rem] overflow-x-hidden md:pb-[50px] relative z-[5]">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8">
							{page?.masterclasses && page?.masterclasses.map((item, index) => (
								<div key={`keynote_card_${index}`} className="group">
									<AnimatedBorderWrapper rayColor={item.color}>
										<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl h-full relative">
											{/* Background Image */}
											<div className="">
												<img loading="lazy" decoding="async" 
													src={item.imageUrl} 
													alt={item.imageAlt || `${item.title} - AI Training Programs`}
													title={item.imageAlt || `${item.title} - AI Training Programs`}
													className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
												/>
												{/* <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B11] via-transparent to-transparent"></div> */}
											</div>
											
											{/* Content */}
											<div className="relative z-10 h-full flex flex-col p-6">
												<div className="mb-4">
													<h3 className="text-md font-bold mb-2 text-white leading-tight">
														{item.title}
													</h3>
													<p className="text-sm text-white/80 font-medium mb-3 line-clamp-2 min-h-[40px]">
														{item.subtitle}
													</p>
													{/* <p className="text-sm text-white/60 leading-relaxed mb-4">
														{item.description}
													</p> */}
												</div>
												
												<div className="mt-auto">
													<Button 
														text="Know More" 
														size="small" 
														onClick={() => openPopup(item)} 
													/>
												</div>
											</div>
										</div>
									</AnimatedBorderWrapper>
								</div>
							))}
						</div>
						
						<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-10 md:mt-16 items-center">
							<a href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(page?.heroTitle || '')}`} target='_blank' rel="noreferrer">
								<Button
									size="largein"
								>
									<div className="flex gap-2 items-center">
										<img loading="lazy" decoding="async" src="/svg/mail.svg" alt="Contact AI Speaker Trainer Programs" title="Contact AI Speaker Trainer Programs" className="h-5"/>
										Email Us
									</div>
								</Button>
							</a>
							<Button
								size="largein"
								onClick={gotoContact}
							>
								<div className="flex gap-2 items-center">
									<img loading="lazy" decoding="async" src="/svg/call.svg" alt="Schedule AI Leadership Training Singapore" title="Schedule AI Leadership Training Singapore" className="h-5"/>
									Schedule a Call
								</div>
							</Button>
							{/* <a href={`tel:+6592716973`} target='_blank' rel="noreferrer">
							</a> */}
							<a href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(page?.heroTitle || '')}`} target="_blank" rel="noreferrer">
								<Button
									size="largein"
								>
									<div className="flex gap-2 items-center">
										<img loading="lazy" decoding="async" src="/svg/whatsapp.svg" alt="WhatsApp for AI Marketing course Singapore" title="WhatsApp for AI Marketing course Singapore" className="h-5"/>
										WhatsApp Inquiry
									</div>
								</Button>
							</a>
						</div>
					</div>
				</div>
				
				{/* Background Elements */}
				{/* <img src="/images/key_ellipse.png" alt="" className="absolute right-0 top-[-10rem] z-[1]" /> */}
				{/* <img src="/images/choose_left.png" alt="" className="absolute left-0 top-[-5rem] z-[1]" /> */}
			</div>

			{/* Popup */}
			<PopupOverlay isOpen={isPopupOpen} onClose={closePopup}>
				<div className="w-full max-w-4xl m-auto h-full">
					<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl py-4 xl:py-6 px-4 xl:px-6">
						<div className="text-xl xl:text-2xl font-semibold mb-3 xl:mb-4 text-white">
							{popupData?.title}
						</div>
						<div className="text-md xl:text-lg font-medium mb-3 xl:mb-4 text-white/80">
							{popupData?.subtitle}
						</div>
						<div className="text-sm xl:text-base text-white/70 mb-4 xl:mb-6 leading-relaxed">
							{popupData?.description}
						</div>
						
						{popupData?.keyPoints && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-3 text-white">Key Learning Outcomes</div>
								<ul className="mb-6">
									{popupData.keyPoints.map((point, index) => (
										<li key={`point_${index}`} className='text-sm xl:text-base flex gap-x-3 mb-3'>
											<div>
												<div className='h-1.5 w-1.5 bg-white opacity-80 rounded-full mt-2'></div>
											</div>
											<span className='text-white/70'>{point}</span>
										</li>
									))}
								</ul>
							</>
						)}
						
						{popupData?.audience && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-3 text-white">Target Audience</div>
								<div className="text-sm xl:text-base text-white/70 mb-4">
									{popupData.audience}
								</div>
							</>
						)}
					</div>
				</div>
			</PopupOverlay>
		</>
	)
}

const MasterClassesData = [
	{
		title: "THE FUTURE OF WORK",
		subtitle: "Harnessing AI to Redefine the Workplace",
		// description: "Explore how artificial intelligence is transforming the modern workplace and learn strategies to adapt and thrive in this new era.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#564FFD",
		description: "In this comprehensive keynote, we dive deep into the revolutionary changes AI is bringing to the workplace. From automation to augmented decision-making, learn how to prepare your organization for the future of work. This session covers practical strategies for implementing AI tools, managing workforce transitions, and creating a culture of continuous learning and adaptation.",
		// keyPoints: [
		//     "Understanding AI's impact on various industries and job roles",
		//     "Strategies for workforce transformation and reskilling",
		//     "Building AI-ready organizational cultures",
		//     "Ethical considerations in AI implementation",
		//     "Future-proofing your career and organization"
		// ],
		// audience: "Business leaders, HR professionals, managers, and anyone interested in understanding the future of work."
	},
	{
		title: "THE BRAND PLAYBOOK",
		subtitle: "Game-Changing Strategies and Ideas to Win in the Marketplace",
		// description: "Discover powerful branding strategies that top companies use to dominate their markets and build lasting customer loyalty.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#FF6C3B",
		description: "Based on proven methodologies and real-world case studies, this keynote reveals the secret playbook that successful brands use to win in competitive markets. Learn how to differentiate your brand, create compelling value propositions, and build emotional connections with your customers that drive long-term success.",
		// keyPoints: [
		//     "Core principles of effective brand strategy",
		//     "Creating differentiated market positioning",
		//     "Building emotional connections with customers",
		//     "Leveraging storytelling for brand impact",
		//     "Measuring and optimizing brand performance"
		// ],
		// audience: "Brand managers, marketing professionals, entrepreneurs, and business owners looking to strengthen their market position."
	},
	{
		title: "AI-DRIVEN MARKETING",
		subtitle: "Leveraging AI to Drive Growth",
		// description: "Learn how to harness the power of artificial intelligence to supercharge your marketing efforts and drive unprecedented growth.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#83BF4F",
		description: "Artificial intelligence is revolutionizing marketing, enabling unprecedented personalization, predictive analytics, and automated optimization. This keynote explores cutting-edge AI marketing tools and strategies that leading companies use to increase ROI, improve customer experiences, and drive sustainable growth.",
		// keyPoints: [
		//     "AI-powered customer segmentation and targeting",
		//     "Predictive analytics for marketing optimization",
		//     "Automated content creation and personalization",
		//     "Chatbots and conversational marketing",
		//     "ROI measurement and attribution modeling"
		// ],
		// audience: "Marketing directors, digital marketers, growth hackers, and business leaders focused on scaling their marketing efforts."
	},
	{
		title: "THE FUTURE OF SELLING",
		subtitle: "Driving Revenue with AI-Enhanced Strategies",
		// description: "Master the new rules of sales in an AI-driven world and learn how to leverage technology to build stronger customer relationships.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#F2B200",
		description: "The sales landscape is rapidly evolving with AI transforming how we identify prospects, engage customers, and close deals. This keynote provides a comprehensive guide to modern selling techniques that combine human expertise with AI capabilities to drive superior results and build lasting customer relationships.",
		// keyPoints: [
		//     "AI-powered lead generation and qualification",
		//     "Predictive sales analytics and forecasting",
		//     "Personalized sales engagement strategies",
		//     "Social selling and digital relationship building",
		//     "Sales process automation and optimization"
		// ],
		// audience: "Sales professionals, business development managers, account executives, and anyone involved in revenue generation."
	},
	{
		title: "GROWTH STRATEGIES",
		subtitle: "Scaling Your Business in the Digital Age",
		// description: "Discover proven strategies for sustainable business growth and learn how to scale your operations effectively in today's digital landscape.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#71A3EE",
		description: "Sustainable growth requires more than just increasing revenue—it demands strategic thinking, operational excellence, and the ability to scale systems and processes. This keynote provides a roadmap for building scalable business models that can adapt to changing market conditions while maintaining quality and customer satisfaction.",
		// keyPoints: [
		//     "Identifying and prioritizing growth opportunities",
		//     "Building scalable business processes",
		//     "Digital transformation strategies",
		//     "Customer acquisition and retention tactics",
		//     "Managing growth while maintaining company culture"
		// ],
		// audience: "CEOs, entrepreneurs, business owners, and executives responsible for driving organizational growth."
	},
	{
		title: "CREATIVE INNOVATION",
		subtitle: "Fostering Innovation in Your Organization",
		// description: "Learn how to build a culture of innovation that drives creativity, encourages experimentation, and delivers breakthrough results.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#F75E5E",
		description: "Innovation is the lifeblood of successful organizations, but creating a truly innovative culture requires intentional effort and strategic approach. This keynote explores how to foster creativity, encourage calculated risk-taking, and build systems that consistently generate breakthrough ideas and solutions.",
		// keyPoints: [
		//     "Building innovation frameworks and processes",
		//     "Encouraging creative thinking and experimentation",
		//     "Managing innovation portfolios and risk",
		//     "Creating cross-functional innovation teams",
		//     "Measuring and scaling innovation efforts"
		// ],
		// audience: "Innovation managers, R&D leaders, product managers, and executives looking to drive organizational creativity."
	},
	{
		title: "NEGOTIATION MASTERY",
		subtitle: "Advanced Strategies for Win-Win Outcomes",
		// description: "Master the art of negotiation with proven techniques that create value for all parties while achieving your strategic objectives.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#FFDC7C",
		description: "Effective negotiation is both an art and a science, requiring deep understanding of human psychology, strategic thinking, and tactical execution. This keynote reveals advanced negotiation strategies used by top professionals to achieve win-win outcomes while building stronger business relationships.",
		// keyPoints: [
		//     "Psychology of persuasion and influence",
		//     "Preparation strategies for successful negotiations",
		//     "Advanced negotiation tactics and techniques",
		//     "Building long-term partnerships through negotiation",
		//     "Handling difficult situations and challenging personalities"
		// ],
		// audience: "Sales professionals, business leaders, procurement managers, and anyone who negotiates as part of their role."
	},
	{
		title: "LEADERSHIP EXCELLENCE",
		subtitle: "Building High-Performance Teams and Culture",
		// description: "Develop the leadership skills needed to inspire teams, drive performance, and create a culture of excellence in your organization.",
		image: "https://bestkeynotespeakersingapore.com/wp-content/uploads/2025/09/getting-personal-with-on-device-ai.avif",
		color: "#FFFFFF",
		description: "Exceptional leadership is the foundation of organizational success. This keynote explores the core competencies of effective leaders, from emotional intelligence and communication skills to strategic thinking and team development. Learn how to inspire others, drive performance, and create lasting positive change.",
		// keyPoints: [
		//     "Core leadership competencies and skills",
		//     "Building and motivating high-performance teams",
		//     "Emotional intelligence in leadership",
		//     "Strategic thinking and decision-making",
		//     "Creating cultures of accountability and excellence"
		// ],
		// audience: "Managers, team leaders, executives, and aspiring leaders at all organizational levels."
	}
];
