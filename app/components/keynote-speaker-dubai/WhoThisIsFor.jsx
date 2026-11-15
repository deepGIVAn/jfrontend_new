import SectionTitle from "../SectionTitle";

const AUDIENCE_IMAGE =
	"/images/keynote-speaker-dubai/who-this-is-for.webp";
const AUDIENCE_IMAGE_MOBILE =
	"/images/keynote-speaker-dubai/who-this-is-for.webp";
const AUDIENCE_IMAGE_ALT =
	"Dr. Jerome Joseph, keynote speaker Dubai, engaging a corporate audience";

const highlightClass = "text-white font-semibold";

const audienceItems = [
	{
		key: "organisers",
		content: (
			<>
				<span className={highlightClass}>Event organisers</span> planning a
				conference, summit or leadership forum
			</>
		),
	},
	{
		key: "ceos",
		content: (
			<>
				<span className={highlightClass}>CEOs</span> and{" "}
				<span className={highlightClass}>senior leaders</span> opening an annual
				meeting or offsite
			</>
		),
	},
	{
		key: "sales",
		content: (
			<>
				<span className={highlightClass}>Sales leaders</span> preparing teams for
				a new year or a launch
			</>
		),
	},
	{
		key: "marketing",
		content: (
			<>
				<span className={highlightClass}>Marketing and brand teams</span> who want
				a clear view of branding in the age of AI
			</>
		),
	},
	{
		key: "hr",
		content: (
			<>
				<span className={highlightClass}>HR and learning heads</span> who want one
				strong talk to start a programme
			</>
		),
	},
];

const WhoThisIsFor = () => {
	const title = "Is This Keynote Right for Your Event?";
	const intro =
		"Keynote speaker Dubai bookings suit organisations that want their people to leave an event with clear ideas and a next step.";

	return (
		<div
			className="w-full bg-dark-100 relative md:min-h-[44rem] md:h-auto overflow-hidden"
			id="who-this-keynote-is-for"
		>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_left_top.svg"
				alt=""
				className="absolute right-0 w-[80%] h-auto top-0 translate-y-[-49%] scale-x-[-1]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_left_bottom.svg"
				alt=""
				className="absolute right-0 w-[80%] h-auto bottom-0 translate-y-[45%] scale-x-[-1]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_right.svg"
				alt=""
				className="absolute left-[2%] w-[80%] h-auto top-0 translate-y-[-20%] block md:hidden scale-x-[-1]"
			/>

			{/* Desktop photo — soft edge fades only, no solid black fill */}
			<div className="absolute inset-y-0 right-0 z-[15] hidden md:block w-[48%] pointer-events-none">
				<img loading="lazy" decoding="async"
					src={AUDIENCE_IMAGE}
					alt={AUDIENCE_IMAGE_ALT}
					title={AUDIENCE_IMAGE_ALT}
					className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
				/>
				{/* Left edge → text: long soft dissolve */}
				<div
					aria-hidden="true"
					className="absolute inset-y-0 left-0 w-[42%] bg-[linear-gradient(90deg,#0A0B11_0%,rgba(10,11,17,0.72)_18%,rgba(10,11,17,0.28)_48%,rgba(10,11,17,0.08)_72%,transparent_100%)]"
				/>
				{/* Top / bottom: light vignette so edges meet the section */}
				<div
					aria-hidden="true"
					className="absolute inset-x-0 top-0 h-[18%] bg-[linear-gradient(180deg,#0A0B11_0%,rgba(10,11,17,0.35)_40%,transparent_100%)]"
				/>
				<div
					aria-hidden="true"
					className="absolute inset-x-0 bottom-0 h-[18%] bg-[linear-gradient(0deg,#0A0B11_0%,rgba(10,11,17,0.35)_40%,transparent_100%)]"
				/>
			</div>

			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] flex justify-between flex-col md:flex-row-reverse text-white">
				<div>
					<div className="relative block md:hidden">
						<img loading="lazy" decoding="async"
							src={AUDIENCE_IMAGE_MOBILE}
							alt={AUDIENCE_IMAGE_ALT}
							title={AUDIENCE_IMAGE_ALT}
							className="w-full object-cover object-[center_30%] max-h-[28rem]"
						/>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-dark-100 to-transparent"
						/>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-dark-100 to-transparent"
						/>
					</div>
				</div>

				<div className="w-[100%] md:w-[50%] mt-10 mb-10 md:mb-16 md:mt-28 xl:mt-36 px-4 xl:px-0 flex flex-col gap-5 md:gap-6">
					<SectionTitle
						text={title}
						className="uppercase text-white sf-inter-heading text-start text-2xl md:text-4xl font-bold !text-left leading-tight"
					/>
					<p className="text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60 !text-justify">
						{intro}
					</p>
					<ul className="flex flex-col gap-3 md:gap-4 list-none m-0 p-0">
						{audienceItems.map((item) => (
							<li
								key={item.key}
								className="flex items-start gap-3 text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60"
							>
								<span
									aria-hidden="true"
									className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-white/60"
								/>
								<span>{item.content}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

export default WhoThisIsFor;
