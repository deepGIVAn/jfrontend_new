import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Routespath } from "../lib/routes";
import { motion } from "framer-motion";
import { BlogCategories } from "../utils/utils";
import { BlogCard } from "../components/blogs/AllBlogs";
import { format, parseISO } from "date-fns";

const formatDate = (dateString) => {
	if (!dateString) return "";
	try {
		const date = parseISO(dateString);
		return format(date, "MMMM dd, yyyy");
	} catch {
		return "";
	}
};

export default function BlogDetailPage({blog, blogs}) {
	const RelatedPosts = (blogs || []).filter(b => b._id !== blog._id) || [];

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
	}, [RelatedPosts]);


	if (!blog) {
		return (
			<WebLayout>
				<div className="min-h-screen bg-dark-100 flex items-center justify-center">
					<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
				</div>
			</WebLayout>
		);
	}

	// Function to handle social sharing
	const shareOnFacebook = () => {
		window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
	};

	const shareOnTwitter = () => {
		window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`, '_blank');
	};

	const shareOnLinkedIn = () => {
		window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`, '_blank');
	};

	return (
		<WebLayout>
			<div className="bg-white min-h-screen text-black relative">
				<div className="absolute top-0 left-0 w-full h-[500px] md:h-[700px] bg-dark-100 z-[1]" />
				
				{/* Top Hero Section (Theme Background) */}
				<div className="pt-28 pb-10 md:pt-36 md:pb-16 relative z-[5]">
					<div className="max-w-5xl mx-auto px-4 md:px-8">
						{/* Category Tag */}
						{blog?.category && (
							<div className="flex items-center gap-1.5 mb-4 text-white/80 text-xs md:text-sm font-medium tracking-wide">
								<span className="w-1.5 h-1.5 rounded-full bg-[#71A3EE]" />
								{BlogCategories.find(c => c.value === blog.category)?.name || blog.category}
							</div>
						)}

						<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8">
							{/* Large Title */}
							<div className="max-w-5xl">
								<motion.h1
									initial={{ opacity: 0, y: 50, filter: "blur(6px)" }}
									whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
									transition={{ duration: 0.8, ease: "easeOut" }}
									viewport={{ once: true, amount: 0.2 }}
									className="text-[24px] md:text-[32px] lg:text-[44px] font-bold uppercase heading-class leading-[1.2]"
									// style={{
									// 	textShadow: "0 4.867px 17.522px rgba(255, 255, 255, 0.25), 0 -4.867px 17.522px rgba(159, 159, 159, 0.20), 0 -4.867px 32.123px rgba(190, 190, 190, 0.40)",
									// }}
									dangerouslySetInnerHTML={{ __html: blog.title }}
								/>
								<div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-4 text-white/70 text-xs md:text-sm font-medium tracking-wide">
									<div className="flex items-center gap-2">
										<span className="w-1.5 h-1.5 rounded-full bg-[#71A3EE]" />
										<span>By Dr. Jerome Joseph</span>
									</div>
									{blog?.createdAt && (
										<div className="flex items-center gap-2">
											<span className="w-1.5 h-1.5 rounded-full bg-white/30" />
											<span>Published on {formatDate(blog.createdAt)}</span>
										</div>
									)}
								</div>
							</div>

							{/* Social Sharing */}
							<div className="flex space-x-3 md:pb-4">
								<button
									onClick={shareOnFacebook}
									className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
								>
									<img src="/svg/facebook.svg" alt="Share Dr. Jerome Joseph Blog on Facebook" title="Share Dr. Jerome Joseph Blog on Facebook" className="w-4 h-4" />
								</button>
								<button
									onClick={shareOnTwitter}
									className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
								>
									<img src="/svg/twitter.svg" alt="Share Dr. Jerome Joseph Blog on Twitter" title="Share Dr. Jerome Joseph Blog on Twitter" className="w-4 h-4" />
								</button>
								<button
									onClick={shareOnLinkedIn}
									className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
								>
									<img src="/svg/linkedin.svg" alt="Share Dr. Jerome Joseph Blog on LinkedIn" title="Share Dr. Jerome Joseph Blog on LinkedIn" className="w-4 h-4" />
								</button>
							</div>
						</div>
					</div>
				</div>

				{/* Hero Image */}
				<div className="w-full relative z-[5]">
					<div className="max-w-5xl mx-auto px-4 md:px-8">
						<div className="w-full aspect-video rounded-2xl md:rounded-[32px] overflow-hidden mb-8 md:mb-12 shadow-sm border border-gray-100">
							<img
								src={blog.imageUrl}
								alt={blog.title}
								title={blog.title}
								className="w-full h-full object-cover"
							/>
						</div>
					</div>
				</div>

				<div className="max-w-5xl mx-auto pt-8 md:pt-0">
					{/* Blog Content Section 1 */}
					<div className="px-4 md:px-8 pb-8 md:pb-12 text-gray-800 blog-content">
						<div 
							className="blog-content-wrapper" 
							dangerouslySetInnerHTML={{ 
								__html: blog?.content?.replace(/<table/g, '<div class="overflow-x-auto mb-6"><table class="!my-2 w-full border-collapse"') .replace(/<\/table>/g, '</table></div>') 
							}} 
						/>
					</div>

					{/* Video Section */}
					{blog?.videoUrl && (
						<div className="px-4 md:px-8 mb-12 md:mb-16">
							<div className="bg-black p-4 md:p-8 rounded-2xl md:rounded-[32px] border border-gray-100 shadow-sm">
								<h4 className="text-white text-center text-xs md:text-sm lg:text-lg font-semibold tracking-[0.1em] mb-4 md:mb-6 uppercase">
									WATCH VIDEO NOW
								</h4>
								<div className="w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-xl bg-black">
									{blog.videoUrl.includes('youtube.com') || blog.videoUrl.includes('youtu.be') ? (
										<iframe
											width="100%"
											height="100%"
											src={`https://www.youtube.com/embed/${((url) => {
												const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
												const match = url.match(regExp);
												return (match && match[2].length === 11) ? match[2] : null;
											})(blog.videoUrl)}`}
											title="YouTube video player"
											frameBorder="0"
											allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
											allowFullScreen
										></iframe>
									) : (
										<video src={blog.videoUrl} controls className="w-full h-full object-cover">
											<track kind="captions" />
										</video>
									)}
								</div>
							</div>
						</div>
					)}

					{/* Blog Content Section 2 */}
					{blog?.content2 && (
						<div className="px-4 md:px-8 pb-8 md:pb-12 text-gray-800 blog-content">
							<div 
								className="blog-content-wrapper" 
								dangerouslySetInnerHTML={{ 
									__html: blog.content2.replace(/<table/g, '<div class="overflow-x-auto mb-6"><table class="!my-2 w-full border-collapse"') .replace(/<\/table>/g, '</table></div>') 
								}} 
							/>
						</div>
					)}

					{/* Dynamic Sections */}
					{blog?.sections && blog.sections.length > 0 && (
						<div className="px-4 md:px-8 space-y-16 md:space-y-24 mb-16 md:mb-24">
							{blog.sections.map((section, index) => (
								<div key={index} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-12`}>
									<div className="flex-1 w-full md:max-w-[40%]">
										{section.imageUrl && (
											<div className="rounded-xl md:rounded-2xl overflow-hidden shadow-md border border-gray-100 group aspect-square">
												<img 
													src={section.imageUrl} 
													alt={section.title} 
													className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
												/>
											</div>
										)}
									</div>
									<div className="flex-1 w-full">
										<h2 className="text-xl md:text-3xl font-bold text-black mb-4 md:mb-6 leading-tight">
											{section.title}
										</h2>
										<div className="text-gray-600 text-base md:text-lg leading-relaxed section-content" 
											dangerouslySetInnerHTML={{ __html: section.description }}
										/>
									</div>
								</div>
							))}
						</div>
					)}

					{/* Blog Content Section 3 */}
					{blog?.content3 && (
						<div className="px-4 md:px-8 pb-8 md:pb-12 text-gray-800 blog-content">
							<div 
								className="blog-content-wrapper" 
								dangerouslySetInnerHTML={{ 
									__html: blog.content3.replace(/<table/g, '<div class="overflow-x-auto mb-6"><table class="!my-2 w-full border-collapse"') .replace(/<\/table>/g, '</table></div>') 
								}} 
							/>
						</div>
					)}

					{/* Back to Blogs */}
					<div className="px-4 md:px-8 pb-8 md:pb-12">
						{/* Author and Published Date */}
						{/* <div className="flex flex-wrap items-center justify-between gap-y-2 mb-4 text-gray-500 text-xs md:text-sm font-medium tracking-wide w-full">
							<div className="flex items-center gap-1.5">
								<span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
								<span>By Dr. Jerome Joseph</span>
							</div>
							{blog?.createdAt && (
								<div className="flex items-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
									<span>Published on {formatDate(blog.createdAt)}</span>
								</div>
							)}
						</div> */}

						<div className="mt-4 md:mt-8 border-t border-gray-100 pt-4 md:pt-12">
							<Link
								to={Routespath.blogs}
								className="inline-flex items-center text-gray-900 hover:text-[#71A3EE] transition-colors group"
							>
								<div className="w-9 md:w-10 h-9 md:h-10 rounded-full bg-gray-100 flex items-center justify-center mr-4 group-hover:bg-[#71A3EE]/10 transition-all">
									<IconChevronLeft className="h-5 w-5" />
								</div>
								<span className="text-lg font-medium">Back to all blogs</span>
							</Link>
						</div>
					</div>
				</div>

				<div className="bg-dark-100">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] px-4 xl:px-0">
						<div className="flex justify-between mb-0 md:mb-4 items-center">
							<div className="text-white text-xl font-semibold">
								Related Posts
							</div>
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
					<div className="w-full py-[2rem] pb-[70px] overflow-x-hidden">
						<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
							<Swiper
									// modules={[Autoplay]}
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
									onSwiper={(swiper) => (swiperRef.current = swiper)}
									style={{overflow:"visible"}}
							>
								{RelatedPosts.map((data, index) => (
									<SwiperSlide key={`blog${index}`}>
										<Link to={`/blog/${data?.slug}`}>
											<BlogCard item={data} />
										</Link>
									</SwiperSlide>
								))}
							</Swiper>
						</div>
					</div>
				</div>
			</div>
		</WebLayout>
	);
}
