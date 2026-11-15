import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { useState, lazy, Suspense } from "react";
import ProgrammeDetailPopup from "./ProgrammeDetailPopup";
import ProgrammeCard from "./ProgrammeCard";

const ContactPopup = lazy(() => import("../ContactPopup"));

const brandPrograms = [
	{
		title: "TURN ME ON™: Personal Brand Mastery",
		subtitle: "Building Visibility, Credibility, and Authority",
		popupTitle: "TURN ME ON™: Personal Brand Mastery — Building Visibility, Credibility, and Authority",
		synopsis:
			"People look you up before they trust you. This signature programme helps professionals decide what they want to be known for and show it consistently, so credibility arrives before the meeting does.",
		outcomes: [
			"Clarify your positioning and value",
			"Build credibility through consistent expression",
			"Strengthen visibility on professional platforms",
		],
		idealFor: [
			"Professionals building visibility and credibility",
			"Sales professionals, advisers and consultants",
			"Leaders and high-potential talent in Singapore",
		],
		imageUrl: "/images/turn-me-on.webp",
		imageAlt: "TURN ME ON Personal Brand Mastery training Singapore",
		color: "#564FFD",
	},
	{
		title: "The Brand Playbook™",
		subtitle: "Game-Changing Brand Strategies to Win in the Marketplace",
		popupTitle: "The Brand Playbook™: Game-Changing Brand Strategies to Win in the Marketplace",
		synopsis:
			"Most brand strategies stop at a slide deck. This flagship programme helps your leadership team agree what makes you different and carry it into culture, customer experience and commercial decisions.",
		outcomes: [
			"Clarify positioning and competitive advantage",
			"Build a brand that earns trust and preference",
			"Turn brand strategy into consistent execution",
		],
		idealFor: [
			"Senior leaders and leadership teams",
			"Brand, marketing and strategy leaders",
			"Singapore organisations seeking brand-led growth",
		],
		imageUrl: "/images/brand-playbook.png",
		imageAlt: "The Brand Playbook corporate training Singapore",
		color: "#FF6C3B",
	},
	{
		title: "Internal Branding™",
		subtitle: "Growing Your Brand from Within",
		popupTitle: "Internal Branding™: Growing Your Brand from Within",
		synopsis:
			"Customers meet your brand through your people, not your brand guidelines. This corporate training in Singapore turns values into behaviour employees can actually use in daily decisions.",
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
		imageUrl: "/images/internal-branding.jpg",
		imageAlt: "Internal Branding corporate training Singapore",
		color: "#83BF4F",
	},
	{
		title: "Branded Customer Experience™",
		subtitle: "Designing Memorable Brand Interactions",
		popupTitle: "Branded Customer Experience™: Designing Memorable Brand Interactions",
		synopsis:
			"When service changes from one team to the next, customers notice. This programme helps your teams design interactions that feel like your brand every time, from first enquiry to after-sales.",
		outcomes: [
			"Translate brand values into customer-facing behaviour",
			"Design consistent, memorable interactions",
			"Spot the moments that shape perception",
		],
		idealFor: [
			"Customer experience and service leaders",
			"Operations and frontline teams",
			"Singapore organisations protecting brand consistency",
		],
		imageUrl: "/images/brand-customer-experience.png",
		imageAlt: "Branded Customer Experience training Singapore",
		color: "#F2B200",
	},
];

export default function Brand() {
	const areaTitle = "Brand, Personal Branding and Customer Experience";
	const areaSubtitle =
		"Help your people turn the brand promise into the way they show up, the decisions they make and the service customers receive.";

	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupData, setPopupData] = useState(null);
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
	const ctaSubject = "Brand, Personal Branding and Customer Experience";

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
			<div className="w-full bg-dark-100 text-white relative" id="brand-training">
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
				<div className="py-0 pb-[60px] md:py-[1rem] overflow-x-hidden md:pb-[80px] relative z-[5]">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 items-stretch">
							{brandPrograms.map((item, index) => (
								<ProgrammeCard
									key={`brand_card_${index}`}
									item={item}
									onKnowMore={openPopup}
								/>
							))}
						</div>

						<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-10 md:mt-16 items-center">
							<a
								href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(ctaSubject)}`}
								target="_blank"
								rel="noreferrer"
							>
								<Button size="largein">
									<div className="flex gap-2 items-center">
										<img loading="lazy" decoding="async"
											src="/svg/mail.svg"
											alt="Email for brand training Singapore"
											title="Email for brand training Singapore"
											className="h-5"
										/>
										Email Us
									</div>
								</Button>
							</a>
							<Button size="largein" onClick={() => setIsContactPopupOpen(true)}>
								<div className="flex gap-2 items-center">
									<img loading="lazy" decoding="async"
										src="/svg/call.svg"
										alt="Schedule brand training consultation Singapore"
										title="Schedule brand training consultation Singapore"
										className="h-5"
									/>
									Schedule a Call
								</div>
							</Button>
							<a
								href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(ctaSubject)}`}
								target="_blank"
								rel="noreferrer"
							>
								<Button size="largein">
									<div className="flex gap-2 items-center">
										<img loading="lazy" decoding="async"
											src="/svg/whatsapp.svg"
											alt="WhatsApp for brand training Singapore"
											title="WhatsApp for brand training Singapore"
											className="h-5"
										/>
										WhatsApp Inquiry
									</div>
								</Button>
							</a>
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

			{isContactPopupOpen && (
				<Suspense fallback={null}>
					<ContactPopup
						isOpen={isContactPopupOpen}
						onClose={() => setIsContactPopupOpen(false)}
					/>
				</Suspense>
			)}
		</>
	);
}
