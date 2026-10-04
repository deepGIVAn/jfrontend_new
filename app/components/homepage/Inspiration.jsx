import Button from "../Button";
import SectionTitle from "../SectionTitle";
import AnimatedTitle from "../AnimatedTitle";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import {  Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
// import { Cloudinary } from "@cloudinary/url-gen";
// import { AdvancedImage, AdvancedVideo, lazyload } from "@cloudinary/react";
import { useEffect, useRef, useState } from "react";
import useDeviceType from "../../lib/device";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import { formatCategoryName } from "../../utils/utils";
// import { BlogsData } from "../../data/blogs";
import VideoCard from "../VideoCard";
// import { formatTimeDifference } from "../vlogs/AllVideos";

// const cld = new Cloudinary({
// 	cloud: {
// 		cloudName: "jeromeupdate",
// 	},
// });

const Reels = [
	{
		description: "February 26, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/You_Got_This_uandfr_zwvcmz.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/You_Got_This_uandfr.mp4",
		id: "You_Got_This_uandfr_zwvcmz",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 01",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Leave_Your_Legacy_afpvhn_ip7zdi.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Leave_Your_Legacy_afpvhn.mp4",
		id: "Leave_Your_Legacy_afpvhn_ip7zdi",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 02",
	},
	{
		description: "February 27, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Selling_to_High_Net_Worth_Individuals_qtkmef_zbg6vb.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Selling_to_High_Net_Worth_Individuals_qtkmef.mp4",
		id: "Selling_to_High_Net_Worth_Individuals_qtkmef_zbg6vb",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 03",
	},
	{
		description: "February 28, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Why_Empathy_Makes_You_a_Better_Leader_yblesx_oxz6is.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Why_Empathy_Makes_You_a_Better_Leader_yblesx.mp4",
		id: "Why_Empathy_Makes_You_a_Better_Leader_yblesx_oxz6is",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 04",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Unlock_Sales_Success_uqvqwn_zzab4e.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Unlock_Sales_Success_uqvqwn.mp4",
		id: "Unlock_Sales_Success_uqvqwn_zzab4e",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 05",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Add_Value_to_Your_Clients_ydnhj5_u9xcjp.jpg",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Add_Value_to_Your_Clients_ydnhj5.mp4",
		id: "Add_Value_to_Your_Clients_ydnhj5_u9xcjp",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 06",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Wow_Your_Customers_xag9cm_bwwftc.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Wow_Your_Customers_xag9cm.mp4",
		id: "Wow_Your_Customers_xag9cm_bwwftc",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 07",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Beyond_2-2-_Why_AI_Can_t_Teach_pr5wf7_fg2gwn.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Beyond_2-2-_Why_AI_Can_t_Teach_pr5wf7.mp4",
		id: "Beyond_2-2-_Why_AI_Can_t_Teach_pr5wf7_fg2gwn",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 08",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Baby_Jerome_pemw6r.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Baby_Jerome_pemw6r.mp4",
		id: "Baby_Jerome_pemw6r",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 08",
	},
	{
		description: "February 29, 2024",
		format: "mp4",
		thumbUrl: "/images/reels/Global_Guru_bvzren.webp",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Global_Guru_bvzren.mp4",
		id: "Global_Guru_bvzren",
		link: "https://jeromejoseph.com/videos",
		title: "Vlog 08",
	},
];

const SpeakerVideos = [
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/V0JsPXl2Jvs?si=2OJlFnIlmrWItz6N"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/W1ZZ_k6C30s?si=vm9xykAA2dZjwkjj"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/K_o3xRwWOIQ?si=6WsbGjQ_8MVqB9jc"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/d1xj_YOF2mg?si=fhdNF3Wtc_XIXFTe"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/X1eina5hkxk"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/ijOoiVKAq8U?si=OmheE94od9s99CvS"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/j4wW9-XxUZ0?si=NuzASGSn73QhwpTM"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/x1iRjKWS_2w?si=II-s4PCrFNkl-8cg"
	},
];

