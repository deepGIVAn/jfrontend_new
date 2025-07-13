// import React from 'react'
import { useEffect, useRef, useState } from "react";
import SectionTitle from "../SectionTitle";
import PopupOverlay from "../common/PopupOverlay";
import { IconChevronLeft, IconChevronRight, IconPlayerPlayFilled } from "@tabler/icons-react";
import { Swiper, SwiperSlide } from "swiper/react";

export default function AllVideos() {
	const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);

	const closeVideoPopup = () => {
		setIsVideoPopupOpen(false);
	}

	const openPopup = (link) => {
		console.log(link);
		setIsVideoPopupOpen(link);
	}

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
	<div className="bg-dark-100">
		<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0 mb-10 overflow-hidden">
			<div className="flex justify-between mb-0 md:mb-4">
				<SectionTitle
					text="Videos"
					className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
				/>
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
			<div className="mt-4">
				<Swiper
					ref={swiperRef}
					onSwiper={(swiper) => {
						swiperRef.current = swiper;
					}}
					// spaceBetween={28}
					// slidesPerView={2.9}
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
							slidesPerView: 2.9,
							spaceBetween: 28
						}
					}}
					onSlideChange={() => {
						setIsBeginning(swiperRef.current.isBeginning);
						setIsEnd(swiperRef.current.isEnd);
					}}
					style={{overflow:"visible"}}
				>
					{Videos.map((item, index) => (
						<SwiperSlide key={`video_${index}`}>
							<VideoCard item={item} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
		<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0 mb-10">
			<SectionTitle
				text="Shorts"
				className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
			/>
			<div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-8 mt-4">
				{Shorts.map((item, index)=>(
					<div key={`short_${index}`}>
						<ShortsCard item={item} />
					</div>
				))}
			</div>
		</div>
		<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0 pb-10">
			<SectionTitle
				text="Reels"
				className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
			/>
			<div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-8 mt-4">
				{Reels.map((item, index)=>(
					<div key={`reel_${index}`}>
						<ReelsCard item={item} openPopup={openPopup} />
					</div>
				))}
			</div>
		</div>
		<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
			<div className="w-full p-2 pb-0 flex items-center justify-center text-white">
				<div className="max-w-4xl aspect-video">
					<video
						src={isVideoPopupOpen}
						controls
						autoPlay
						className="h-full w-full object-contain"
						// preload="metadata"
						// crossOrigin="anonymous"
					>
						<track kind="captions" src="" label="English" srcLang="en" default />
					</video>
				</div>
			</div>
		</PopupOverlay>
	</div>
	)
}

const ReelsCard = ({item, openPopup}) => {
	return (
		<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl p-0 md:p-0 2xl:p-0 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full relative">
				<img src={`/images/reels_thumbnail/${item.source}.avif`} alt={item.source} className="w-full h-auto rounded-2xl" />
				<div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
					<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-3 md:p-4" onClick={()=>openPopup(`https://jeromebucketforasset.s3.ap-south-1.amazonaws.com/reels/${item.source.replace(/\s+/g, '+')}.mp4`)} >
						<IconPlayerPlayFilled className="text-black hidden md:block" size={22} />
						<IconPlayerPlayFilled className="text-black block md:hidden" size={20}/>
					</button>
				</div>
			</div>
		</div>
	)
}

const VideoCard = ({item}) => {
	return (
		<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl p-3 md:p-4 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[336/189] rounded-xl md:rounded-2xl overflow-hidden">
					<iframe width="100%" height="100%" src={item.youtube} frameBorder="0" title={item.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
				</div>
				{/* <p className="font-medium text-md md:text-xl mb-2">
					{item.title}
				</p> */}
				{/* <p className="opacity-60 text-[12px]">
					{formatTimeDifference(new Date(item.created_at))}
				</p> */}
			</div>
		</div>
	)
}

const ShortsCard = ({item}) => {
	return (
		<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl p-0 md:p-0 2xl:p-0 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[9/16] rounded-xl md:rounded-2xl overflow-hidden flex items-center justify-center">
					<iframe
						width="100%"
						height="100%"
						src={getShortsEmbedUrl(item.youtube)}
						frameBorder="0"
						title={item.title}
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						referrerPolicy="strict-origin-when-cross-origin"
						allowFullScreen
					></iframe>
				</div>
				{/* <p className="font-medium text-md md:text-xl mb-2 mt-4 md:mt-6">
					{item.title}
				</p> */}
				{/* <p className="opacity-60 text-[12px]">
					{formatTimeDifference(new Date(item.created_at))}
				</p> */}
			</div>
		</div>
	)
}

export function formatTimeDifference(targetDate) {
    const now = new Date();
    const diff = targetDate - now; // Difference in milliseconds
    const absoluteDiff = Math.abs(diff);

    // For very recent differences (less than 1 minute)
    if (absoluteDiff < 60000) {
        return "just now";
    }

    // Calculate time units
    const seconds = Math.floor(absoluteDiff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30.44); // Approximate average month length
    const years = Math.floor(months / 12);

    // Get remaining units
    const remainingMonths = months % 12;
    const remainingDays = Math.floor(days % 30.44);
    const remainingHours = hours % 24;
    const remainingMinutes = minutes % 60;

    // Build the output string
    const parts = [];
    if (years > 0) parts.push(`${years} Year${years !== 1 ? 's' : ''}`);
    if (remainingMonths > 0) parts.push(`${remainingMonths} Month${remainingMonths !== 1 ? 's' : ''}`);
    if (remainingDays > 0) parts.push(`${remainingDays} Day${remainingDays !== 1 ? 's' : ''}`);
    if (remainingHours > 0) parts.push(`${remainingHours} Hour${remainingHours !== 1 ? 's' : ''}`);
    if (remainingMinutes > 0) parts.push(`${remainingMinutes} Minute${remainingMinutes !== 1 ? 's' : ''}`);

    // If no parts (shouldn't happen since we checked for <1min)
    if (parts.length === 0) return "just now";

    const timeString = parts.join(", ");

    return diff < 0 ? `${timeString} ago` : `in ${timeString}`;
}

function getShortsEmbedUrl(url) {
    // Extract the video ID from the shorts URL
    const match = url.match(/shorts\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
        return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url; // fallback
}

const Shorts = [
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://youtube.com/shorts/CYul0evEmA8?si=Ua5-ozN6tcvQ4xqI"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://youtube.com/shorts/AUbwXpB7upc?si=i5tF7el4Sf085tcL"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://youtube.com/shorts/xVAdf9k0Hwg?si=NBAE1KiWyyYqtL88"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://youtube.com/shorts/5fBtoGEdNQQ?si=CHGBl6edc4Ii6aOv"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://youtube.com/shorts/nQIidatrN2g?si=WcW7ztn0UACDDSF3"
		
	},
]

const Videos = [
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/d1xj_YOF2mg?si=-kzEu3nS3yKUbxSz"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/W1ZZ_k6C30s?si=Xk-E4s00ADUHiYd4"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/K_o3xRwWOIQ?si=n27CAkqcA8JmKXiC"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/-nM7DLnKrBM?si=4GPpRFP22UxCIe-P"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/WpF5jyIruAQ?si=HuIqtqA3Ic0XoJ7M"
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
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/X1eina5hkxk?si=If9jL4H_TOXxMkMP"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/2xRo1bQoO88?si=k_3RGww_undr2vWK"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/LnoL0wcBbuw?si=C1dv8q9lLfo_4n3M"
	},
	{
		title: "Brand minute: Creating Brand Leaders-Live in Bali",
		created_at: "2025-05-07T12:28:00.000Z",
		youtube: "https://www.youtube.com/embed/NLD8uNYOYGk?si=mckG2sR7BUKprcY_"
	},
]

const Reels = [
	{
		source: "You Got This",
	},
	{
		source: "Wow Your Customers",
	},
	{
		source: "Why You Need the Right Mindset to Grow",
	},
	{
		source: "Why Purpose Matters for You",
	},
	{
		source: "Why Personal Branding Matters",
	},
	{
		source: "Why Empathy Makes You a Better Leader",
	},
	{
		source: "Want Your Brand to Grow",
	},
	{
		source: "Unlock Sales Success",
	},
	{
		source: "Turning 'No' into 'Not Yet'",
	},
	{
		source: "Transform Employees into Brand Champions",
	},
	{
		source: "The Surprising Truth About AI & Human Connection",
	},
	{
		source: "The Secret to Powerful Brand",
	},
	{
		source: "The One Platform You MUST Have in 2025",
	},
	{
		source: "The Number 1 Sales Strategy",
	},
	{
		source: "Selling to High Net Worth Individuals",
	},
	{
		source: "Sales Strategy Unleashed",
	},
	{
		source: "Revolutionize Your Personal Brand with AI",
	},
	{
		source: "Real-Time Marketing Optimization with AI",
	},
	{
		source: "Personal Branding_ Be Real, Not Perfect",
	},
	{
		source: "Personal Branding",
	},
	{
		source: "MY AI DIGITAL BRAND",
	},
	{
		source: "Mindset Matters",
	},
	{
		source: "Leave Your Legacy",
	},
	{
		source: "From Noise To Influence",
	},
	{
		source: "EQ is Important for Leaders",
	},
	{
		source: "Digital Marketing is Key for Your Brand",
	},
	{
		source: "Digital ",
	},
	{
		source: "Copy of The Future of Leadership",
	},
	{
		source: "Brand Legacy Over Currency",
	},
	{
		source: "Beyond 2-2- Why AI Can't Teach!",
	},
	{
		source: "AI-Powered Personal Branding- 5 Game-Changing Tools to Elevate Your Brand",
	},
	{
		source: "AI & BRAND - 03192024 - TikTok - Reels",
	},
	{
		source: "Add Value to Your Clients",
	},
]