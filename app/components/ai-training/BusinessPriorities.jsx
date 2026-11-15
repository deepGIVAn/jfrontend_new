import SectionTitle from "../SectionTitle";

const BusinessPriorities = () => {
	const title = "AI Training Connected to Business Priorities";
	const paragraphs = [
		"Effective AI training Singapore teams can apply in daily work starts with their business priorities, roles and work context. Dr. Jerome Joseph’s corporate programmes connect AI with leadership, strategy, sales, marketing, branding, content and the changing nature of work. The discussion focuses on relevant applications and the judgement needed to use AI responsibly.",
		"The programme is business-focused. It is not presented as a coding, engineering or technical certification course. The agreed brief determines the level of detail, examples, tools and activities.",
	];

	return (
		<div className="w-full bg-dark-100 relative md:min-h-[44rem] md:h-auto overflow-hidden">
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_left_top.svg"
				alt=""
				className="absolute left-0 w-[80%] h-auto top-0 translate-y-[-49%]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_left_bottom.svg"
				alt=""
				className="absolute left-0 w-[80%] h-auto bottom-0 translate-y-[45%]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_right.svg"
				alt=""
				className="absolute xl:right-[2%] w-[80%] h-auto top-0 translate-y-[-20%] block md:hidden"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/aboutjerome_ktckyv.avif"
				alt="Dr. Jerome Joseph - Corporate AI training connected to business priorities"
				title="Dr. Jerome Joseph - Corporate AI training connected to business priorities"
				className="absolute !z-[15] left-0 !max-w-[52%] md:h-[90%] xl:h-auto object-cover object-top hidden md:block"
			/>
			{/* Tablet only: soft fade so image→text has no hard divider */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-y-0 left-0 z-[16] hidden md:block xl:hidden w-[60%] bg-[linear-gradient(90deg,transparent_0%,transparent_38%,rgba(10,11,17,0.2)_52%,rgba(10,11,17,0.55)_68%,rgba(10,11,17,0.88)_84%,#0A0B11_100%)]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/aboutrec.svg"
				className="absolute !z-[18] right-[-10rem] xl:right-[-5rem] 2xl:right-[0rem] w-[110%] h-auto xl:-top-40 hidden xl:block"
				alt=""
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/about_je.svg"
				className="absolute !z-[18] left-0 bottom-0 translate-y-[50%] hidden xl:block"
				alt=""
			/>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] flex justify-between flex-col md:flex-row text-white">
				<div>
					<div className="relative block md:hidden">
						<img loading="lazy" decoding="async"
							src="/images/ai-training/aboutjerome_ktckyv.avif"
							alt="Dr. Jerome Joseph - Corporate AI training connected to business priorities"
							title="Dr. Jerome Joseph - Corporate AI training connected to business priorities"
							className="w-full"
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
				<div className="w-[100%] !text-justify md:w-[50%] mt-10 mb-10 md:mb-16 md:mt-28 xl:mt-36 px-4 xl:px-0 flex flex-col gap-5 md:gap-6">
					<SectionTitle
						text={title}
						className="uppercase text-white sf-inter-heading text-start text-2xl md:text-3xl xl:text-4xl font-bold !text-left leading-tight"
					/>
					{paragraphs.map((text) => (
						<p
							key={text.slice(0, 40)}
							className="text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60"
						>
							{text}
						</p>
					))}
				</div>
			</div>
		</div>
	);
};

export default BusinessPriorities;
