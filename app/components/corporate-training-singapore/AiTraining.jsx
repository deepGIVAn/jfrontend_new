import SectionTitle from "../SectionTitle";
import { useState } from "react";
import ProgrammeDetailPopup from "./ProgrammeDetailPopup";
import ProgrammeCard from "./ProgrammeCard";

const aiPrograms = [
	{
		title: "AI Mastery",
		subtitle: "Practical AI Skills, Tools, and Frameworks for Real-World Application",
		popupTitle: "AI Mastery: Practical AI Skills, Tools, and Frameworks for Real-World Application",
		synopsis:
			"Most teams have opened an AI tool once and gone back to old habits. This hands-on AI training in Singapore builds real skill with tools, prompts and frameworks, using your team's own daily tasks.",
		outcomes: [
			"Build AI confidence across the team",
			"Apply AI to everyday business and leadership tasks",
			"Use prompt frameworks that improve output quality",
		],
		idealFor: [
			"Leaders and managers at all levels",
			"Sales, marketing and operations teams",
			"Singapore organisations starting with AI",
		],
		imageUrl: "/images/ai-mastery.png",
		imageAlt: "AI Mastery corporate training Singapore",
		color: "#564FFD",
	},
	{
		title: "AI-Driven Leadership",
		subtitle: "Leading Confidently in an AI-Enabled World",
		popupTitle: "AI-Driven Leadership: Leading Confidently in an AI-Enabled World",
		synopsis:
			"Leaders are being asked to approve AI decisions nobody has trained them for. This programme helps them judge where AI belongs, guide their teams through it and keep trust and human judgement intact.",
		outcomes: [
			"See how AI is reshaping leadership and decisions",
			"Lead AI-enabled teams with clarity and accountability",
			"Support responsible, values-driven AI adoption",
		],
		idealFor: [
			"Senior leaders and people managers",
			"HR, L&D and transformation leaders",
			"Singapore leadership teams facing AI change",
		],
		imageUrl: "/images/ai-driven-leadership.webp",
		imageAlt: "AI-Driven Leadership training Singapore",
		color: "#FF6C3B",
	},
	{
		title: "AI-Driven Marketing",
		subtitle: "Using AI to Drive Smarter, Faster, and Scalable Growth",
		popupTitle: "AI-Driven Marketing: Using AI to Drive Smarter, Faster, and Scalable Growth",
		synopsis:
			"Small marketing teams are expected to produce like big ones. This programme shows where AI genuinely saves time across research, content and campaigns, and where the brand still needs a human decision.",
		outcomes: [
			"Apply AI across marketing planning and execution",
			"Improve content, campaigns and performance tracking",
			"Scale output without diluting the brand",
		],
		idealFor: [
			"Marketing and brand leaders",
			"Digital and growth marketing teams",
			"Singapore teams doing more with fewer people",
		],
		imageUrl: "/images/ai-driven-marketing.png",
		imageAlt: "AI-Driven Marketing training Singapore",
		color: "#83BF4F",
	},
	{
		title: "AI & the Future of Work™",
		subtitle: "Driving Productivity, Innovation, and Human-AI Collaboration",
		popupTitle: "AI & the Future of Work™: Driving Productivity, Innovation, and Human-AI Collaboration",
		synopsis:
			"Roles are changing faster than job descriptions can keep up. This programme helps leaders and HR see which work AI can take on, which work still needs people, and what skills the team needs next.",
		outcomes: [
			"Understand how AI is reshaping jobs and skills",
			"Find workflows where AI improves productivity",
			"Redesign work around people and AI together",
		],
		idealFor: [
			"HR, L&D and workforce planning teams",
			"Senior and transformation leaders",
			"Singapore organisations planning ahead",
		],
		imageUrl: "/images/future-of-selling.png",
		imageAlt: "AI and the Future of Work training Singapore",
		color: "#F2B200",
	},
];

export default function AiTraining() {
	const areaTitle = "AI Training for Business";
	const areaSubtitle =
		"For organisations starting or scaling AI adoption. Related reading: AI programmes for teams and managers. For sales teams specifically, see AI training for sales teams.";

	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupData, setPopupData] = useState(null);

	const closePopup = () => {
		setPopupData(null);
		setIsPopupOpen(false);
	};

	const openPopup = (programData) => {
		if (!programData) return;
		setPopupData(programData);
		setIsPopupOpen(true);
	};

	return (
		<>
			<div className="w-full bg-dark-100 text-white relative" id="ai-training">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[10px] pb-[20px] md:pt-[24px] md:pb-[20px] px-4 xl:px-0 relative z-[5]">
					<div className="max-w-5xl 2xl:max-w-6xl m-auto pt-4 md:pt-6">
						<SectionTitle
							text={areaTitle}
							className="uppercase text-white sf-inter-heading text-center text-xl md:text-3xl font-bold mb-3"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							{areaSubtitle}
						</div>
					</div>
				</div>
				<div className="py-0 pb-[40px] md:py-[1rem] overflow-x-hidden md:pb-[50px] relative z-[5]">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 items-stretch">
							{aiPrograms.map((item, index) => (
								<ProgrammeCard
									key={`ai_card_${index}`}
									item={item}
									onKnowMore={openPopup}
								/>
							))}
						</div>
					</div>
				</div>

				<img loading="lazy" decoding="async" src="/images/key_ellipse.png" alt="" className="absolute right-0 top-[-10rem] z-[1]" />
				<img loading="lazy" decoding="async" src="/images/choose_left.png" alt="" className="absolute left-0 top-[-5rem] z-[1]" />
			</div>

			<ProgrammeDetailPopup
				isOpen={isPopupOpen}
				onClose={closePopup}
				data={popupData}
			/>
		</>
	);
}
