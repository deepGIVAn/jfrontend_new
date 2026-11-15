// import React from 'react'
import SectionTitle from "../SectionTitle"

const Workdata = [
	{
		icon: <img loading="lazy" decoding="async" src="/svg/vaadin_globe.svg" className="h-10" alt="Global Expertise Icon" title="Global Expertise Icon" />,
		title: "Global Expertise",
		description: "Worked with over 1,000 brands across 41 countries.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/fluent-person-filled.svg" className="h-10" alt="Proven Impact Icon" title="Proven Impact Icon" />,
		title: "Proven impact",
		description: "Inspiring leaders and organizations to achieve extraordinary results.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/star_horizon.svg" className="h-10" alt="Seamless Experience Icon" title="Seamless Experience Icon" />,
		title: "Seamless Experience",
		description: "Dedicated support for all your event needs",
	},
];

const Whywork = () => {
  return (
	<div className="text-white bg-dark-100 relative">
		<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pb-[0px] px-4 xl:px-0">
			<div className="max-w-4xl m-auto">
				<SectionTitle
					text="Why Choose to Work with Dr. Jerome Joseph?"
					className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
				/>
				<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
					Dr. Jerome&apos;s mission is to cultivate brand champions, transform brand experiences, and drive sustainable growth for a lasting legacy.
				</div>
			</div>
			<div className="pt-4 md:pt-8 pb-[80px] md:pb-0 grid grid-cols-1 md:grid-cols-3 gap-6">
				{Workdata.map((item, index)=>(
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

export default Whywork