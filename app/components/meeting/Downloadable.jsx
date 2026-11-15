// import React from 'react'

import { IconArrowBarToDown } from "@tabler/icons-react"
import SectionTitle from "../SectionTitle"

const Resources = [
	{
		image: '/images/download6.png',
		resource: '/assets/Speaker_Introduction.pdf',
		title: 'Speaker introduction',
		description:'A tailored introduction for Dr. Jerome Joseph to use during your event.',
	},
	{
		image: '/images/download2.png',
		resource: '/assets/strategic_advisory_brochure.pdf',
		title: 'Strategic Advisory Brochure',
		description:"Insights into Dr. Jerome's tailored advisory services.",
	},
	{
		image: '/images/marketing_brochure.jpeg',
		resource: '/assets/jerome_joseph_8p_brochure.pdf',
		// resource: 'https://www.backend.jeromejoseph.com/uploads/reels/DR._JEROME_JOSEPH_SHOWREEL_20231_f8igp4.mp4',
		// resource: 'https://res.cloudinary.com/jeromedev/video/upload/v1744566574/videos/DR._JEROME_JOSEPH_SHOWREEL_20231_f8igp4.mp4',
		title: 'Marketing Brochure',
		description:"Explore Dr. Jerome Joseph's story, keynotes, signature programs, client list, and brand impact — all in one powerful brochure.",
	},
	{
		image: '/images/download4.png',
		resource: '/assets/keynote_brochure.pdf',
		title: 'Keynote Brochure',
		description:"Details about Dr. Jerome's inspiring keynote topics.",
	},
	{
		image: '/images/download5.png',
		resource: '/assets/masterclass_brochure.pdf',
		title: 'Masterclass Brochure',
		description:'In-depth information on interactive workshops and masterclasses',
	},
	{
		image: '/images/download6.png',
		resource: '/assets/personal_brand_coaching_brochure.pdf',
		title: 'Personal Brand Coaching Brochure',
		description:"An overview of Dr. Jerome's transformative coaching programs.",
	},
]

const Downloadable = () => {
	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
							text="Downloadable Resources"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					/>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl 2xl:max-w-[1600px] m-auto mt-8 md:mt-14" id="downloadable_resources">
					{Resources.map((item, index)=>(
						<div className="relative overflow-hidden rounded-2xl md:rounded-3xl" key={`res_${index}`}>
						<div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-80"></div>
						<img loading="lazy" decoding="async" src={item.image} alt={item.title} title={item.title} className="w-full h-full object-cover" />
						<div className="absolute p-6 top-0 right-0">
							{item.resource ?
								<>
									<a href={item.resource} download target="_blank" rel="noreferrer">
										<button className="rounded-full p-2 bg-white">
											<IconArrowBarToDown color="black" size={22} />
										</button>
									</a>
								</>
								:
								<>
									<button className="rounded-full p-2 bg-white">
										<IconArrowBarToDown color="black" size={22} />
									</button>
								</>
							}
						</div>
						<div className="absolute bottom-0 w-full p-6">
							<div className="text-lg font-semibold leading-7">{item.title}</div>
							<div className="text-white/90 text-sm pe-4">{item.description}</div>
						</div>
					</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Downloadable