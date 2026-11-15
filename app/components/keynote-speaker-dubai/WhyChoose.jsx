import Button from "../Button";
import AnimatedTitle from "../AnimatedTitle";
import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion";
import useDeviceType from "../../lib/device";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const Features = [
	{
		title: "Global Expertise",
		description:
			"30+ years of experience, 1,000+ brands and programmes delivered in 41 countries.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/vaadin_globe.svg"
				alt="Global expertise of keynote speaker Dubai Dr. Jerome Joseph"
				title="Global expertise of keynote speaker Dubai Dr. Jerome Joseph"
				className="w-18"
			/>
		),
	},
	{
		title: "Thought Leadership",
		description: "Author of 14 books on branding and business.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/books.svg"
				alt="Thought leadership from keynote speaker Dubai Dr. Jerome Joseph"
				title="Thought leadership from keynote speaker Dubai Dr. Jerome Joseph"
				className="w-22 h-22"
			/>
		),
	},
	{
		title: "Dynamic Speaker",
		description:
			"Captivating audiences with compelling stories and actionable insights.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/lsicon_microphone-filled.svg"
				alt="Dynamic keynote speaker Dubai Dr. Jerome Joseph"
				title="Dynamic keynote speaker Dubai Dr. Jerome Joseph"
				className="w-18"
			/>
		),
	},
	{
		title: "Business-Focused AI Perspective",
		description:
			"Connects AI with leadership, branding, sales and marketing.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/ri_speak-ai-fill.svg"
				alt="Business-focused AI perspective from keynote speaker Dubai"
				title="Business-focused AI perspective from keynote speaker Dubai"
				className="w-18"
			/>
		),
	},
	{
		title: "Programme Reach",
		description:
			"More than 1.2 million people impacted through his programmes.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/fluent_people-team-32-filled.svg"
				alt="Programme reach of keynote speaker Dubai Dr. Jerome Joseph"
				title="Programme reach of keynote speaker Dubai Dr. Jerome Joseph"
				className="w-18"
			/>
		),
	},
	{
		title: "Hall of Fame Speaker",
		description: "Recognised as a Hall of Fame Speaker.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/material-symbols_award-star-rounded.svg"
				alt="Hall of Fame keynote speaker Dubai Dr. Jerome Joseph"
				title="Hall of Fame keynote speaker Dubai Dr. Jerome Joseph"
				className="w-18"
			/>
		),
	},
	{
		title: "CEO-Level Insights",
		description:
			"Former CEO of a publicly listed brand agency, bringing strategy and execution together.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/fluent_arrow-growth-20-filled.svg"
				alt="CEO-level insights from keynote speaker Dubai"
				title="CEO-level insights from keynote speaker Dubai"
				className="w-18"
			/>
		),
	},
	{
		title: "Academic Excellence",
		description: "Doctoral research in brand, leadership and culture.",
		icon: (
			<img loading="lazy" decoding="async"
				src="/svg/streamline_graduation-cap-solid.svg"
				alt="Academic excellence of keynote speaker Dubai in brand and leadership"
				title="Academic excellence of keynote speaker Dubai in brand and leadership"
				className="w-18"
			/>
		),
	},
];

const WhyChoose = ({ discoverMore = true }) => {
	const { isMobile } = useDeviceType();

	return (
		<motion.div
			initial={false}
			transition={{ duration: 0.1 }}
			className="bg-dark-100 text-white relative overflow-x-clip"
		>
			<div
				className={`max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 ${
					discoverMore ? "py-[60px] md:py-[80px]" : "py-[40px]"
				} relative z-10`}
			>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto">
					<SectionTitle
						text="WHY ORGANISATIONS CHOOSE DR. JEROME JOSEPH"
						className="uppercase text-white sf-inter-heading text-center text-xl sm:text-2xl md:text-5xl font-bold pb-2 px-1 leading-snug md:whitespace-nowrap"
					/>
					<AnimatedTitle
						title="BUSINESS INSIGHT. GLOBAL EXPERIENCE."
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-4 max-w-3xl mx-auto">
						Dr. Jerome brings brand strategy, business leadership and human
						insight to AI training, connecting AI with leadership, sales,
						marketing and branding.
					</div>
				</div>
				<div className="mb-4 w-full">
					{!isMobile ? <FeaturesSection /> : <FeaturesSectionMobile />}
				</div>
				{discoverMore && (
					<div className="flex justify-center">
						<Link to={`${Routespath.about}`} prefetch="intent">
							<Button text="Discover more" size="large" />
						</Link>
					</div>
				)}
			</div>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/star_1.png"
				alt=""
				className="absolute z-0 right-0 top-[40%] max-w-[36%] lg:max-w-none pointer-events-none select-none"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/star_2.png"
				alt=""
				className="absolute z-0 left-0 top-[10%] max-w-[36%] lg:max-w-none pointer-events-none select-none"
			/>
		</motion.div>
	);
};

