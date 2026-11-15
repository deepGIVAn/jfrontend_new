import SectionTitle from "../SectionTitle";
import { useState } from "react";
import ProgrammeDetailPopup from "./ProgrammeDetailPopup";
import ProgrammeCard from "./ProgrammeCard";

const salesPrograms = [
	{
		title: "Sell the Brand™",
		subtitle: "A Consultative, Trust-Based Approach to Sales Success",
		popupTitle: "Sell the Brand™: A Consultative, Trust-Based Approach to Sales Success",
		synopsis:
			"Your team knows the product. What clients are really deciding is whether to trust them. This sales training in Singapore helps your people lead with the brand promise, explain value in the client's words and be treated as advisers, not vendors.",
		outcomes: [
			"Use brand credibility to open stronger conversations",
			"Move from transactional pitching to value-driven selling",
			"Build trust that carries across the whole sales journey",
		],
		idealFor: [
			"Sales professionals and relationship managers",
			"Sales leaders and enablement teams",
			"Singapore teams selling in crowded markets",
		],
		imageUrl: "/images/sell-the-brand.webp",
		imageAlt: "Sell the Brand consultative sales training Singapore",
		color: "#564FFD",
	},
	{
		title: "Consultative Selling",
		subtitle: "Shifting from Pitching Products to Solving Problems",
		popupTitle: "Consultative Selling: Shifting from Pitching Products to Solving Problems",
		synopsis:
			"Nothing loses a deal faster than pitching before you understand the problem. This programme teaches your team to ask first, listen properly and frame value, so clients feel understood instead of sold to.",
		outcomes: [
			"Ask questions that uncover the real business issue",
			"Lead client-centred, value-driven conversations",
			"Position your team as trusted advisers",
		],
		idealFor: [
			"Consultative sales professionals and advisers",
			"Relationship managers and account teams",
			"Singapore teams handling complex sales",
		],
		imageUrl: "/images/consultative-selling.webp",
		imageAlt: "Consultative Selling corporate training Singapore",
		color: "#FF6C3B",
	},
	{
		title: "Powerful Negotiations™",
		subtitle: "Driving Confident, Win-Win Outcomes",
		popupTitle: "Powerful Negotiations™: Driving Confident, Win-Win Outcomes",
		synopsis:
			"Most margin disappears in the last conversation. This negotiation training gives your team the preparation and confidence to hold value under pressure, without turning the relationship into a fight over price.",
		outcomes: [
			"Prepare properly before a complex negotiation",
			"Protect value while handling objections",
			"Reach win-win outcomes without unnecessary concessions",
		],
		idealFor: [
			"Sales professionals and negotiators",
			"Relationship managers and advisers",
			"Commercial teams in Singapore under margin pressure",
		],
		imageUrl: "/images/negotiations.jpg",
		imageAlt: "Powerful Negotiations training Singapore",
		color: "#83BF4F",
	},
	{
		title: "The Future of Selling™",
		subtitle: "Thriving in the Age of AI and Digital Disruption",
		popupTitle: "The Future of Selling™: Thriving in the Age of AI and Digital Disruption",
		synopsis:
			"Buyers already know your competitors before they meet you. This programme shows your team how selling has changed with AI and digital research, and where a human conversation still decides who wins.",
		outcomes: [
			"Sell to better informed, faster moving buyers",
			"Adapt to digital, hybrid and AI-enabled selling",
			"Strengthen credibility and trust-based influence",
		],
		idealFor: [
			"Sales leaders and commercial heads",
			"Client-facing professionals",
			"Singapore organisations rethinking how they sell",
		],
		imageUrl: "/images/future-of-selling.png",
		imageAlt: "The Future of Selling AI sales training Singapore",
		color: "#F2B200",
	},
];

export default function SalesTraining({ areaNav = null }) {
	const sectionTitle = "Corporate Training by Area";
	const sectionSubtitle =
		"Each programme below can be delivered on its own or combined with others. Tap a programme for a short overview.";
	const areaTitle = "Sales Training";
	const areaSubtitle =
		"Help salespeople understand what buyers need, explain the value of your offer and handle difficult conversations with confidence.";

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
			<div className="w-full bg-dark-100 text-white relative" id="sales-training">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[50px] pb-[20px] md:pt-[70px] md:pb-[20px] px-4 xl:px-0 relative z-[5]">
					<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						<SectionTitle
							text={sectionTitle}
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-8 md:mb-10">
							{sectionSubtitle}
						</div>
						{areaNav}
						<div className="pt-6 md:pt-10 lg:pt-12">
							<SectionTitle
								text={areaTitle}
								className="uppercase text-white sf-inter-heading text-center text-xl md:text-3xl font-bold mb-3"
							/>
							<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
								{areaSubtitle}
							</div>
						</div>
					</div>
				</div>
				<div className="py-0 pb-[40px] md:py-[1rem] overflow-x-hidden md:pb-[50px] relative z-[5]">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 items-stretch">
							{salesPrograms.map((item, index) => (
								<ProgrammeCard
									key={`sales_card_${index}`}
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