const Inspiration = ({ blogs }) => {
	const Blogs = blogs;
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
			// Refresh swiper after data change
			setTimeout(() => {
				swiperRef.current?.update();
				swiperRef.current?.updateSlides();
				swiperRef.current?.updateProgress();
				swiperRef.current?.updateSlidesClasses();
				// Update navigation states
				setIsBeginning(swiperRef.current?.isBeginning || false);
				setIsEnd(swiperRef.current?.isEnd || false);
			}, 100);
		}
	}, [activeButton, Blogs])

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

				// Refresh swiper after animation and data change
				if (swiperRef.current) {
					swiperRef.current.update();
					swiperRef.current.updateSlides();
					swiperRef.current.updateProgress();
					swiperRef.current.updateSlidesClasses();
					setIsBeginning(swiperRef.current.isBeginning);
					setIsEnd(swiperRef.current.isEnd);
				}

				setIsAnimating(false);
			}, 100);
			setIsAnimating(false);
		}, 500);
		setIsAnimating(false);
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
						<div className="text-sm md:text-lg text-white/80 font-medium text-center mb-6">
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
						<div className="my-10">
							{activeButton == "speaker-videos" ? 
								<>
									<div className="grid grid-cols-1 gap-4">
										{listdata.map((item, index)=>{
											return (
												<div key={`youtube_${index}`}>
													<SwiperCardYouTube it={item} index={index} />
												</div>
											);
										})}
									</div>
								</>:
								activeButton == "blogs" ?
								<>
									<div className="grid grid-cols-1 gap-4">
										{listdata.map((item, index)=>{
											return (
												<div key={`blog_${index}`}>
													<SwiperCardBlog it={item} index={index} activeButton={activeButton} />
												</div>
											);
										})}
									</div>
								</>:
								<>
								<div className="grid grid-cols-2 gap-4">
									{listdata.map((item, index) => {
										return (
											<div key={`inpiration_${index}`} className="card-item-inpiration">
												<VideoCard mutedOnHover={false} thumbUrl={item.thumbUrl} videoUrl={item.videoUrl} />
												{/* <SwiperCard it={item} index={index} activeButton={activeButton} /> */}
											</div>
										);
									})}
								</div>
								</>
							}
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
					<div className="text-sm md:text-lg text-white/80 font-medium text-center mb-10">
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
						<div className="flex flex-row gap-3 items-center">
							{activeButton == "blogs" ? (<>
								<Link to={Routespath.blogs} prefetch="intent">
									<Button text="View all" size="Unknown-small" />
								</Link>
							</>):(<>
								<Link to={Routespath.vlogs} prefetch="intent">
									<Button text="View all" size="Unknown-small" />
								</Link>
							</>)}
							<button
								className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
								onClick={() => swiperRef.current?.slidePrev()}
								disabled={isBeginning}
								aria-label="Previous slide"
								>
								<IconChevronLeft className="h-6 w-6 text-white" />
							</button>
							<button
								className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
								onClick={() => swiperRef.current?.slideNext()}
								disabled={isEnd}
								aria-label="Next slide"
							>
								<IconChevronRight className="h-6 w-6 text-white" />
							</button>
						</div>
					</div>
					<div className='my-[2rem]'>
						{activeButton == "speaker-videos" ?
							<>
								<Swiper
									modules={[Autoplay, EffectFade]}
									spaceBetween={28}
									slidesPerView={2.8}
									breakpoints={{
										320: {
											slidesPerView: 1,
											spaceBetween: 16
										},
										640: {
											slidesPerView: 1.8,
											spaceBetween: 20
										},
										768: {
											slidesPerView: 2.4,
											spaceBetween: 24
										},
										1024: {
											slidesPerView: 2.8,
											spaceBetween: 28
										}
									}}
									onSwiper={(swiper) => (swiperRef.current = swiper)}
									style={{overflow:"visible"}}
								>
									{listdata.map((item, index) => {
										return (
											<SwiperSlide key={`reelone_${index}`}>
												<SwiperCardYouTube it={item} index={index} />
											</SwiperSlide>
										);
									})}
								</Swiper>
							</>:
							activeButton == "blogs" ?
							<>
								<Swiper
									modules={[Autoplay, EffectFade]}
									spaceBetween={28}
									slidesPerView={3.4}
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
											slidesPerView: 3,
											spaceBetween: 24
										},
										1024: {
											slidesPerView: 3.4,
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
											<SwiperSlide key={`blogone_${index}`}>
												<SwiperCardBlog it={item} index={index} activeButton={activeButton} />
											</SwiperSlide>
										);
									})}
								</Swiper>
							</>:	
							<>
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
												<VideoCard mutedOnHover={false} thumbUrl={item.thumbUrl} videoUrl={item.videoUrl} />
												{/* <SwiperCard it={item} index={index} activeButton={activeButton} /> */}
											</SwiperSlide>
										);
									})}
								</Swiper>
							</>
						}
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

