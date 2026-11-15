import SectionTitle from "../SectionTitle";

const steps = [
	{
		title: "Understand the challenge.",
		text: "Discuss your goals, participants and the situations they face at work.",
	},
	{
		title: "Shape the programme.",
		text: "Select the topics, examples and exercises that fit your team's experience and responsibilities.",
	},
	{
		title: "Practise the skills.",
		text: "Use relevant discussions, exercises and role plays; AI programmes also include hands-on tool practice.",
	},
	{
		title: "Plan the next steps.",
		text: "Identify what participants can apply at work. Coaching or advisory support can be scoped separately when needed.",
	},
];

const imageSrc =
	"/images/corporate-training-singapore/how-we-customise-training.png";

export default function Training() {
	return (
		<section
			className="w-full relative bg-dark-100 text-white overflow-hidden z-[5]"
			id="how-we-customise-training"
		>
			{/* Mobile: image on top — edge fade only, original brightness */}
			<div className="relative md:hidden">
				<img
					src={imageSrc}
					alt="Corporate training session with teams in a conference hall"
					title="How we customise your corporate training"
					className="w-full h-[220px] sm:h-[280px] object-cover object-bottom block"
					loading="lazy"
					decoding="async"
				/>
				{/* Top / bottom edge overlays only — center stays original */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-dark-100 to-transparent"
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-dark-100 to-transparent"
				/>
			</div>

			{/* Desktop / tablet: right background — original image, edge overlays only */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-y-0 right-0 hidden md:block w-[62%] lg:w-[58%] xl:w-[54%] z-0"
			>
				{/* Original image — no brightness / contrast filters */}
				<img loading="lazy" decoding="async"
					src={imageSrc}
					alt=""
					className="absolute inset-0 w-full h-full object-cover object-bottom"
				/>

				{/* Left edge only — merges into text side, does not wash the center */}
				<div className="absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-dark-100 via-dark-100/55 to-transparent" />

				{/* Top / bottom edge only — flawless merge with sections above / below */}
				<div className="absolute inset-x-0 top-0 h-24 lg:h-28 bg-gradient-to-b from-dark-100 via-dark-100/70 to-transparent" />
				<div className="absolute inset-x-0 bottom-0 h-24 lg:h-28 bg-gradient-to-t from-dark-100 via-dark-100/70 to-transparent" />
			</div>

			{/* Content */}
			<div className="relative z-10 max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-6 pb-10 md:py-14 lg:py-16 xl:py-20 min-w-0">
				<div className="w-full md:w-[54%] lg:w-[50%] xl:w-[48%] min-w-0">
					<SectionTitle
						text="How We Customise Your Training"
						className="uppercase text-white sf-inter-heading text-2xl md:text-3xl xl:text-4xl font-bold mb-3 md:mb-4 text-left"
					/>
					<p className="text-sm md:text-base xl:text-lg text-white/65 font-medium leading-relaxed mb-6 md:mb-8 max-w-xl">
						The starting point is a conversation about what your team needs to do
						better and where it is getting stuck.
					</p>

					<ul className="space-y-4 md:space-y-5 lg:space-y-6">
						{steps.map((step) => (
							<li key={step.title} className="flex gap-3 md:gap-4 min-w-0">
								<span
									aria-hidden="true"
									className="mt-2 h-1.5 w-1.5 rounded-full bg-[#71A3EE] shrink-0"
								/>
								<p className="text-sm md:text-[15px] xl:text-base text-white/75 leading-relaxed min-w-0">
									<span className="text-white font-semibold">{step.title}</span>{" "}
									{step.text}
								</p>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
