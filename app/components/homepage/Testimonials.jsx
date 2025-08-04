import { useMemo, useRef } from "react";
import Button from "../Button";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import AnimatedTitle from "../AnimatedTitle";
import gsap from "gsap";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import SectionTitleH4 from "../SectionTitleH4";
// import { ScrollTrigger } from "gsap/all";
// gsap.registerPlugin(ScrollTrigger);

export const CARDS1 = [
	{
		name: "Daniel",
		initial: "D",
		review:
			"Jerome helped us to develop a brand and created awareness of what co-working is about. He advised me at a professional and personal level on certain key turning points in the growth of the company.",
		designation: "Founder | Co-Work, SG",
	},
	{
		initial: "A",
		review:
			"It was mind-blowing, the content was very rich and he gave us a new perspective!",
		name: "Ahmed",
		designation: "Head of Business HR | Bank of Maldives",
	},
	{
		initial: "A",
		review: "That is one speaker I want to get onto the stage!",
		name: "Afeef",
		designation: "President | Maldives Association for HR Professionals",
	},
	{
		initial: "J",
		review:
			"If you are looking for someone who will dig deep for the message that needs to get across, I have no doubt that Jerome Joseph is the man for the job!",
		name: "Joe",
		designation: "Celebrity Radio Host",
	},
	{
		initial: "A",
		review:
			"Jerome is THE brand guy!",
		name: "Andrew Bryant",
		designation: "Self-leadership Coach",
	},
	{
		initial: "R",
		review:
			"The session was fantastic! He explained the concepts very clearly and every participant participated with enthusiasm!",
		name: "Raja",
		designation: "Senior Leader | Dr. Reddy's",
	},
];

export const CARDS2 = [
	{
		initial: "S",
		review:
			"What I liked most of all that you really inspired with that with the idea of the brand you really explained how it is how important it is and thank you for that and you give it was really the so to say the instruments how we can improve how can work for for the brands.",
		name: "",
		designation: "Senior Executive | MNC from Russia",
	},
	{
		initial: "D",
		review:
			"Jerome has been very instrumental in giving us insights and his views on the latest trends and I highly recommend it for this particular training.",
		name: "",
		designation: "Division Head | AI and Sales Workshop attendee",
	},
	{
		initial: "H",
		review:
			"Jerome's presentation style is very energetic and very easy to understand.",
		name: "",
		designation: "HRD | Digital and AI Workshop attendee",
	},
	{
		initial: "S",
		review:
			"He is very clear, he understands his audience!",
		name: "",
		designation: "Sales Leader | AI Masterclass attendee",
	},
	{
		initial: "C",
		review:
			"The insights and strategies were not only practical, but tailored specifically to what we, as real estate professionals need.",
		name: "Chang Huan",
		designation: "Sr. Associate Director | Propnex",
	},
	{
		initial: "H",
		review:
			"Dr Jerome's teaching style is fun and engaging, making complex ideas easy to understand and apply.",
		name: "Herbert",
		designation: "Social Media/ Digital Marketer",
	},
	{
		initial: "T",
		review:
			"Attending Dr. Jerome Joseph's branding workshop was a game-changer for me!",
		name: "Travis",
		designation: "Financial Wealth Architect",
	},
];

export const CARDS3 = [
	{
		initial: "C",
		review:
			"I highly recommend Jerome for any speaking engagements related to branding. He possesses a deep understanding of branding principles and has a remarkable ability to communicate complex concepts in an engaging and accessible manner!",
		name: "Carrie",
		designation: "Top Financial Consultant | GEFA",
	},
	{
		initial: "Y",
		review:
			"On a personal level, working with Dr Jerome has been an enriching experience.",
		name: "Yong Chuan",
		designation: "Sr. Executive Financial Consultant | MDRT, COT 2025",
	},
	{
		initial: "M",
		review:
			"I have gained a better understanding of how to establish a brand identity, connect with target audiences, and cultivate a sustainable brand image.",
		name: "Mabel",
		designation: "Director of Financial Services | Great Eastern",
	},
	{
		initial: "X",
		review:
			"It was an insightful and transformative experience! We look forward to working with him again!",
		name: "Xavier",
		designation: "Prog Facilitator and Operations Lead | ACTA",
	},
	{
		initial: "C",
		review:
			"He is a top-notch professional speaker, a leader who walks his talk, and a business partner anyone can rely on even in challenging times.",
		name: "Cham",
		designation: "Business Training and Development | Tiktok",
	},
	{
		initial: "X",
		review:
			"Jerome is naturally charismatic and brings forth an energy that invigorates! I enjoyed being coached by him.",
		name: "XY",
		designation: "Head of Sales, APAC | Dynamic Yield",
	},
];

// const ELEMENTS = [...CARDS, ...CARDS];

