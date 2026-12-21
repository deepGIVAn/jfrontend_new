import { Link } from "@remix-run/react";
import clsx from "clsx";
import { Routespath } from "../../lib/routes";
import Button from "../Button";
import SectionTitle from "../SectionTitle";

const FEATURES = [
	{
		title: "Global Expertise",
		description: "30+ years working with 1,000+ brands in 41 countries.",
		icon: "vaadin_globe",
		alt: "Globe icon: global expertise of Dr. Jerome Joseph, keynote speaker in Malaysia",
	},
	{
		title: "Thought Leadership",
		description: "Author of 14 best-selling books shaping the future of branding.",
		icon: "books",
		alt: "Books icon: branding author and keynote speaker in Malaysia",
	},
	{
		title: "Dynamic Speaker",
		description: "Captivating audiences with compelling stories and actionable insights.",
		icon: "lsicon_microphone-filled",
		alt: "Microphone icon: dynamic keynote speaker for events in Malaysia",
	},
	{
		title: "AI Innovator",
		description: "Pioneering AI-driven solutions in branding, sales, and marketing.",
		icon: "ri_speak-ai-fill",
		alt: "AI icon: AI keynote speaker in Malaysia",
	},
	{
		title: "Real Transformation",
		description: "Over 1.2 million lives impacted through his programs.",
		icon: "fluent_people-team-32-filled",
		alt: "Team icon: corporate training in Malaysia with Dr. Jerome Joseph",
	},
	{
		title: "Hall of Fame Speaker",
		description: "Delivering high-impact, unforgettable presentations.",
		icon: "material-symbols_award-star-rounded",
		alt: "Award icon: Hall of Fame keynote speaker for Malaysia",
	},
	{
		title: "CEO-Level Insights",
		description: "Former CEO of a publicly-listed agency, bridging strategy with execution.",
		icon: "fluent_arrow-growth-20-filled",
		alt: "Growth chart icon: business and leadership speaker in Malaysia",
	},
	{
		title: "Academic Excellence",
		description: "Doctoral thesis revolutionising brand, leadership and culture.",
		icon: "streamline_graduation-cap-solid",
		alt: "Graduation cap icon: doctoral research behind his keynotes in Malaysia",
	},
];

/**
 * This page's own version of the landing template's Why Choose section.
 * Changes here do not affect any other page.
 */
export default function WhyChoose() {
	return (
		<section id="why-choose" className="bg-dark-100 text-white relative overflow-x-clip scroll-mt-20">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] pb-[60px] md:py-[80px] relative z-10">
				<div className="max-w-2xl m-auto px-4 xl:px-0">
					<SectionTitle
						text="WHY CHOOSE Dr. Jerome ?"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold pb-2"
					/>
					<p
						className="heading-class uppercase sf-inter-heading text-center text-base md:text-2xl font-bold !leading-none mb-4"
						style={{ textShadow: "0px -5px 33px rgba(255, 255, 255, 0.4)" }}
					>
						Proven Results. Global Impact
					</p>
					<p className="text-sm md:text-lg text-white/60 font-medium text-center mb-4">
						From electrifying keynotes to strategic boardroom insights, discover why leading global brands trust Dr. Jerome
						Joseph.
					</p>
				</div>
				<ul className="mb-4 grid grid-cols-2 lg:grid-cols-4 py-6">
					{FEATURES.map((feature, index) => (
						<li
							key={feature.title}
							className={clsx(
								"group relative flex flex-col items-center px-4 lg:px-2 py-9 text-center border-white/10",
								index % 2 === 1 && "border-l",
								index % 4 !== 0 && "lg:border-l",
								index > 1 && "border-t",
								index < 4 && "lg:border-t-0",
							)}
						>
							{/* Soft light behind the item under the pointer */}
							<span
								aria-hidden="true"
								className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
							/>
							<span className="relative flex h-14 lg:h-[72px] items-center justify-center mb-4 lg:mb-7">
								<img
									src={`/svg/${feature.icon}.svg`}
									alt={feature.alt}
									loading="lazy"
									decoding="async"
									className="max-h-full w-12 lg:w-[72px] object-contain transition-transform duration-200 group-hover:scale-110"
								/>
							</span>
							<h3 className="relative text-lg lg:text-xl font-bold leading-snug text-white mb-3 lg:mb-5">{feature.title}</h3>
							<p className="relative mx-auto max-w-[270px] text-sm text-white/65 text-balance transition-colors duration-200 group-hover:text-white">
								{feature.description}
							</p>
						</li>
					))}
				</ul>
				<div className="flex justify-center">
					<Link to={Routespath.about} prefetch="intent">
						<Button text="Discover more" size="large" />
					</Link>
				</div>
			</div>
			<img loading="lazy" decoding="async" src="/images/star_1.png" alt="" className="absolute z-0 right-0 top-[40%]" />
			<img loading="lazy" decoding="async" src="/images/star_2.png" alt="" className="absolute z-0 left-0 top-[10%]" />
		</section>
	);
}
