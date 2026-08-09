// import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import AnimatedTitle from "../AnimatedTitle"
// import SectionTitle from "../SectionTitle"
import Button from '../Button';
import { useEffect, useRef, useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import SectionTitleH3 from '../SectionTitleH3';

const Packages = [
	{
		icon: "/svg/lightbolt.svg",
		color: "#FF797980",
		duration: "3-Month Strategic Focus",
		title: "Rapid Results",
		objective: "Provide immediate clarity and actionable solutions for pressing challenges.",
		description: [
			{
				subject: "Comprehensive Discovery phase:",
				description: "Analyze your current business environment, challenges, and opportunities."
			},
			{
				subject: "One in-depth strategy session:",
				description: "Collaborate with leadership to set clear goals and priorities."
			},
			{
				subject: "Tailored Action Plan:",
				description: "Detailed roadmap with recommendations for immediate implementation."
			},
			{
				subject: "Follow-up review sessions:",
				description: "Detailed roadmap with recommendations for immediate implementation."
			},
		],
		outcome: "Achieve quick wins that address urgent needs and establish a foundation for growth."
	},
	{
		icon: "/svg/hourglass.svg",
		color: "#86B6FF80",
		duration: "6-Month Growth Accelerator",
		title: "Building Momentum",
		objective: "Establish and execute strategies that drive sustainable growth and enhance operational alignment.",
		description: [
			{
				subject: "Full Strategic Advisory Process:",
				description: "Discovery, Analysis, Recommendations, and Implementation phases."
			},
			{
				subject: "Bi-monthly leadership strategy sessions:",
				description: "Align vision, tackle challenges, and ensure team collaboration."
			},
			{
				subject: "Customized workshops for teams:",
				description: "Address areas such as branding, sales, culture, and marketing strategies."
			},
			{
				subject: "Mid-term progress review:",
				description: "Evaluate results, optimize strategies, and address new opportunities."
			},
			{
				subject: "Dedicated access to advisory support:",
				description: "Ongoing consultations to troubleshoot and refine initiatives."
			},
		],
		outcome: "Build a cohesive growth strategy with measurable results across key areas like branding, sales, and culture."
	},
	{
		icon: "/svg/calendar.svg",
		color: "#DB87FF80",
		duration: "12-Month Strategic Transformation",
		title: "Long-Term Impact",
		objective: "Drive long-term transformation by aligning strategy, culture, and operations for sustained success.",
		description: [
			{
				subject: "End-to-end strategic advisory services:",
				description: "Comprehensive execution of all phases of the advisory process."
			},
			{
				subject: "Quarterly progress reviews and recalibrations:",
				description: "Monitor results, address challenges, and refine strategies."
			},
			{
				subject: "Leadership coaching sessions:",
				description: "Develop executive alignment and vision for long-term organizational success."
			},
			{
				subject: "Employee engagement programs:",
				description: "Create a thriving, purpose-driven culture aligned with brand goals."
			},
			{
				subject: "Continuous access to advisory support:",
				description: "Dedicated counsel for emerging opportunities and challenges."
			},
			{
				subject: "Long-term transformation blueprint:",
				description: "Deliver a 12-month playbook for continued growth beyond the advisory period."
			},
		],
		outcome: "Build a cohesive growth strategy with measurable results across key areas like branding, sales, and culture."
	},
]


const OurPackages = () => {
	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);

	useEffect(() => {
		if (swiperRef.current) {
			const swiper = swiperRef.current;
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);

			swiper.on("slideChange", () => {
				setIsBeginning(swiper.isBeginning);
				setIsEnd(swiper.isEnd);
			});
		}
	}, []);

	return (
		<div className="bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[20px] md:py-[70px] relative z-[5]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
					<SectionTitleH3 
						text="Our Packages"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="Strategic Advisory Packages for Every Stage of Growth"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-8 md:mb-16">
						Tailored to meet your organization&apos;s specific needs, these packages are designed to deliver actionable insights, measurable progress, and sustainable success.
					</div>
				</div>
				<div className="flex justify-end mb-4 px-4 xl:px-0">
					<div className="flex flex-row gap-3">
						<button
							className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							onClick={() => swiperRef.current?.slidePrev()}
							disabled={isBeginning}
						>
							<IconChevronLeft className="h-6 w-6 text-white" />
						</button>
						<button
							className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							onClick={() => swiperRef.current?.slideNext()}
							disabled={isEnd}
						>
							<IconChevronRight className="h-6 w-6 text-white" />
						</button>
					</div>
				</div>
				<div className='overflow-x-hidden py-1'>
					<div className='max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0'>
						<Swiper
							// spaceBetween={18}
							// slidesPerView={3}
							breakpoints={{
								320: {
									slidesPerView: 1.15,
									spaceBetween: 18
								},
								640: {
									slidesPerView: 1.5,
									spaceBetween: 16
								},
								768: {
									slidesPerView: 2.6,
									spaceBetween: 18
								},
								1024: {
									slidesPerView: 3,
									spaceBetween: 18
								}
							}}
							// onSlideChange={() => console.log('slide change')}
							// onSwiper={(swiper) => console.log(swiper)}
							style={{overflow:"visible"}}
						>
							{Packages.map((item, index)=>(
								<SwiperSlide key={`packages_${index}`}>
									<div className={`bg-dark-100 rounded-2xl border bg-gradient-to-l from-[rgba(166,178,235,0.06)] via-transparent to-[rgba(166,178,235,0.01)] py-4 md:py-8 px-4 md:px-6 h-full`}
										style={{borderColor:`${item.color}`}}
									>
										<img src={`${item.icon}`} alt={item.title} title={item.title} className='h-10 opacity-90 mb-4' />
										<div className='opacity-60 text-md font-medium'>{item.duration}</div>
										<div className='text-xl font-semibold mb-6'>{item.title}</div>
										<div className='text-md font-semibold mb-1'>Objective</div>
										<div className='text-sm opacity-60'>{item.objective}</div>
						
										<div className='py-6 border-b border-white/40'>
											<ul className=''>
												{item.description.map((step, index)=>(
													<li key={`list_desc_${index}`} className='text-md flex gap-3 mb-3'>
														<div>
															<div className='h-2.5 w-2.5 bg-white rounded-full mt-2'></div>
														</div>
														<div>
															<span className='text-sm font-medium opacity-85 me-1'>{step.subject}</span>
															<span className='text-sm opacity-60'>{step.description}</span>
														</div>
													</li>
												))}
											</ul>
										</div>
						
										<div className='py-6 pb-1'>
											<div className='text-md font-semibold mb-1'>Outcome</div>
											<div className='text-sm opacity-60'>{item.outcome}</div>
										</div>
									</div>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</div>
				<div className='max-w-4xl m-auto flex flex-col justify-center items-center pt-[40px] md:pt-[60px] px-4 xl:px-0'>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						The future of your organization starts with the right strategy. Select the package that aligns with your vision for success.
					</div>
					<a href="mailto:info@theglobalbrandacademy.com">
						<Button size="large" text="Discover Which Package Works for You" />
					</a>
				</div>
			</div>
			<img src="/images/strat_package_left.svg" alt="Strategic Advisory Package Decor" title="Strategic Advisory Package Decor" className='absolute left-0 top-[-10rem]' />
		</div>
	)
}

export default OurPackages