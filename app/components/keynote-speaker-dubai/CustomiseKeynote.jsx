import SectionTitle from "../SectionTitle";

const steps = [
	{
		title: "Understand the event.",
		text: "Tell us the date, venue, audience size and goal. Most bookings include a pre-event strategy call.",
	},
	{
		title: "Shape the talk.",
		text: "The keynote is customised to your audience profile, industry and objectives.",
	},
	{
		title: "Make it practical.",
		text: "Frameworks, real examples and clear action steps, so people know what to do next.",
	},
	{
		title: "Agree the next steps.",
		text: "Coaching, internal workshops or brand strategy sessions can follow if you want them.",
	},
];

const imageSrc = "/images/keynote-speaker-dubai/customise-keynote.webp";

export default function CustomiseKeynote() {
	return (
		<section
			className="w-full relative bg-dark-100 text-white overflow-hidden z-[5]"
			id="how-we-customise-keynote"
		>
			<div className="relative md:hidden">
				<img
					src={imageSrc}
					alt="Customised keynote speaker Dubai session built around your event"
					title="Customised keynote speaker Dubai session built around your event"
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

			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-y-0 right-0 hidden md:block w-[62%] lg:w-[58%] xl:w-[54%] z-0"
			>
				<img loading="lazy" decoding="async"
					src={imageSrc}
					alt="Customised keynote speaker Dubai session built around your event"
					title="Customised keynote speaker Dubai session built around your event"
					className="absolute inset-0 w-full h-full object-cover object-bottom"
				/>
				<div className="absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-dark-100 via-dark-100/55 to-transparent" />
				<div className="absolute inset-x-0 top-0 h-24 lg:h-28 bg-gradient-to-b from-dark-100 via-dark-100/70 to-transparent" />
				<div className="absolute inset-x-0 bottom-0 h-24 lg:h-28 bg-gradient-to-t from-dark-100 via-dark-100/70 to-transparent" />
			</div>

			<div className="relative z-10 max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-6 pb-10 md:py-14 lg:py-16 xl:py-20 min-w-0">
				<div className="w-full md:w-[54%] lg:w-[50%] xl:w-[48%] min-w-0">
					<SectionTitle
						text="Built Around Your Event, Not a Template"
						className="uppercase text-white sf-inter-heading text-2xl md:text-4xl font-bold mb-3 md:mb-4 text-left"
					/>
					<p className="text-sm md:text-base xl:text-lg text-white/65 font-medium leading-relaxed mb-6 md:mb-8 max-w-xl">
						We start by understanding your event, your audience and what the talk
						should achieve.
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