export const SwiperCardYouTube = ({it, index}) => {
	return (
		<div
			className={`card-item-inpiration h-full object-cover group relative rounded-2xl border border-white/10 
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
		<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl p-3 md:p-4 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[336/189] rounded-xl md:rounded-2xl overflow-hidden mb-0 md:mb-0">
					<iframe width="100%" height="100%" src={it.youtube} frameBorder="0" title={it.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
				</div>
				{/* <p className="font-medium text-md md:text-xl mb-2">
					{it.title}
				</p> */}
				{/* <p className="opacity-60 text-[12px]">
					{formatTimeDifference(new Date(it.created_at))}
				</p> */}
			</div>
		</div>
		</div>
	)
}

export const SwiperCardBlog = ({it, index}) => {	
	return (
		<>
			<div
				className={`card-item-inpiration h-full w-full object-cover group relative rounded-2xl border border-white/10 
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
				<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 h-full">
					<div className="rounded-2xl p-3 md:p-4 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full h-full flex flex-col">
						{/* Blog Image */}
						<div className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-3 md:mb-4 bg-gradient-to-br from-gray-800 to-gray-900 image-frame">
							<img 
								src={it.imageUrl} 
								alt={it.title}
								title={it.title}
								loading="lazy"
								decoding="async"
								className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
							/>
						</div>
						
						{/* Blog Content */}
						<div className="flex-1 flex flex-col">
							{/* Category Badge */}
							<div className="mb-2">
								<span className="inline-block px-2 py-1 text-xs font-medium bg-white/10 text-white/80 rounded-full">
									{formatCategoryName(it.category)}
								</span>
							</div>
							
							{/* Title */}
							<h3 className="font-bold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-blue-300 transition-colors duration-300">
								{it.title}
							</h3>
							
							{/* Description */}
							<p className="text-xs md:text-sm text-white/80 mb-3 line-clamp-3">
								{it.description}
							</p>
							
							{/* Author and Read More */}
							<div className="flex items-center justify-between mt-auto">
								<span className="text-xs text-white/50">
									By {it?.author?.name}
								</span>
								<Link 
									to={`/blog/${it.slug}`}
									className="inline-flex items-center text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors duration-300 group/link"
								>
									Read More
									<svg 
										className="w-3 h-3 ml-1 transition-transform duration-300 group-hover/link:translate-x-1" 
										fill="none" 
										stroke="currentColor" 
										viewBox="0 0 24 24"
									>
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
									</svg>
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* <button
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
			</button> */}
		</>
	
	);
}


// export const SwiperCard = ({it, index, activeButton, muted=false}) => {
// 	const playerRef = React.useRef(null);

// 	const onMouseOver = () => {
// 		playerRef?.current?.videoRef.current?.play();
// 	};

// 	const onMouseOut = () => {
// 		playerRef?.current?.videoRef.current?.pause();
// 	};
	
