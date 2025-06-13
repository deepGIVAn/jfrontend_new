// import React from 'react'

import SectionTitle from "../SectionTitle";

export default function AllVideos() {
	return (
	<div className="bg-dark-100">
		<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0 mb-10">
			<SectionTitle
				text="All Videos"
				className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
			/>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4">
				{Videos.map((item, index)=>(
					<div key={`vc_${index}`}>
						<VideoCard item={item} />
					</div>
				))}
			</div>
		</div>
		<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0">
			<SectionTitle
				text="Shorts"
				className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
			/>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 mt-4">
				{Shorts.map((item, index)=>(
					<div key={`short_${index}`}>
						<ShortsCard item={item} />
					</div>
				))}
			</div>
		</div>
	</div>
	)
}

const VideoCard = ({item}) => {
	return (
		<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[336/189] rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6">
					<iframe width="100%" height="100%" src={item.youtube} frameBorder="0" title={item.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
				</div>
				<p className="font-medium text-md md:text-xl mb-2">
					{item.title}
				</p>
				<p className="opacity-60 text-[12px]">
					{formatTimeDifference(new Date(item.created_at))}
				</p>
			</div>
		</div>
	)
}

const ShortsCard = ({item}) => {
	return (
		<div className="text-white w-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl p-4 md:p-4 2xl:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[9/16] rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6 flex items-center justify-center">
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
				<p className="font-medium text-md md:text-xl mb-2">
					{item.title}
				</p>
				<p className="opacity-60 text-[12px]">
					{formatTimeDifference(new Date(item.created_at))}
				</p>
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
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/-nM7DLnKrBM?si=4GPpRFP22UxCIe-P"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/WpF5jyIruAQ?si=HuIqtqA3Ic0XoJ7M"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/ijOoiVKAq8U?si=OmheE94od9s99CvS"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/j4wW9-XxUZ0?si=NuzASGSn73QhwpTM"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/x1iRjKWS_2w?si=II-s4PCrFNkl-8cg"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/X1eina5hkxk?si=If9jL4H_TOXxMkMP"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/2xRo1bQoO88?si=k_3RGww_undr2vWK"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/LnoL0wcBbuw?si=C1dv8q9lLfo_4n3M"
	// },
	// {
	// 	title: "Brand minute: Creating Brand Leaders-Live in Bali",
	// 	created_at: "2025-05-07T12:28:00.000Z",
	// 	youtube: "https://www.youtube.com/embed/NLD8uNYOYGk?si=mckG2sR7BUKprcY_"
	// },
]