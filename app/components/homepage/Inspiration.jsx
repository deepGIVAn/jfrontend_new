import Button from "../Button";
import SectionTitle from "../SectionTitle";
import AnimatedTitle from "../AnimatedTitle";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import {  Autoplay, EffectFade } from 'swiper/modules';
import { Cloudinary } from "@cloudinary/url-gen";
import { AdvancedImage, AdvancedVideo, lazyload } from "@cloudinary/react";
import React, { useEffect, useRef, useState } from "react";
import useDeviceType from "../../lib/device";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const cld = new Cloudinary({
	cloud: {
		cloudName: "jeromedev",
	},
});

const Reels = [
	{
		description: "February 26, 2024",
		format: "mp4",
		id: "videos/You_Got_This__Need_a_boost__Here_s_why_you_ve_got_this_-_06112024_-_TikTok__Reels_k4hf1h",
		link: "http://google.com",
		title: "Vlog 01",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		id: "videos/Unique_Brand_Experiences__Lux_Maldives_Toilet_Tour_-_11_21_2024_-_TikTok___Reels_lcdpxv",
		link: "http://google.com",
		title: "Vlog 02",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		id: "videos/Unlock_the_Power_of_Emotion_in_Branding_Key_Insights_from_Marina_Bay_Sands_-_09_12_2024_-_TikTok___Reels_cxocoy",
		link: "http://google.com",
		title: "Vlog 02",
	},
	{
		description: "February 28, 2024",
		format: "mp4",
		id: "videos/Wrapping_Up_2024_and_Ready_to_Rock_2025_-_11_21_2024_-_TikTok___Reels_mctimo",
		link: "http://google.com",
		title: "Vlog 03",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		id: "videos/Your_Choices_Today_Shape_The_Future_-_04032025_-_TikTok___Reels_nkezr4",
		link: "http://google.com",
		title: "Vlog 04",
	},
];

const SpeakerVideos = [
	{
		description: "February 26, 2024",
		format: "mp4",
		id: "videos/You_Got_This__Need_a_boost__Here_s_why_you_ve_got_this_-_06112024_-_TikTok__Reels_k4hf1h",
		link: "http://google.com",
		title: "Vlog 01",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		id: "videos/Unique_Brand_Experiences__Lux_Maldives_Toilet_Tour_-_11_21_2024_-_TikTok___Reels_lcdpxv",
		link: "http://google.com",
		title: "Vlog 02",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		id: "videos/Unlock_the_Power_of_Emotion_in_Branding_Key_Insights_from_Marina_Bay_Sands_-_09_12_2024_-_TikTok___Reels_cxocoy",
		link: "http://google.com",
		title: "Vlog 02",
	},
	{
		description: "February 28, 2024",
		format: "mp4",
		id: "videos/Wrapping_Up_2024_and_Ready_to_Rock_2025_-_11_21_2024_-_TikTok___Reels_mctimo",
		link: "http://google.com",
		title: "Vlog 03",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		id: "videos/Your_Choices_Today_Shape_The_Future_-_04032025_-_TikTok___Reels_nkezr4",
		link: "http://google.com",
		title: "Vlog 04",
	},
];

const Blogs = [
	{
		description: "February 26, 2024",
		format: "mp4",
		id: "videos/You_Got_This__Need_a_boost__Here_s_why_you_ve_got_this_-_06112024_-_TikTok__Reels_k4hf1h",
		link: "http://google.com",
		title: "Vlog 01",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		id: "videos/Unique_Brand_Experiences__Lux_Maldives_Toilet_Tour_-_11_21_2024_-_TikTok___Reels_lcdpxv",
		link: "http://google.com",
		title: "Vlog 02",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		id: "videos/Unlock_the_Power_of_Emotion_in_Branding_Key_Insights_from_Marina_Bay_Sands_-_09_12_2024_-_TikTok___Reels_cxocoy",
		link: "http://google.com",
		title: "Vlog 02",
	},
	{
		description: "February 28, 2024",
		format: "mp4",
		id: "videos/Wrapping_Up_2024_and_Ready_to_Rock_2025_-_11_21_2024_-_TikTok___Reels_mctimo",
		link: "http://google.com",
		title: "Vlog 03",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		id: "videos/Your_Choices_Today_Shape_The_Future_-_04032025_-_TikTok___Reels_nkezr4",
		link: "http://google.com",
		title: "Vlog 04",
	},
];