const VerticalMarquee = ({ isReversed = false, className, ELEMENTS }) => {
	const movingContainer = useRef(null);
	const timeline = useRef(null);

	useGSAP(
		() => {
			const setupInfiniteMarqueeTimeline = () => {
				gsap.set(movingContainer.current, {
					yPercent: isReversed ? -50 : 0,
				});
				timeline.current = gsap
					.timeline({
						defaults: { ease: "none", repeat: -1 },
					})
					.to(movingContainer.current, {
						yPercent: isReversed ? 0 : -50,
						duration: 30,
					})
					.set(movingContainer.current, { yPercent: 0 });
			};

			setupInfiniteMarqueeTimeline();
		},
		{ dependencies: [isReversed] }
	);

	let timelineTimeScaleTween = useRef(null);

	const onPointerEnter = () => {
		if (!timeline.current) return;
		timelineTimeScaleTween.current?.kill();
		timelineTimeScaleTween.current = gsap.to(timeline.current, {
			timeScale: 0.25,
			duration: 0.4,
		});
	};

	const onPointerLeave = () => {
		if (!timeline.current) return;
		timelineTimeScaleTween.current?.kill();
		timelineTimeScaleTween.current = gsap.to(timeline.current, {
			timeScale: 1,
			duration: 0.2,
		});
	};

	const list = useMemo(
		() => (
			<div className={clsx("flex-col w-full items-center gap-5 bg-transparent", className)}>
				{ELEMENTS.map((item, index) => (
					<div
						key={index}
						className={clsx(
							"relative w-full max-w-full rounded-2xl border border-gray-600 px-4 py-4 last:mb-5 text-white bg-white/10 backdrop-blur-3xl  border-white/15"
						)}
						style={{
							// height: "100px",
							// width: "300",
							// background: "rgba(255, 255, 255, 0.3)", // Transparent white
							// backdropFilter: "blur(10px)", // Apply the blur effect
							// WebkitBackdropFilter: "blur(10px)", // For Safari support
							boxShadow: "0 12px 12px rgba(0, 0, 0, 0.1)", // Optional shadow for depth
						}}
					>
						<blockquote>
							<div className="flex justify-center items-center font-medium  bg-dark-100 text-white h-[2.5rem] w-[2.5rem] rounded-full mb-5">
								{item.initial}
							</div>
							<div className="relative z-20 text-sm leading-[1.6] text-white font-medium">
								{item.review}
							</div>
							<div className="my-5 border-t border-white/25"></div>
							<div className="relative z-20 mt-6 flex flex-col">
								<span className="text-md leading-[1.2] mb-2 text-white font-medium">
									{item.name}
								</span>
								<span className="text-sm leading-none md:leading-[1.2] text-white/60 font-medium">
									{item.designation}
								</span>
							</div>
						</blockquote>
					</div>
				))}
			</div>
		),
		[]
	);

	return (
		<>
			<div
				className="max-h-full select-none overflow-hidden"
				onPointerEnter={onPointerEnter}
				onPointerLeave={onPointerLeave}
				style={{
					maskImage:
						"linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
				}}
			>
				<div ref={movingContainer} className="flex flex-col w-full">
					{list}
					{list}
				</div>
			</div>
		</>
	);
};

const Testimonials = () => {
	return (
		<div className="bg-dark-100 text-white relative">
			<div className="pt-[80px] pb-[40px] relative z-10">
				<div className="max-w-4xl m-auto px-4 xl:px-0">
					<SectionTitleH4
						text="Testimonials"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
					/>
					<AnimatedTitle
						title="trusted by brands & leaders worldwide"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md !md:text-2xl !mb-4 !leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
						See how Dr. Jerome has impacted organizations and individuals with
						his work. Real stories of transformation and success from top
						professionals across industries.
					</div>
				</div>
				<div className="container py-[40px] max-w-6xl 2xl:max-w-[1440px] mx-auto">
					<div className="relative flex h-[840px] w-full">
						<div
							className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 h-[840px]"
							style={{
								background:
									"radial-gradient(circle at bottom right, #0A0B11, transparent)",
							}}
						>
							<VerticalMarquee className={'hidden md:flex'} ELEMENTS={[...CARDS1, ...CARDS1]} />
							<VerticalMarquee isReversed className={'flex'} ELEMENTS={[...CARDS2, ...CARDS2]} />
							<VerticalMarquee className={'hidden xl:flex'} ELEMENTS={[...CARDS3, ...CARDS3]} />
						</div>
					</div>
				</div>
				<div className="flex justify-center">
					<Link to={`${Routespath.contact}`} prefetch="intent">
						<Button text="Join Them" size="large" />
					</Link>
				</div>
			</div>
			<img src="/images/ecc.png" alt="ecc" className="absolute -top-96 left-0 -z-1" />
		</div>
	);
};

export default Testimonials;
