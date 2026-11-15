// import React from 'react'
// import SectionTitle from "../SectionTitle"
import SectionTitleH4 from "../SectionTitleH4";

export default function Resources() {
	return (
		<div className="text-white bg-dark-100">
		<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[60px] md:py-[80px] px-4 xl:px-0">
			<div className="max-w-4xl m-auto">
				<SectionTitleH4
					text="Why Choose These Resources?"
					className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
				/>
				<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
					Dr. Jerome&apos;s mission is to cultivate brand champions, transform brand experiences, and drive sustainable growth for a lasting legacy.
				</div>
			</div>
			<div className="pt-4 md:pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
				{Resourcedata.map((item, index)=>(
					<div key={`work_${index}`} className="py-6 md:py-10 px-6 md:px-8 bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border border-[#A6B2EB]/[0.14] rounded-2xl">
						{item.icon}
						<div className="py-5 mt-5 border-t border-[#A6B2EB]/10">
							<div className="text-md md:text-xl font-semibold">{item.title}</div>
							<div className="opacity-60 mt-3 md:my-4 text-sm md:text-md">{item.description}</div>
						</div>
					</div>
				))}
			</div>
		</div>
	</div>
	)
}

const Resourcedata = [
	{
		icon: <img loading="lazy" decoding="async" src="/svg/vaadin_globe.svg" className="h-10" alt="Proven Expertise Icon" title="Proven Expertise Icon" />,
		title: "Proven Expertise",
		description: "Learn from a globally recognized brand and leadership strategist.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/fluent-person-filled.svg" className="h-10" alt="Actionable Content Icon" title="Actionable Content Icon" />,
		title: "Actionable Content",
		description: "Access practical tools and strategies you can implement immediately.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/star_horizon.svg" className="h-10" alt="Tailored Resources Icon" title="Tailored Resources Icon" />,
		title: "Tailored for You",
		description: "Resources designed for professionals, teams, and leaders across industries.",
	},
];
