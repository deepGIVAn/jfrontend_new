import SectionTitle from "../SectionTitle"
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import {  Autoplay } from 'swiper/modules';
import { useEffect, useRef, useState } from "react";
// import Button from "../Button";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";


const RecognitionData = [
	{ 
		icon : <img loading="lazy" decoding="async" src="/svg/apss.svg" alt="Dr. Jerome Joseph - Speaker Hall of Fame Singapore Lifetime Achievement" title="Dr. Jerome Joseph - Speaker Hall of Fame Singapore Lifetime Achievement" className="h-14 md:h-16" />,
		title:"Speaker Hall of Fame",
		description : "Honored with the Speaker Hall of Fame 2022 - Asia's highest lifetime achievement award for exceptional speaking excellence, thought leadership, integrity, and community impact."
	},
	{
		icon : <img loading="lazy" decoding="async" src="/svg/csp.svg" alt="Dr. Jerome Joseph - Certified Speaking Professional CSP Designation" title="Dr. Jerome Joseph - Certified Speaking Professional CSP Designation" className="h-14 md:h-16" />,
		title:"Certified Speaking Professional (CSP)",
		description : "Which is held by only the top 12% speakers in the world as an award for speaking expertise."
	},
	{
		icon : <img loading="lazy" decoding="async" src="/svg/gsf.avif" alt="Dr. Jerome Joseph - Global Speaking Fellow GSF Award" title="Dr. Jerome Joseph - Global Speaking Fellow GSF Award" className="h-14 md:h-16" />,
		title:"Global Speaking Fellow (GSF)",
		description : "Dr Joseph was awarded the Global Speaking Fellow in 2015, a prestigious designation held by less than 1% of speakers globally. "
	},
	{
		icon : <img loading="lazy" decoding="async" src="/svg/apss_emp.avif" alt="Dr. Jerome Joseph - Former President of Asia Professional Speakers Singapore" title="Dr. Jerome Joseph - Former President of Asia Professional Speakers Singapore" className="h-14 md:h-16" />,
		title:"President, APSS",
		description : "Dr. Jerome was also President of the Asia Professional Speakers Singapore (APSS) from 2017-2018."
	},
	{
		icon : <img loading="lazy" decoding="async" src="/svg/pmc.png" alt="Dr. Jerome Joseph - Certified Practising Management Consultant PMC" title="Dr. Jerome Joseph - Certified Practising Management Consultant PMC" className="h-14 md:h-16" />,
		title:"Practising Management Consultant (PMC)",
		description : "As a certified Practising Management Consultant (PMC), recognised in over 80 countries, Dr. Jerome Joseph brings globally endorsed expertise, credibility, and excellence to every client engagement."
	},
	{
		icon : <img loading="lazy" decoding="async" src="/svg/ggb.avif" alt="Dr. Jerome Joseph - Top 30 Global Gurus in Branding Ranking" title="Dr. Jerome Joseph - Top 30 Global Gurus in Branding Ranking" className="h-14 md:h-16" />,
		title:"Top 30 Global Gurus in Branding",
		description : "In 2018, he was recognised as one of the Top 30 Global Gurus in Branding, and in both 2020 and 2022, he was ranked No. 2 Global Brand Guru in the world."
	},
]

const Recognition = () => {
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
		<div className="w-full bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px]  px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
						text="Recognition & Accolades"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						See what drives his passion for branding and customer experience, and his core values that guides his work that helps organizations and individuals elevate their brand presence and give a human touch.
					</div>
				</div>
				<div className="flex justify-end mb-0 md:mb-4">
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
			</div>
			<img loading="lazy" decoding="async" src="/images/recognition_left.png" alt="Decor" title="Decor" className="absolute left-0 top-[-10rem] z-[10]" />
			<div className="w-full py-[2rem] pb-[70px] overflow-x-hidden">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
					<Swiper
							modules={[Autoplay]}
							// spaceBetween={28}
							// slidesPerView={3}
							breakpoints={{
								320: {
									slidesPerView: 1.15,
									spaceBetween: 20
								},
								640: {
									slidesPerView: 2,
									spaceBetween: 28
								},
								768: {
									slidesPerView: 3,
									spaceBetween: 24
								},
								1024: {
									slidesPerView: 3,
									spaceBetween: 28
								}
							}}
								// onSlideChange={() => console.log('slide change')}
							// onSwiper={(swiper) => console.log(swiper)}
							onSwiper={(swiper) => (swiperRef.current = swiper)}
							style={{overflow:"visible"}}
							// autoplay={{delay:3000}}
					>
						{RecognitionData.map((data, index) => (
							<SwiperSlide key={`reco${index}`}>
								<div className='border border-1 border-[#A6B2EB]/[0.14] rounded-2xl p-6 md:p-8 bg-gradient-to-r to-[#A6B2EB]/[0.08] from-[#A6B2EB]/[0.01] h-full'>
									<div className="flex items-center gap-2  mb-6 md:mb-10">
										{data.icon} {RecognitionData.length -1 == index && <SectionTitle
											text="#2"
											className="uppercase text-white sf-inter-heading text-center text-2xl font-bold pb-2"
											/>
										}
									</div>
									<h3 className="text-md md:text-xl font-medium mb-4">
										{data.title}
									</h3>
									<div className="text-sm md:text-[16px] md:leading-[24px] opacity-60">
										{data.description}
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		</div>
	)
}

export default Recognition