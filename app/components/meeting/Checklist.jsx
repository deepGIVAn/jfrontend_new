// import React from 'react'

import { IconCheck } from "@tabler/icons-react"
import AnimatedTitle from "../AnimatedTitle"
import SectionTitle from "../SectionTitle"
import Button from "../Button"

const Steps = [
	{
		title:"Pre-Event Preparation",
		color:"#83BF4F",
		description:"Audience analysis, topic selection, and objective setting."
	},
	{
		title:"Logistics Coordination",
		color:"#83BF4F",
		description:"Venue setup, technical requirements, and travel details."
	},
	{
		title:"Marketing and Promotion",
		color:"#83BF4F",
		description:"Utilizing promotional materials to maximize impact."
	},
]

const Checklist = () => {
	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] relative z-20 px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
							text="Event Planning Checklist"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="Your Step-by-Step Guide to Event Success"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Streamline your event preparation with our detailed checklist, covering:
					</div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 mt-20 mb-6  md:gap-16">
					{Steps.map((step, index) => (
						<div
						key={`check_${index}`}
						className="relative group md:ps-10 pb-10"
						>
						<div className="flex flex-col justify-center items-center relative">
						<div className={`absolute top-0 left-0 translate-x-1/3 md:-translate-x-1/3  -translate-y-1/3 md:-translate-y-1/2 text-5xl md:text-7xl font-semibold opacity-10`}>
							<span style={{
								color: step.color
							}}>
							<IconCheck size={72} className="hidden md:block" />
							<IconCheck size={64} className="block md:hidden" />
							</span>
						</div>
							<div className="text-center">
							<div className="font-semibold text-xl md:text-2xl mb-3 md:mb-5">{step.title}</div>
							<div className="opacity-70 md:pe-8 text-sm md:text-md">{step.description}</div>
							</div>
						</div>
						</div>
					))}
				</div>
				<div className="flex flex-col justify-center items-center">
					<a href="/assets/Event Planning Checklist-2.pdf" download target="_blank" rel="noreferrer">
						<Button text="Download the Checklist Now" size="large"/>
					</a>
				</div>
			</div>
		</div>
	)
}

export default Checklist