// import React from 'react'

import SectionTitle from "../SectionTitle"

const Program = [
	{
		icon: <img loading="lazy" decoding="async" src="/svg/fluent-person-filled.svg" className="h-10" alt="Expert Guidance Icon" title="Expert Guidance Icon" />,
		title: "Expert Guidance",
		description: "Learn directly from Dr. Jerome Joseph, a globally recognized global brand thought leader.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/program_books.svg" className="h-10" alt="Flexible Learning Icon" title="Flexible Learning Icon" />,
		title: "Flexible Learning",
		description: "Self-paced courses accessible anytime, anywhere.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/program_document.svg" className="h-10" alt="Actionable Content Icon" title="Actionable Content Icon" />,
		title: "Actionable Content",
		description: "Real-world strategies you can implement immediately.",
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/program_money.svg" className="h-10" alt="Seamless Experience Icon" title="Seamless Experience Icon" />,
		title: "Seamless Experience",
		description: "Dedicated support for all your event needs",
	},
]

export default function WhyChooseOnline() {
  return (
	<div className="text-white bg-dark-100 relative">
		<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[80px] px-4 xl:px-0">
			<div className="max-w-4xl m-auto">
				<SectionTitle
					text="Why Choose our Program?"
					className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
				/>
			</div>
			<div className="pt-4 md:pt-8 md:pb-0 grid grid-cols-1 md:grid-cols-2 gap-6">
				{Program.map((item, index)=>(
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
