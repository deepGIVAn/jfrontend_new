import SectionTitle from "../SectionTitle";
import { useState } from "react";
import ProgrammeDetailPopup from "./ProgrammeDetailPopup";
import ProgrammeCard from "./ProgrammeCard";

const leadershipPrograms = [
	{
		title: "Purpose-Driven Leadership™",
		subtitle: "Creating Leaders Who Inspire Belief, Alignment, and Performance",
		popupTitle: "Purpose-Driven Leadership™: Creating Leaders Who Inspire Belief, Alignment, and Performance",
		synopsis:
			"People give their best when they understand why. This leadership training in Singapore helps your leaders connect purpose to real decisions, so teams believe in the direction instead of simply following instructions.",
		outcomes: [
			"Clarify personal leadership purpose and values",
			"Align leadership behaviour with company direction",
			"Use purpose to build belief and commitment",
		],
		idealFor: [
			"Senior leaders and leadership teams",
			"People managers and functional leaders",
			"Singapore organisations going through change",
		],
		imageUrl: "/images/purpose-driven-leadership.png",
		imageAlt: "Purpose-Driven Leadership training Singapore",
		color: "#564FFD",
	},
	{
		title: "Executive Presence Mastery™",
		subtitle: "Commanding Respect, Credibility, and Influence",
		popupTitle: "Executive Presence Mastery™: Commanding Respect, Credibility, and Influence",
		synopsis:
			"Senior rooms decide about you in the first few minutes. This programme builds the presence that earns attention and respect, so your leaders stay composed, speak clearly and are taken seriously by boards and clients.",
		outcomes: [
			"Build confidence, composure and leadership gravitas",
			"Communicate with authority in high-stakes moments",
			"Grow credibility with senior stakeholders",
		],
		idealFor: [
			"Senior leaders and executives",
			"High-potential and emerging leaders",
			"Client-facing leaders in Singapore",
		],
		imageUrl: "/images/executive-presence-mastery.png",
		imageAlt: "Executive Presence Mastery training Singapore",
		color: "#FF6C3B",
	},
	{
		title: "Powerful Presentations",
		subtitle: "Presenting with Clarity, Confidence, and Executive Impact",
		popupTitle: "Powerful Presentations: Presenting with Clarity, Confidence, and Executive Impact",
		synopsis:
			"A good idea can still die in a bad presentation. This corporate training in Singapore helps leaders build a clear message and deliver it with confidence, so decisions get made in the room.",
		outcomes: [
			"Structure a presentation for clarity and persuasion",
			"Use storytelling to hold attention",
			"Deliver and handle questions with control",
		],
		idealFor: [
			"Leaders, executives and people managers",
			"Client-facing professionals",
			"Teams presenting strategy, results or proposals",
		],
		imageUrl: "/images/powerful-presentations.png",
		imageAlt: "Powerful Presentations corporate training Singapore",
		color: "#83BF4F",
	},
	{
		title: "Story to Influence™",
		subtitle: "Using Strategic Storytelling to Lead, Inspire, and Drive Change",
		popupTitle: "Story to Influence™: Using Strategic Storytelling to Lead, Inspire, and Drive Change",
		synopsis:
			"Numbers explain a change. Stories make people accept it. This programme helps your leaders tell the story behind the strategy, so teams move with them rather than wait and watch.",
		outcomes: [
			"Craft stories that align vision, values and action",
			"Explain complex ideas with clarity and feeling",
			"Use storytelling to lead change",
		],
		idealFor: [
			"Senior leaders and leadership teams",
			"Managers driving change",
			"Singapore organisations communicating a new direction",
		],
		imageUrl: "/images/story-to-influence.jpg",
		imageAlt: "Story to Influence leadership storytelling training Singapore",
		color: "#F2B200",
	},
];

export default function Leadership() {
	const areaTitle = "Leadership Training and Executive Presence";
	const areaSubtitle =
		"Help leaders explain decisions, give their teams a clear direction and communicate confidently in important meetings and presentations.";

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
			<div className="w-full bg-dark-100 text-white relative" id="leadership-training">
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
							{leadershipPrograms.map((item, index) => (
								<ProgrammeCard
									key={`leadership_card_${index}`}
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