// 	return (
// 		<>
// 			{activeButton != "blogs" ?
// 				<button
// 					className={`card-item-inpiration h-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 
// 						bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden 
// 						transition-all duration-500 hover:border-white/20 
// 						hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]
// 						transform translate-x-[100px] opacity-0`}
// 					style={{
// 						transitionDelay: `${index * 100}ms`,
// 						transform: 'translateX(0)',
// 						opacity: 1
// 					}}
// 					onFocus={onMouseOver}
// 					onBlur={onMouseOut}
// 					onMouseOver={onMouseOver}
// 					onMouseOut={onMouseOut}
// 					>
// 					<AdvancedImage
// 						className="w-full h-full z-20 relative group-hover:opacity-0 transition-none duration-300 rounded-xl object-cover"
// 						width={1080}
// 						height={1920}
// 						cldImg={cld
// 							.image(it.id)
// 							.setAssetType("video")
// 							.quality("auto")
// 							.format("auto:image")}
// 					/>
// 					{muted ? <>
// 						<AdvancedVideo
// 							className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 w-full h-full rounded-xl object-cover"
// 							ref={playerRef}
// 							width={1080}
// 							height={1920}
// 							cldVid={cld
// 								.video(it.id)
// 								// .videoEdit(preview().duration(12))
// 								.quality("auto")
// 								.format("auto")}
// 							muted
// 							plugins={[lazyload()]}
// 						/>
// 					</>:<>
// 						<AdvancedVideo
// 							className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 w-full h-full rounded-xl object-cover"
// 							ref={playerRef}
// 							width={1080}
// 							height={1920}
// 							cldVid={cld
// 								.video(it.id)
// 								// .videoEdit(preview().duration(12))
// 								.quality("auto")
// 								.format("auto")}
// 							// muted
// 							plugins={[lazyload()]}
// 						/>
// 					</>}
// 				</button>
// 				:
// 				<>
// 					<div
// 						className={`card-item-inpiration h-full w-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 
// 							bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden 
// 							transition-all duration-500 hover:border-white/20 
// 							hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]
// 							transform translate-x-[100px] opacity-0`}
// 						style={{
// 							transitionDelay: `${index * 100}ms`,
// 							transform: 'translateX(0)',
// 							opacity: 1
// 						}}
// 					>
// 						<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 h-full">
// 							<div className="rounded-2xl p-3 md:p-4 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full h-full flex flex-col">
// 								{/* Blog Image */}
// 								<div className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-3 md:mb-4 bg-gradient-to-br from-gray-800 to-gray-900">
// 									<img 
// 										src={it.imageUrl} 
// 										alt={it.title}
// 										className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
// 									/>
// 								</div>
								
// 								{/* Blog Content */}
// 								<div className="flex-1 flex flex-col">
// 									{/* Category Badge */}
// 									<div className="mb-2">
// 										<span className="inline-block px-2 py-1 text-xs font-medium bg-white/10 text-white/80 rounded-full capitalize">
// 											{it.category?.replace('_', ' ')}
// 										</span>
// 									</div>
									
// 									{/* Title */}
// 									<h3 className="font-bold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-blue-300 transition-colors duration-300">
// 										{it.title}
// 									</h3>
									
// 									{/* Description */}
// 									<p className="text-xs md:text-sm text-white/80 mb-3 line-clamp-3">
// 										{it.description}
// 									</p>
									
// 									{/* Author and Read More */}
// 									<div className="flex items-center justify-between mt-auto">
// 										<span className="text-xs text-white/50">
// 											By {it.author}
// 										</span>
// 										<Link 
// 											to={`/blog/${it.slug}`}
// 											className="inline-flex items-center text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors duration-300 group/link"
// 										>
// 											Read More
// 											<svg 
// 												className="w-3 h-3 ml-1 transition-transform duration-300 group-hover/link:translate-x-1" 
// 												fill="none" 
// 												stroke="currentColor" 
// 												viewBox="0 0 24 24"
// 											>
// 												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
// 											</svg>
// 										</Link>
// 									</div>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 					{/* <button
// 						className={`card-item-inpiration h-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 
// 							bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden 
// 							transition-all duration-500 hover:border-white/20 
// 							hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]
// 							transform translate-x-[100px] opacity-0`}
// 						style={{
// 							transitionDelay: `${index * 100}ms`,
// 							transform: 'translateX(0)',
// 							opacity: 1
// 						}}
// 					>
// 						<div className="w-full h-full">
// 							<div className='h-full w-full flex justify-center items-center'>
// 								<div className='!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4 p-6 md:p-8'
// 									style={{
// 										textShadow: `
// 										  0px -3.8px 33px rgba(255, 255, 255, 0.2),
// 										  0px -0.8px 18px rgba(255, 90, 0, 0.05),
// 										  0px 0.8px 18px rgba(0, 87, 255, 0.05)
// 										`,
// 									}}
// 								>Coming Soon!</div>
// 							</div>
// 						</div>
// 					</button> */}
// 				</>
// 			}
// 		</>
	
// 	);
// }
