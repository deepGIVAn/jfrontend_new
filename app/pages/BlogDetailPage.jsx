import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { useEffect, useRef, useState } from "react";
import { headingShadowSecondStyle } from "../lib/utils";
import { Swiper, SwiperSlide } from 'swiper/react';
import { BlogCard } from "../components/blogs/AllBlogs";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Routespath } from "../lib/routes";

export default function BlogDetailPage({blog, blogs}) {
	const RelatedPosts = blogs || [];

	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);

	useEffect(() => {
		if (swiperRef.current) {
			const swiper = swiperRef.current;
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);
			
			swiper.on("slideChange", () => {
				console.log(swiper.isBeginning, swiper.isEnd);
				setIsBeginning(swiper.isBeginning);
				setIsEnd(swiper.isEnd);
			});
		}
	}, []);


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
		window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
	};



	return (
		<WebLayout>
			<div className="bg-dark-100 min-h-screen pt-24">
				{/* Blog Header */}
				<div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 md:px-8 pt-12 pb-8">
					<h1 className="text-3xl md:text-[40px] font-bold text-white leading-tight md:leading-[48px]"
						style={headingShadowSecondStyle}
					>
						{blog.title}
					</h1>

					{/* Social Sharing */}
					<div className="flex space-x-3 mt-6">
						<button
							onClick={shareOnFacebook}
							className="w-10 h-10 p-3  rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
						>
							<img src="/svg/facebook.svg" alt="Share Dr Jerome Joseph Blog on Facebook" title="Share Dr Jerome Joseph Blog on Facebook" className="w-4 h-4" />
						</button>
						<button
							onClick={shareOnTwitter}
							className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
						>
							<img src="/svg/twitter.svg" alt="Share Dr Jerome Joseph Blog on Twitter" title="Share Dr Jerome Joseph Blog on Twitter" className="w-4 h-4" />
						</button>
						<button
							onClick={shareOnLinkedIn}
							className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
						>
							<img src="/svg/linkedin.svg" alt="Share Dr Jerome Joseph Blog on LinkedIn" title="Share Dr Jerome Joseph Blog on LinkedIn" className="w-4 h-4" />
						</button>
					</div>
				</div>

				{/* Hero Image */}
				<div className="w-full">
					<div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 md:px-8">
						<div className="w-full aspect-video rounded-xl overflow-hidden mb-12">
							<img
								src={blog.imageUrl}
								alt={blog.title}
								title={blog.title}
								className="w-full h-full object-cover"
							/>
						</div>
					</div>
				</div>

				<div className="max-w-6xl 2xl:max-w-[1440px] mx-auto">
					{/* Blog Content Section 1 */}
					<div className="px-4 md:px-8 pb-12 text-white blog-content">
						<div 
							className="blog-content-wrapper" 
							dangerouslySetInnerHTML={{ 
								__html: blog?.content?.replace(/<table/g, '<div class="overflow-x-auto mb-6"><table class="!my-2"') .replace(/<\/table>/g, '</table></div>') 
							}} 
						/>
					</div>

					{/* Video Section */}
					{blog?.videoUrl && (
						<div className="px-4 md:px-8 mb-16">
							<div className="bg-white/10 p-6 md:p-8 rounded-2xl shadow-sm">
								<h4 className="text-white text-center text-sm md:text-lg font-semibold tracking-[0.3em] mb-6 uppercase sf-inter-heading">
									WATCH VIDEO NOW
								</h4>
								<div className="w-full aspect-video rounded-xl overflow-hidden shadow-xl bg-black">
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
						<div className="px-4 md:px-8 pb-12 text-white blog-content">
							<div 
								className="blog-content-wrapper" 
								dangerouslySetInnerHTML={{ 
									__html: blog.content2.replace(/<table/g, '<div class="overflow-x-auto mb-6"><table class="!my-2"') .replace(/<\/table>/g, '</table></div>') 
								}} 
							/>
						</div>
					)}

					{/* Dynamic Sections */}
					{blog?.sections && blog.sections.length > 0 && (
						<div className="px-4 md:px-8 space-y-24 mb-24">
							{blog.sections.map((section, index) => (
								<div key={index} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16`}>
									<div className="flex-1 w-full">
										{section.imageUrl && (
											<div className="rounded-2xl overflow-hidden shadow-xl border border-white/10 group aspect-4/3">
												<img 
													src={section.imageUrl} 
													alt={section.title} 
													className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
												/>
											</div>
										)}
									</div>
									<div className="flex-1 w-full">
										<h2 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight" style={headingShadowSecondStyle}>
											{section.title}
										</h2>
										<div className="text-gray-300 text-lg leading-relaxed section-content" 
											dangerouslySetInnerHTML={{ __html: section.description }}
										/>
									</div>
								</div>
							))}
						</div>
					)}

					{/* Blog Content Section 3 */}
					{blog?.content3 && (
						<div className="px-4 md:px-8 pb-12 text-white blog-content">
							<div 
								className="blog-content-wrapper" 
								dangerouslySetInnerHTML={{ 
									__html: blog.content3.replace(/<table/g, '<div class="overflow-x-auto mb-6"><table class="!my-2"') .replace(/<\/table>/g, '</table></div>') 
								}} 
							/>
						</div>
					)}

					{/* Back to Blogs */}
					<div className="px-4 md:px-8 pb-24">
						<div className="mt-8 border-t border-white/10 pt-12">
							<Link
								to={Routespath.blogs}
								className="inline-flex items-center text-white hover:text-blue-400 transition-colors group"
							>
								<div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 group-hover:bg-blue-500/20 transition-all">
									<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
										<path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
									</svg>
								</div>
								<span className="text-lg font-medium">Back to all blogs</span>
							</Link>
						</div>
					</div>
				</div>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] px-4 xl:px-0">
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
		</WebLayout>
	);
}


// const RelatedPosts = Blogs;