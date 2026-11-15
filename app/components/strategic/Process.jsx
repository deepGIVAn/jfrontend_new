import AnimatedTitle from "../AnimatedTitle"
// import SectionTitle from "../SectionTitle"
import Button from "../Button"
import SectionTitleH3 from "../SectionTitleH3"

const InteractSteps = [
	{
		title: "Discovery",
		icon: "/svg/magnifying_icon.svg",
		color: "#FFADBB",
		description1: "Deep assessment of your organization&apos;s needs and market dynamics",
		description2: "Engaging leadership teams to uncover insights and priorities",
	},
	{
		title: "Analysis",
		icon: "/svg/pie_icon.svg",
		color: "#D5AB13",
		description1: "Identifying gaps in strategy, branding, culture, sales and marketing",
		description2: "Using a proprietary framework to prioritize opportunities",
	},
	{
		title: "Strategic Recommendations",
		icon: "/svg/target_icon.svg",
		color: "#5E5BFF",
		description1: "Delivering tailored, actionable strategies aligned with your goals",
		description2: "Equipping leaders with the tools to execute change effectively",
	},
	{
		title: "Implementation",
		icon: "/svg/clipboard_icon.svg",
		color: "#83BF4F",
		description1: "Guiding execution while ensuring cross-functional alignment",
		description2: "Providing ongoing support to refine and sustain results",
	},
]

const Process = () => {
	return (
		<div className="w-full bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[70px] pb-[40px] relative z-10 px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitleH3
						text="The Process"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="A Collaborative Journey to Sustainable Success"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Dr. Jerome&apos;s strategic advisory process is designed for precision and impact:
					</div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-4 my-10 md:my-24 gap-4">
					{InteractSteps.map((step, index) => (
					<div
						key={`process_${index}`}
						className="relative group md:ps-10 md:pb-6"
					>
						{index !== InteractSteps.length - 1 && (
							<>
								<img loading="lazy" decoding="async"
									src="/svg/arrow_down.svg"
									className="absolute bottom-0 left-[50%] -translate-x-1/2 block md:hidden h-6 translate-y-1/2"
									alt="Next Step"
									title="Next Step"
								/>
								<img loading="lazy" decoding="async"
									src="/images/ai_interact_vector.png"
									className="absolute top-0 left-[100%] hidden md:block"
									alt=""
								/>
							</>
						)}
						<div className="mb-6 md:mb-0 ms-10 md:ms-0">
							<div className={`absolute top-0 left-0 -translate-y-1/2 text-5xl md:text-6xl font-semibold`}>
								<span className={`opacity-60 md:opacity-10 transition-all duration-100 ease-in-out group-hover:!opacity-100 `} style={{
									color: step.color
								}}>{index+1}</span>
							</div>
							<img loading="lazy" decoding="async" src={step.icon} alt={step.title} title={step.title} className="absolute top-0 left-[1.5rem] h-8" />
							<div className="">
								<div className="font-semibold text-lg md:text-xl mb-5 ms-8">{step.title}</div>
								<div className="opacity-70 pe-4 text-xs md:text-sm mb-2">{step.description1}</div>
								<div className="opacity-70 pe-4 text-xs md:text-sm">{step.description2}</div>
							</div>
						</div>
					</div>
					))}
				</div>
			<div className="text-sm md:text-lg text-white/80 font-medium text-center mb-6 md:mb-10">
				Success starts with a plan. Let&apos;s work together to create yours!
			</div>
			<div className="flex flex-col justify-center items-center">
				<a href="mailto:info@theglobalbrandacademy.com">
					<Button size="large" text="Book a Strategy Session" />
				</a>
			</div>
			</div>
			<img loading="lazy" decoding="async" src="/images/strat_process_bottom.svg" alt="" className="absolute top-0 right-0 z-[2]" />
		</div>
	)
}

export default Process