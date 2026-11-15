import SectionTitle from "../SectionTitle";

const steps = [
	{
		title: "Understand the challenge.",
		text: "Discuss your goals, participant roles, group size and the situations your team faces at work.",
	},
	{
		title: "Shape the programme.",
		text: "Choose a keynote or masterclass focus, then match the topics and examples to your team’s experience and responsibilities.",
	},
	{
		title: "Make it practical.",
		text: "Explore AI applications through relevant examples, discussion and activities. Hands-on tool practice is included only when it is part of the agreed programme.",
	},
	{
		title: "Agree the next steps.",
		text: "Identify what participants can apply at work. Any further support is scoped separately.",
	},
];

const imageSrc =
	"/images/ai-training/how-we-customise-training.webp";

export default function CustomiseAiTraining() {
	return (
		<section
			className="w-full relative bg-dark-100 text-white overflow-hidden z-[5]"
			id="how-we-customise-ai-training"
		>
			{/* Mobile: image on top — edge fade only, original brightness */}
			<div className="relative md:hidden">
				<img
					src={imageSrc}
					alt="Customised corporate AI training session"
					title="How we customise your AI training"
					className="w-full h-[220px] sm:h-[280px] object-cover object-bottom block"
					loading="lazy"
					decoding="async"
				/>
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
				<img loading="lazy" decoding="async"
					src={imageSrc}
					alt=""
					className="absolute inset-0 w-full h-full object-cover object-bottom"
				/>
				<div className="absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-dark-100 via-dark-100/55 to-transparent" />
				<div className="absolute inset-x-0 top-0 h-24 lg:h-28 bg-gradient-to-b from-dark-100 via-dark-100/70 to-transparent" />
				<div className="absolute inset-x-0 bottom-0 h-24 lg:h-28 bg-gradient-to-t from-dark-100 via-dark-100/70 to-transparent" />
			</div>

			{/* Content */}
			<div className="relative z-10 max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-6 pb-10 md:py-14 lg:py-16 xl:py-20 min-w-0">
				<div className="w-full md:w-[54%] lg:w-[50%] xl:w-[48%] min-w-0">
					<SectionTitle
						text="How We Customise Your AI Training"
						className="uppercase text-white sf-inter-heading text-2xl md:text-3xl xl:text-4xl font-bold mb-3 md:mb-4 text-left"
					/>
					<p className="text-sm md:text-base xl:text-lg text-white/65 font-medium leading-relaxed mb-6 md:mb-8 max-w-xl">
						We start by understanding what your team needs to do better and the
						work challenges the programme should address.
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
