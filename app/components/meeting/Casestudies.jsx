// import React from 'react'

import AnimatedTitle from "../AnimatedTitle"
import Button from "../Button"
import SectionTitle from "../SectionTitle"

const CaseStudy = [
	{
		icon: <img loading="lazy" decoding="async" src="/svg/vaadin_globe.svg" alt="Client Testimonials Icon" title="Client Testimonials Icon" className="h-10" />,
		title: "Client Testimonials",
		description: "Hear from organizations and individuals who've experienced Jerome's expertise firsthand.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/fluent-person-filled.svg" alt="Case Studies Icon" title="Case Studies Icon" className="h-10" />,
		title: "Case Studies",
		description: "Discover how events were tailored to achieve exceptional outcomes.",
	}
]

const Casestudies = () => {
	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px]">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto">
					<SectionTitle
						text="Testimonials and Case Studies"
						className="uppercase text-white sf-inter-heading text-center text-5xl font-bold mb-4"
					/>
					<AnimatedTitle
						title="See How Dr. Jerome Joseph Has Transformed Events Worldwide"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4"
					/>
				<div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
					{CaseStudy.map((item, index)=>(
						<div key={`casestudy_${index}`} className="py-10 px-8 bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border border-[#A6B2EB]/[0.14] rounded-2xl">
							{item.icon}
							<div className="py-5 mt-5 border-t border-[#A6B2EB]/10">
								<div className="text-xl font-semibold">{item.title}</div>
								<div className="opacity-60 my-6">{item.description}</div>
							</div>
						</div>
					))}
				</div>
				<div className="text-center">
					<Button text="Read Testimonials and Case Studies" size="large"/>
				</div>
				</div>
			</div>
		</div>
	)
}

export default Casestudies