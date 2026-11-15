import SectionTitle from "../SectionTitle";

const AUDIENCE_IMAGE = "/images/ai-training/ai_hero_image.avif";
const AUDIENCE_IMAGE_MOBILE =
	"/images/ai-training/ai_hero_image_mobile_igkknr.avif";
const AUDIENCE_IMAGE_ALT =
	"Dr. Jerome Joseph AI Twin - Corporate AI training for leaders and teams";

const audienceItems = [
	"Senior leaders considering AI adoption and organisational priorities",
	"Managers helping teams adapt to new ways of working",
	"Sales, marketing, branding and content teams exploring relevant AI applications",
	"Organisations building a shared understanding of AI across functions",
	"Teams connecting AI with customer, brand and business priorities",
];

const WhoThisIsFor = () => {
	const title = "Who this AI training is for";
	const intro =
		"AI training Singapore is designed for organisations that want leaders and teams to approach AI with greater clarity and connect it to business priorities. It may be relevant to:";

	return (
		<div className="w-full bg-dark-100 relative md:min-h-[44rem] md:h-auto overflow-hidden">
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

			{/* Desktop: AI-generated image from /ai page (right side) */}
			<img loading="lazy" decoding="async"
				src={AUDIENCE_IMAGE}
				alt={AUDIENCE_IMAGE_ALT}
				title={AUDIENCE_IMAGE_ALT}
				className="absolute !z-[15] right-0 top-0 !max-w-[48%] h-full object-cover object-[center_20%] hidden md:block"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/aboutrec.svg"
				className="absolute !z-[18] left-[-10rem] xl:left-[-5rem] 2xl:left-[0rem] w-[110%] h-auto xl:-top-40 hidden md:block scale-x-[-1]"
				alt=""
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/about_je.svg"
				className="absolute !z-[18] right-0 bottom-0 translate-y-[50%] hidden md:block scale-x-[-1]"
				alt=""
			/>

			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-y-0 right-0 z-[16] hidden md:block w-[52%] bg-[linear-gradient(90deg,#0A0B11_0%,rgba(10,11,17,0.85)_12%,rgba(10,11,17,0.35)_32%,transparent_55%)]"
			/>

			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] flex justify-between flex-col md:flex-row-reverse text-white">
				<div>
					<div className="relative block md:hidden">
						<img loading="lazy" decoding="async"
							src={AUDIENCE_IMAGE_MOBILE}
							alt={AUDIENCE_IMAGE_ALT}
							title={AUDIENCE_IMAGE_ALT}
							className="w-full object-cover object-center max-h-[28rem]"
						/>
						<img loading="lazy" decoding="async"
							src="/images/ai-training/ecs_top.svg"
							alt=""
							className="absolute top-0 -translate-y-1/2"
						/>
						<img loading="lazy" decoding="async"
							src="/images/ai-training/ecs_bottom.svg"
							alt=""
							className="absolute bottom-0 translate-y-1/2"
						/>
						<img loading="lazy" decoding="async"
							src="/images/ai-training/ecs_left.svg"
							alt=""
							className="absolute left-0 -translate-y-1/2 -translate-x-1/3"
						/>
						<img loading="lazy" decoding="async"
							src="/images/ai-training/ecs_right.svg"
							alt=""
							className="absolute right-0 -translate-y-1/2"
						/>
					</div>
				</div>

				<div className="w-[100%] md:w-[50%] mt-10 mb-10 md:mb-16 md:mt-28 xl:mt-36 px-4 xl:px-0 flex flex-col gap-5 md:gap-6">
					<SectionTitle
						text={title}
						className="uppercase text-white sf-inter-heading text-start text-2xl md:text-3xl xl:text-4xl font-bold !text-left leading-tight"
					/>
					<p className="text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60 !text-justify">
						{intro}
					</p>
					<ul className="flex flex-col gap-3 md:gap-4 list-none m-0 p-0">
						{audienceItems.map((item) => (
							<li
								key={item}
								className="flex items-start gap-3 text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60"
							>
								<span
									aria-hidden="true"
									className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-white/60"
								/>
								<span>{item}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

export default WhoThisIsFor;