export default WhyChoose;

const FeaturesSection = () => {
	return (
		<div className="grid grid-cols-2 md:grid-cols-4 gap-0 py-6 w-full overflow-hidden">
			{Features.map((feature, index) => (
				<motion.div
					key={`index_${index}`}
					initial={false}
					transition={{
						duration: 0.5,
						delay: index * 0.1,
						ease: "easeOut",
					}}
					className={`py-9 relative group border-white/10 ${
						index % 4 !== 0 ? "lg:border-l" : ""
					} ${index >= 4 ? "lg:border-t" : ""}`}
				>
					<motion.div
						className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2"
						initial={{ opacity: 0 }}
						whileHover={{ opacity: 1 }}
						transition={{ duration: 0.3 }}
					>
						<div className="w-40">
							<motion.div
								className="bg-white/60 h-20 w-20 -z-1 rounded-full blur-2xl"
								animate={{
									scale: [1, 1.2, 1],
									opacity: [0.4, 0.6, 0.4],
								}}
								transition={{
									duration: 2,
									repeat: Infinity,
									ease: "easeInOut",
								}}
							/>
							<motion.div
								className="bg-white/60 h-16 w-16 -z-1 rounded-full ms-auto blur-xl"
								animate={{
									scale: [1, 1.1, 1],
									opacity: [0.3, 0.5, 0.3],
								}}
								transition={{
									duration: 2,
									repeat: Infinity,
									ease: "easeInOut",
									delay: 0.5,
								}}
							/>
						</div>
					</motion.div>
					<motion.div
						className="flex justify-center align-middle mb-8"
						whileHover={{ scale: 1.1 }}
						transition={{ duration: 0.2 }}
					>
						<div className="w-18">{feature.icon}</div>
					</motion.div>
					<motion.div
						className="text-center text-xl font-bold mb-5 relative z-10 px-8"
						whileHover={{ y: -2 }}
						transition={{ duration: 0.2 }}
					>
						<span className="inline-block text-white">{feature.title}</span>
					</motion.div>
					<motion.p
						className="text-center text-sm text-white/60 max-w-xs mx-auto relative z-10 px-6 xl:px-8"
						initial={{ opacity: 0.6 }}
						whileHover={{ opacity: 1 }}
						transition={{ duration: 0.2 }}
					>
						{feature.description}
					</motion.p>
				</motion.div>
			))}
		</div>
	);
};

const FeaturesSectionMobile = () => {
	return (
		<div className="grid grid-cols-2 md:grid-cols-4 gap-0 py-6 w-full overflow-hidden">
			{Features.map((feature, index) => (
				<div
					key={index}
					className={`py-9 relative group border-white/20 ${
						index % 2 !== 0 ? "border-l" : ""
					} ${index >= 2 ? "border-t" : ""}`}
				>
					<div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
						<div className="w-40">
							<div className="bg-white/60 h-20 w-20 -z-1 rounded-full blur-2xl" />
							<div className="bg-white/60 h-16 w-16 -z-1 rounded-full ms-auto blur-xl" />
						</div>
					</div>
					<div className="flex justify-center align-middle mb-4">
						<div className="w-12">{feature.icon}</div>
					</div>
					<div className="text-center text-lg font-bold mb-4 relative z-10 px-4 sm:px-8">
						<span className="inline-block text-white">{feature.title}</span>
					</div>
					<p className="text-center text-sm text-white/60 max-w-xs mx-auto relative z-10 px-4 sm:px-6">
						{feature.description}
					</p>
				</div>
			))}
		</div>
	);
};