const Inspiration = () => {
	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);
	const [listdata, setListdata] = useState(Reels);
	const [activeButton, setActiveButton] = useState("reels");
	const [isAnimating, setIsAnimating] = useState(false);
	const { isMobile } =  useDeviceType();
	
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

	useEffect(()=>{
		if (activeButton == "reels") {
			setListdata(Reels);
		} else if (activeButton == "speaker-videos") {
			setListdata(SpeakerVideos);
		} else {
			setListdata(Blogs);
		}
		if (swiperRef.current) {
			swiperRef.current.slideTo(0);
		}
	}, [activeButton])


	const handleTabChange = (newTab) => {
		if (activeButton === newTab || isAnimating) return;
		setIsAnimating(true);
		
		// Animate current cards out
		const cards = document.querySelectorAll('.card-item-inpiration');
		cards.forEach((card, index) => {
			card.style.transform = 'translateX(-100px)';
			card.style.opacity = '0';
			card.style.transition = `all 0.5s ease ${index * 0.1}s`;
		});

		// Update data and animate new cards in
		setTimeout(() => {
			setActiveButton(newTab);
			if (newTab == "reels") {
				setListdata(Reels);
			} else if (newTab == "speaker-videos") {
				setListdata(SpeakerVideos);
			} else {
				setListdata(Blogs);
			}
			
			setTimeout(() => {
				const newCards = document.querySelectorAll('.card-item-inpiration');
				newCards.forEach((card, index) => {
					card.style.transform = 'translateX(0)';
					card.style.opacity = '1';
					card.style.transition = `all 0.5s ease ${index * 0.1}s`;
				});
				setIsAnimating(false);
			}, 100);
		}, 800);
	}


	if (isMobile) {
		return (
			<div className="bg-dark-100 text-white relative">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[4rem] relative z-10 px-4 xl:px-0">
					<div className="max-w-4xl m-auto">
						<SectionTitle
							text="INSPIRATION"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
						/>
						<AnimatedTitle
							title="FUEL YOUR PASSION AND DRIVE YOUR SUCCESS"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md !md:text-2xl !mb-4 !leading-none"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6">
							Access videos, insights, and resources that will elevate your brand
							journey and empower your growth.
						</div>
					</div>
					<div>
						<div className="flex justify-center gap-4">
							<Button 
								text="Reels" 
								size={activeButton === "reels" ? "small" : "smallin"} 
								onClick={() => handleTabChange("reels")}
								className={`transition-all duration-300 ${
									activeButton === "reels" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
							<Button 
								text="Speaker Videos" 
								size={activeButton === "speaker-videos" ? "small" : "smallin"} 
								onClick={() => handleTabChange("speaker-videos")}
								className={`transition-all duration-300 ${
									activeButton === "speaker-videos" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
							<Button 
								text="Blogs" 
								size={activeButton === "blogs" ? "small" : "smallin"} 
								onClick={() => handleTabChange("blogs")}
								className={`transition-all duration-300 ${
									activeButton === "blogs" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
						</div>
						<div className="grid grid-cols-2 gap-4 my-10">
							{listdata.map((item, index) => {
								return (
									<div key={`inpiration_${index}`}>
										<SwiperCard it={item} index={index} activeButton={activeButton} />
									</div>
								);
							})}
						</div>
					</div>
					<div className="flex justify-center">
						<Link to={`${Routespath.vlogs}`} prefetch="intent">
							<Button text="Watch Now" size="large" />
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[4rem] relative z-10">
				<div className="max-w-4xl m-auto px-4 xl:px-0">
					<SectionTitle
						text="INSPIRATION"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
					/>
					<AnimatedTitle
						title="FUEL YOUR PASSION AND DRIVE YOUR SUCCESS"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md !md:text-2xl !mb-4 !leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
						Access videos, insights, and resources that will elevate your brand
						journey and empower your growth.
					</div>
				</div>
				<div className='px-0 md:px-4 xl:px-0'>
					<div className="flex justify-between">
						<div className="flex flex-row gap-3">
							<Button 
								text="Reels" 
								size={activeButton === "reels" ? "small" : "smallin"} 
								onClick={() => handleTabChange("reels")}
								className={`transition-all duration-300 ${
									activeButton === "reels" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
							<Button 
								text="Speaker Videos" 
								size={activeButton === "speaker-videos" ? "small" : "smallin"} 
								onClick={() => handleTabChange("speaker-videos")}
								className={`transition-all duration-300 ${
									activeButton === "speaker-videos" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
							<Button 
								text="Blogs" 
								size={activeButton === "blogs" ? "small" : "smallin"} 
								onClick={() => handleTabChange("blogs")}
								className={`transition-all duration-300 ${
									activeButton === "blogs" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
						</div>
						<div className="flex flex-row gap-3">
							<Button text="View all" size="Unknown-small" />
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
					<div className='my-[2rem]'>
						<Swiper
							modules={[Autoplay, EffectFade]}
							spaceBetween={28}
							slidesPerView={4.2}
							breakpoints={{
								320: {
									slidesPerView: 1,
									spaceBetween: 16
								},
								640: {
									slidesPerView: 2.4,
									spaceBetween: 20
								},
								768: {
									slidesPerView: 3.4,
									spaceBetween: 24
								},
								1024: {
									slidesPerView: 4.2,
									spaceBetween: 28
								}
							}}
							// onSlideChange={() => console.log('slide change')}
							// onSwiper={(swiper) => console.log(swiper)}
							onSwiper={(swiper) => (swiperRef.current = swiper)}
							style={{overflow:"visible"}}
							// autoplay={{delay:3000}}
						>
							{listdata.map((item, index) => {
								return (
									<SwiperSlide key={`reelone_${index}`}>
										<SwiperCard it={item} index={index} activeButton={activeButton} />
									</SwiperSlide>
								);
							})}
						</Swiper>
					</div>
				</div>
				<div className="flex justify-center">
					<Link to={`${Routespath.vlogs}`} prefetch="intent">
						<Button text="Watch Now" size="large" />
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Inspiration;

export const SwiperCard = ({it, index, activeButton}) => {
		const playerRef = React.useRef(null);
	
		const onMouseOver = () => {
			playerRef?.current?.videoRef.current?.play();
		};
	
		const onMouseOut = () => {
			playerRef?.current?.videoRef.current?.pause();
		};
		
		return (
			<>
				{activeButton != "blogs" && activeButton != "speaker-videos" ?
					<button
						className={`card-item-inpiration h-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 
							bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden 
							transition-all duration-500 hover:border-white/20 
							hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]
							transform translate-x-[100px] opacity-0`}
						style={{
							transitionDelay: `${index * 100}ms`,
							transform: 'translateX(0)',
							opacity: 1
						}}
						onFocus={onMouseOver}
						onBlur={onMouseOut}
						onMouseOver={onMouseOver}
						onMouseOut={onMouseOut}
						>
						<AdvancedImage
							className="w-full h-full z-20 relative group-hover:opacity-0 transition-none duration-300 rounded-xl object-cover"
							width={1080}
							height={1920}
							cldImg={cld
								.image(it.id)
								.setAssetType("video")
								.quality("auto")
								.format("auto:image")}
						/>
						<AdvancedVideo
							className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 w-full h-full rounded-xl object-cover"
							ref={playerRef}
							width={1080}
							height={1920}
							cldVid={cld
								.video(it.id)
								// .videoEdit(preview().duration(12))
								.quality("auto")
								.format("auto")}
							// muted
							plugins={[lazyload()]}
						/>
					</button>
					:
					<button
						className={`card-item-inpiration h-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 
							bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden 
							transition-all duration-500 hover:border-white/20 
							hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]
							transform translate-x-[100px] opacity-0`}
						style={{
							transitionDelay: `${index * 100}ms`,
							transform: 'translateX(0)',
							opacity: 1
						}}
					>
						<div className="w-full h-full">
							<div className='h-full w-full flex justify-center items-center'>
								<div className='!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4 p-6 md:p-8'
									style={{
										textShadow: `
										  0px -3.8px 33px rgba(255, 255, 255, 0.2),
										  0px -0.8px 18px rgba(255, 90, 0, 0.05),
										  0px 0.8px 18px rgba(0, 87, 255, 0.05)
										`,
									}}
								>Coming Soon!</div>
							</div>
						</div>
					</button>
				}
			</>
		
		);
}
