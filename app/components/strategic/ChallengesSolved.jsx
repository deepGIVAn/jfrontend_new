// import React from 'react'
import AnimatedTitle from '../AnimatedTitle'
import Button from '../Button'
import SectionTitle from '../SectionTitle'
// import { Swiper, SwiperSlide } from 'swiper/react';

const BrandData = [
	{
		icon: <img loading="lazy" decoding="async" src="/svg/brand_champion.svg" className='h-10 md:h-14' alt="Clarity Challenge Icon" title="Clarity Challenge Icon" />,
		title: "Clarity",
		description: "Unclear brand positioning and fragmented messaging that confuse audiences"
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/brand_transform.svg" className='h-10 md:h-14' alt="Alignment Challenge Icon" title="Alignment Challenge Icon" />,
		title: "Alignment",
		description: "Disconnects between leadership vision, culture, and employee engagement"
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/brand_growth.svg" className='h-10 md:h-14' alt="Performance Challenge Icon" title="Performance Challenge Icon" />,
		title: "Performance",
		description: "Sales teams falling short of targets due to outdated strategies"
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/brand_building.svg" className='h-10 md:h-14' alt="Relevance Challenge Icon" title="Relevance Challenge Icon" />,
		title: "Relevance",
		description: "Marketing efforts that fail to connect with the digital-first customer"
	},
	{
		icon: <img loading="lazy" decoding="async" src="/svg/subway_round_icon.svg" className='h-10 md:h-14' alt="Transformation Challenge Icon" title="Transformation Challenge Icon" />,
		title: "Transformation",
		description: "Struggles to adapt to AI and digital evolution"
	},
]

const ChallengesSolved = () => {
	return (
		<div className="w-full bg-dark-100 text-white relative">
			<div className="relative z-50">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] pb-[20px] md:pt-[100px] px-4 xl:px-0">
					<div className="max-w-4xl m-auto">
						<SectionTitle
								text="Key Business Challenges Solved"
								className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
							/>
						<AnimatedTitle
							title="Turning Challenges Into Opportunities for Growth"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10" id="strategic-advisory-section">
							In an era of disruption and rapid change, businesses often grapple with:
						</div>
					</div>
				</div>
				<div className="md:pt-[1rem] pb-[4.6rem] w-full overflow-x-hidden text-white">
					<div className='container px-4'>
						<div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 justify-stretch gap-4 gap-y-10 md:gap-6'>
							{BrandData.map((data, index) => (
									<div key={`brandty${index}`} className={`${index == 4 ? 'col-span-2 md:col-span-4 lg:col-span-1 justify-center flex' : ''}`}>
										<div className={`p-1 !h-full ${index == 4 && 'w-1/2 md:w-1/4 lg:w-auto'} `}>
											<div className="border-b border-white/10 pb-4">
											{data.icon}
									</div>
									<div className=''>
										<div className='py-4 md:py-5 text-md md:!text-xl font-[550]'>{data.title}</div>
										<div className='text-xs md:text-[16px] md:leading-[24px]  opacity-60'>{data.description}</div>
									</div>
									</div>
								</div>
							))}
					</div>
					</div>
				</div>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pb-[40px] flex flex-col justify-center items-center px-4 xl:px-0">
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Dr. Jerome Joseph&apos;s approach helps businesses address these pain points head-on, creating opportunities for clarity, performance, and innovation.
					</div>
					<div className="text-md md:text-xl text-white/80 font-medium text-center mb-6 md:mb-10">
						Don&apos;t let challenges hold you back. Let&apos;s transform your obstacles into stepping stones for success!
					</div>
					<a href="mailto:jerome@jeromejoseph.com"><Button size="large" text="Contact Us for Solutions" /></a>
				</div>
			</div>
		</div>
	)
}

export default ChallengesSolved