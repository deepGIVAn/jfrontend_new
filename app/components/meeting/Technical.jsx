// import React from 'react'

import AnimatedTitle from "../AnimatedTitle"
import Button from "../Button";
import SectionTitle from "../SectionTitle"

const TechnicalSteps = [
	{
		icon: <img loading="lazy" decoding="async" src="/svg/meeting_audio.svg" alt="Audio Visual Equipment Icon" title="Audio Visual Equipment Icon" className="h-10" />,
		title: "Audio/Visual Equipment",
		description: "Recommended microphones, projectors, and sound systems.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/meeting_mic.svg" alt="Stage Setup Icon" title="Stage Setup Icon" className="h-10" />,
		title: "Stage Setup",
		description: "Ideal stage dimensions, lighting preferences, and seating arrangements.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/meeting_wifi.svg" alt="Connectivity Needs Icon" title="Connectivity Needs Icon" className="h-10" />,
		title: "Connectivity Needs",
		description: "Internet access and backup equipment details.",
	},
];

const Technical = () => {
	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] px-4 xl:px-0">
				<div className="max-w-4xl m-auto">
					<SectionTitle
							text="Technical Requirements"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="Ensure a Flawless Presentation"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center">
						To help you prepare the venue and technical setup, we&apos;ve outlined the specific needs for Dr. Jerome&apos;s presentations:
					</div>
				</div>
				<div className="py-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl 2xl:max-w-[1600px] m-auto">
					{TechnicalSteps.map((item, index)=>(
						<div key={`tech_${index}`} className="py-6 md:py-10 px-6 md:px-8 bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border border-[#A6B2EB]/[0.14] rounded-2xl">
							{item.icon}
							<div className="py-5 mt-5 border-t border-[#A6B2EB]/10">
								<div className="text-md md:text-xl font-semibold">{item.title}</div>
								<div className="opacity-60 mt-3 md:my-4 text-sm md:text-md">{item.description}</div>
							</div>
						</div>
					))}
				</div>
				<div className="flex flex-col justify-center items-center">
					<a href="/assets/technical-requirements.pdf" download target="_blank" rel="noreferrer">
						<Button text="View Technical Requirements" size="large"/>
					</a>
				</div>
			</div>
			<img loading="lazy" decoding="async" src="/images/meeting_technical.png" alt="" className="absolute top-[-13rem] left-0" />
		</div>
	)
}

export default Technical