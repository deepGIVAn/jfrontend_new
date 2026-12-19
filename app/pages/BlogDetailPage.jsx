import { Link } from "react-router";
import { sanitizeHtml } from "../utils/sanitizeHtml";
import WebLayout from "../layouts/WebLayout";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import { IconChevronLeft, IconChevronRight, IconLink, IconCheck, IconBrandWhatsapp, IconBrandFacebook, IconBrandX, IconBrandLinkedin, IconPlayerPlayFilled } from "@tabler/icons-react";
import { Routespath } from "../lib/routes";
import { motion } from "framer-motion";
import { BlogCategories, formatCategoryName } from "../utils/utils";
import { stripNofollowFromHtml } from "../utils/stripNofollowFromHtml";
import { BlogCard } from "../components/blogs/AllBlogs";
import { format, parseISO } from "date-fns";
import PopupOverlay from "../components/common/PopupOverlay";
import Button from "../components/Button";
import DownloadAiBookModal from "../components/common/DownloadAiBookModal";

const ContactPopup = lazy(() => import("../components/ContactPopup"));
const Enquiryform = lazy(() => import("../components/meeting/Enquiryform"));

const formatDate = (dateString) => {
	if (!dateString) return "";
	try {
		const date = parseISO(dateString);
		return format(date, "MMMM dd, yyyy");
	} catch {
		return "";
	}
};

const wrapTables = (html) =>
	(html || "")
		.replace(/<colgroup>[\s\S]*?<\/colgroup>/gi, "")
		.replace(/<(col|th|td)(\s[^>]*)?>/gi, (_match, tag, attrs = "") => {
			const cleaned = (attrs || "")
				.replace(/\sstyle="[^"]*"/gi, "")
				.replace(/\swidth="[^"]*"/gi, "")
				.replace(/\sheight="[^"]*"/gi, "");
			return `<${tag}${cleaned}>`;
		})
		.replace(/<table([^>]*)>/gi, (_match, attrs = "") => {
			const cleanedAttrs = attrs
				.replace(/\sstyle="[^"]*"/gi, "")
				.replace(/\sclass="[^"]*"/gi, "")
				.replace(/\swidth="[^"]*"/gi, "");
			return `<div class="blog-table-scroll"><table class="blog-table"${cleanedAttrs}>`;
		})
		.replace(/<\/table>/g, "</table></div>");

const escapeAttr = (value) =>
	String(value || "")
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");

const stripTags = (html) =>
	(html || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").trim();

const ensureImageAlts = (html, fallbackAlt) => {
	if (!html) return "";
	const alt = escapeAttr(stripTags(fallbackAlt) || "Blog image");
	return html.replace(/<img\b([^>]*)>/gi, (full, attrs = "") => {
		if (/\balt\s*=\s*["'][^"']+["']/i.test(attrs)) return full;
		if (/\balt\s*=\s*["']\s*["']/i.test(attrs)) {
			return `<img${attrs.replace(/\balt\s*=\s*["']\s*["']/i, ` alt="${alt}"`)}>`;
		}
		return `<img alt="${alt}"${attrs}>`;
	});
};

/** Enforce one page H1: demote body H1→H2, H4–H6→H3. */
const processHtml = (html, fallbackAlt = "") => {
	if (!html) return "";
	let next = stripNofollowFromHtml(html);
	next = wrapTables(next);
	next = ensureImageAlts(next, fallbackAlt);

	// Demote extra H1s in the article body (page already has the title H1)
	next = next.replace(/<h1(\s[^>]*)?>/gi, "<h2$1>").replace(/<\/h1>/gi, "</h2>");
	// Never use H4 or below — promote to H3
	next = next
		.replace(/<h[4-6](\s[^>]*)?>/gi, "<h3$1>")
		.replace(/<\/h[4-6]>/gi, "</h3>");

	return next;
};

export default function BlogDetailPage({blog, blogs}) {
	const RelatedPosts = (blogs || []).filter(b => b._id !== blog._id) || [];

	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);
	const [copied, setCopied] = useState(false);
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
	const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
	const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

	const imageAltFallback = stripTags(blog?.title) || "Blog image";
	const processedContent = processHtml(blog?.content, imageAltFallback);
	const processedContent2 = processHtml(blog?.content2, imageAltFallback);
	const processedContent3 = processHtml(blog?.content3, imageAltFallback);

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

	const shareOnFacebook = () => {
		window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
	};

	const shareOnTwitter = () => {
		window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`, '_blank');
	};

	const shareOnLinkedIn = () => {
		window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`, '_blank');
	};

	const shareOnWhatsapp = () => {
		window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(blog.title + ' ' + window.location.href)}`, '_blank');
	};

	const copyLink = () => {
		navigator.clipboard.writeText(window.location.href);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	const renderCTA = (content, btnTxt, btnLink) => {
		if (!content) return null;
		
		return (
			<div className="mb-12 md:mb-16">
				<div className="bg-dark-100 rounded-2xl md:rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
					<h3 className="text-white text-xl md:text-2xl font-semibold leading-tight max-w-xl">
						{content}
					</h3>
					{btnTxt && btnLink && (
						<a 
							href={btnLink}
							target="_blank"
							rel="noopener noreferrer"
							className="block flex-shrink-0"
						>
							<Button text={btnTxt} size="large" />
						</a>
					)}
				</div>
			</div>
		);
	};

	return (
		<WebLayout>
			<div className="bg-white min-h-screen text-black relative">
				<div className="absolute top-0 left-0 w-full h-[500px] md:h-[700px] bg-dark-100 z-[1]" />
				
				{/* Top Hero Section (Theme Background) */}
				<div className="pt-28 pb-10 md:pt-36 md:pb-16 relative z-[5]">
					<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0">
						{/* Top Section: Category Tag + Full Width Title */}
						<div className="w-full">
							{blog?.category && (
								<div className="flex items-center gap-1.5 mb-4 text-white/80 text-[15px] leading-[1.5] font-medium tracking-wide">
									<span className="w-1.5 h-1.5 rounded-full bg-[#71A3EE]" />
									{formatCategoryName(blog.category)}
								</div>
							)}

							<motion.h1
								id="blog-title"
								initial={false}
								transition={{ duration: 0.8, ease: "easeOut" }}
								className="w-full text-[24px] md:text-[40px] font-bold uppercase heading-class leading-[1.2]"
								dangerouslySetInnerHTML={{ __html: sanitizeHtml(blog.title) }}
							/>
						</div>

						{/* Bottom Section: 2 Half Divs (Metadata Left, Social Share Right) */}
						<div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
							<div className="flex flex-col gap-1 text-white/70 text-[15px] leading-[1.5] font-normal tracking-wide">
								{blog?.createdAt && (
									<span>Published on {formatDate(blog.createdAt)}</span>
								)}
								<span>By Team Dr. Jerome Joseph</span>
							</div>

							<div className="flex items-center space-x-3">
								<button
									onClick={shareOnFacebook}
									aria-label="Share on Facebook"
									className="w-10 h-10 p-2.5 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all cursor-pointer text-white"
								>
									<IconBrandFacebook size={16} />
								</button>
								<button
									onClick={shareOnTwitter}
									aria-label="Share on X (Twitter)"
									className="w-10 h-10 p-2.5 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all cursor-pointer text-white"
								>
									<IconBrandX size={16} />
								</button>
								<button
									onClick={shareOnLinkedIn}
									aria-label="Share on LinkedIn"
									className="w-10 h-10 p-2.5 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all cursor-pointer text-white"
								>
									<IconBrandLinkedin size={16} />
								</button>
								<button
									onClick={shareOnWhatsapp}
									aria-label="Share on WhatsApp"
									className="w-10 h-10 p-2.5 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all cursor-pointer text-white"
								>
									<IconBrandWhatsapp size={16} />
								</button>
								<button
									onClick={copyLink}
									aria-label="Copy link"
									className="w-10 h-10 p-2.5 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all text-white cursor-pointer"
								>
									{copied ? <IconCheck size={16} /> : <IconLink size={16} />}
								</button>
							</div>
						</div>

						{/* 2-Column Grid: Starts immediately below Title & Metadata in Hero Section */}
						<div className="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start mt-8 md:mt-12">
							{/* Main Blog Article Content Column */}
							<div className="flex-1 min-w-0 flex flex-col gap-[30px] w-full">
								{/* Hero Banner Image */}
								<div className="w-full aspect-video rounded-2xl md:rounded-[32px] overflow-hidden shadow-sm border border-gray-100 bg-black">
									<img
										fetchPriority="high"
										decoding="async"
										src={blog.imageUrl}
										alt={imageAltFallback}
										title={stripTags(blog.title) || imageAltFallback}
										className="w-full h-full object-cover"
									/>
								</div>

								{/* Blog Content Section 1 */}
								<div className="text-gray-800 blog-content">
									<div
										className="blog-content-wrapper"
										dangerouslySetInnerHTML={{ __html: processedContent }}
									/>
								</div>

								{renderCTA(blog?.cta1_content, blog?.cta1_btntxt, blog?.cta1_btnlink)}

								{/* Video Section */}
								{blog?.videoUrl && (
									<div>
										<div className="bg-black p-4 md:p-8 rounded-2xl md:rounded-[32px] border border-gray-100 shadow-sm">
											<p className="text-white text-center text-[15px] leading-[1.5] font-semibold tracking-[0.1em] mb-4 md:mb-6 uppercase">
												WATCH VIDEO NOW
											</p>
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
									<div className="text-gray-800 blog-content">
										<div
											className="blog-content-wrapper"
											dangerouslySetInnerHTML={{ __html: processedContent2 }}
										/>
									</div>
								)}

								{renderCTA(blog?.cta2_content, blog?.cta2_btntxt, blog?.cta2_btnlink)}

								{/* Dynamic Sections */}
								{blog?.sections && blog.sections.length > 0 && (
									<div className="flex flex-col gap-[30px]">
										{blog.sections.map((section, index) => (
											<div key={index} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-12`}>
												<div className="flex-1 w-full md:max-w-[40%]">
													{section.imageUrl && (
														<div className="rounded-xl md:rounded-2xl overflow-hidden shadow-md border border-gray-100 group aspect-square">
															<img
																loading="lazy"
																decoding="async"
																src={section.imageUrl}
																alt={section.title}
																className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
															/>
														</div>
													)}
												</div>
												<div className="flex-1 w-full">
													<h2
														className="text-[24px] md:text-[28px] font-semibold text-black mb-5 mt-0 leading-[1.25]"
													>
														{section.title}
													</h2>
													<div className="text-gray-600 blog-content"
														dangerouslySetInnerHTML={{
															__html: processHtml(section.description || "", imageAltFallback),
														}}
													/>
												</div>
											</div>
										))}
									</div>
								)}

								{/* Blog Content Section 3 */}
								{blog?.content3 && (
									<div className="text-gray-800 blog-content">
										<div
											className="blog-content-wrapper"
											dangerouslySetInnerHTML={{ __html: processedContent3 }}
										/>
									</div>
								)}

								{/* Back to Blogs & Social Share */}
								<div className="pb-8 md:pb-12">
									<div className="border-t border-gray-100 pt-6 md:pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
										<Link
											to={Routespath.blogs}
											className="inline-flex items-center text-gray-900 hover:text-[#71A3EE] transition-colors group"
										>
											<div className="w-9 md:w-10 h-9 md:h-10 rounded-full bg-gray-100 flex items-center justify-center mr-4 group-hover:bg-[#71A3EE]/10 transition-all">
												<IconChevronLeft className="h-5 w-5" />
											</div>
											<span className="text-lg font-medium">Back to all blogs</span>
										</Link>

										<div className="flex items-center space-x-3">
											<button
												onClick={shareOnFacebook}
												aria-label="Share on Facebook"
												className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer shadow-sm"
											>
												<IconBrandFacebook size={16} />
											</button>
											<button
												onClick={shareOnTwitter}
												aria-label="Share on X (Twitter)"
												className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer shadow-sm"
											>
												<IconBrandX size={16} />
											</button>
											<button
												onClick={shareOnLinkedIn}
												aria-label="Share on LinkedIn"
												className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer shadow-sm"
											>
												<IconBrandLinkedin size={16} />
											</button>
											<button
												onClick={shareOnWhatsapp}
												aria-label="Share on WhatsApp"
												className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer shadow-sm"
											>
												<IconBrandWhatsapp size={16} />
											</button>
											<button
												onClick={copyLink}
												aria-label="Copy link"
												className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer shadow-sm"
											>
												{copied ? <IconCheck size={16} /> : <IconLink size={16} />}
											</button>
										</div>
									</div>
								</div>

								{/* Author Profile Card */}
								<div className="bg-[#F8FAFC] border border-gray-200/90 rounded-2xl md:rounded-[28px] p-6 md:p-8 mt-2 shadow-sm">
									<div className="flex flex-col sm:flex-row items-start gap-5 md:gap-6">
										{/* Author Avatar */}
										<div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border border-gray-200 shadow-sm flex-shrink-0 bg-white">
											<img
												loading="lazy"
												decoding="async"
												src="https://avatar.jeromejoseph.com/jerome.avif"
												alt="Dr. Jerome Joseph - Recognized #2 Global Brand Guru"
												title="Dr. Jerome Joseph"
												className="w-full h-full object-cover object-top rounded-full"
											/>
										</div>

										{/* Header Info: Name + Tagline + Socials */}
										<div className="flex-1 min-w-0 flex flex-col gap-2">
											<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
												<div>
													<h3 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
														Dr. Jerome Joseph
													</h3>
													<p className="text-[13px] md:text-[14px] font-semibold text-[#1E5AAD] mt-0.5">
														Singapore-Based Global Keynote Speaker | Corporate Trainer | <br className="2xl:hidden" /> Brand &amp; AI Expert
													</p>
												</div>

												{/* Official Downloaded Brand Icons Row */}
												<div className="flex items-center gap-2">
													<a
														href="https://www.linkedin.com/in/jeromebrandguru"
														target="_blank"
														rel="noreferrer"
														aria-label="Dr. Jerome Joseph on LinkedIn"
														className="w-7 h-7 md:w-8 md:h-8 hover:scale-110 hover:opacity-90 transition-all duration-200 inline-flex items-center justify-center flex-shrink-0"
													>
														<img src="/svg/social/linkedin.svg" alt="LinkedIn" className="w-full h-full object-contain rounded-lg shadow-xs" />
													</a>
													<a
														href="https://x.com/jeromejoseph"
														target="_blank"
														rel="noreferrer"
														aria-label="Dr. Jerome Joseph on X"
														className="w-7 h-7 md:w-8 md:h-8 hover:scale-110 hover:opacity-90 transition-all duration-200 inline-flex items-center justify-center flex-shrink-0"
													>
														<img src="/svg/social/x.svg" alt="X (Twitter)" className="w-full h-full object-contain rounded-lg shadow-xs" />
													</a>
													<a
														href="https://www.youtube.com/jeromejoseph"
														target="_blank"
														rel="noreferrer"
														aria-label="Dr. Jerome Joseph on YouTube"
														className="w-7 h-7 md:w-8 md:h-8 hover:scale-110 hover:opacity-90 transition-all duration-200 inline-flex items-center justify-center flex-shrink-0"
													>
														<img src="/svg/social/youtube.svg" alt="YouTube" className="w-full h-full object-contain rounded-lg shadow-xs" />
													</a>
													<a
														href="https://open.spotify.com/show/5QfQitEu5hjcuvQUL9fdd6"
														target="_blank"
														rel="noreferrer"
														aria-label="Dr. Jerome Joseph on Spotify"
														className="w-7 h-7 md:w-8 md:h-8 hover:scale-110 hover:opacity-90 transition-all duration-200 inline-flex items-center justify-center flex-shrink-0"
													>
														<img src="/svg/social/spotify.svg" alt="Spotify" className="w-full h-full object-contain rounded-lg shadow-xs" />
													</a>
													<a
														href="https://www.facebook.com/DrJeromeJoseph"
														target="_blank"
														rel="noreferrer"
														aria-label="Dr. Jerome Joseph on Facebook"
														className="w-7 h-7 md:w-8 md:h-8 hover:scale-110 hover:opacity-90 transition-all duration-200 inline-flex items-center justify-center flex-shrink-0"
													>
														<img src="/svg/social/facebook.svg" alt="Facebook" className="w-full h-full object-contain rounded-lg shadow-xs" />
													</a>
													<a
														href="https://www.tiktok.com/@drjeromejoseph"
														target="_blank"
														rel="noreferrer"
														aria-label="Dr. Jerome Joseph on TikTok"
														className="w-7 h-7 md:w-8 md:h-8 hover:scale-110 hover:opacity-90 transition-all duration-200 inline-flex items-center justify-center flex-shrink-0"
													>
														<img src="/svg/social/tiktok.svg" alt="TikTok" className="w-full h-full object-contain rounded-lg shadow-xs" />
													</a>
												</div>
											</div>
										</div>
									</div>

									{/* Author Bio Body */}
									<div className="mt-5 pt-5 border-t border-gray-200/70 flex flex-col gap-3.5 text-gray-700 text-[14px] md:text-[15px] leading-[1.7] font-normal">
										<p>
											Dr. Jerome Joseph is a Singapore-based global 
											{" "}<Link to={Routespath.keynotes} 
												className="text-[#1E5AAD] underline font-medium hover:text-blue-800 transition-colors"
											>keynote speaker</Link>,{" "}
											<Link to={Routespath.corporateTraining} 
												className="text-[#1E5AAD] underline font-medium hover:text-blue-800 transition-colors"
											>corporate trainer</Link>,{" "}
											<Link to={Routespath.strategicadvisory} 
												className="text-[#1E5AAD] underline font-medium hover:text-blue-800 transition-colors"
											>brand strategist</Link>, AI and business transformation expert, and best-selling author.
										</p>
										<p>
											With 30+ years of experience, he has worked with 1,000+ brands across 41 countries, helping leaders, organisations and professionals strengthen their brands, embrace AI and improve business performance.
										</p>
										<p>
											Ranked No. 2 in the world as a Global Brand Guru in 2020 and 2022, Dr. Jerome Joseph is a former CEO and Board Member of a publicly listed brand agency, the author of 
											{" "}<Link to={Routespath.books}
												className="text-[#1E5AAD] underline font-medium hover:text-blue-800 transition-colors"
											>14 books</Link>
											, a Certified Speaking Professional (CSP), Global Speaking Fellow (GSF), and the youngest inductee into the Asia Speaker Hall of Fame.
										</p>
										<p>
											He delivers international keynotes, corporate training and advisory programmes in <strong className="font-semibold text-gray-900">AI, sales, branding, personal branding, leadership and customer experience</strong>.
										</p>
										<p className="text-gray-800 pt-1">
											Explore Dr. Jerome Joseph&apos;s keynotes, training and advisory programmes at{" "}
											<Link
												to={Routespath.home}
												className="text-[#1E5AAD] underline font-medium hover:text-blue-800 transition-colors"
											>
												website
											</Link>.
										</p>
									</div>
								</div>
							</div>

							{/* Right-Side Speaker Profile Card */}
							<aside 
								className="w-full lg:w-[310px] xl:w-[330px] flex-shrink-0 lg:sticky lg:top-24 xl:top-28 self-start max-h-[calc(100vh-6.5rem)] xl:max-h-[calc(100vh-7.5rem)] overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-8 lg:pb-6"
								data-lenis-prevent
							>
								<div className="bg-white rounded-2xl md:rounded-[24px] border border-gray-200/80 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4 relative overflow-hidden">
									{/* Top-Right Concentric Decorative Circles */}
									<div className="absolute top-0 right-0 w-24 h-24 rounded-full border border-dark-100/20 pointer-events-none translate-x-1/3 -translate-y-1/3" />
									<div className="absolute top-0 right-0 w-32 h-32 rounded-full border border-dark-100/20 pointer-events-none translate-x-1/3 -translate-y-1/3" />

									{/* Label */}
									<div className="flex items-center gap-2 relative z-10">
										<span className="text-[11px] font-bold text-[#1E5AAD] uppercase">
											WHO AM I
										</span>
									</div>

									{/* Headline */}
									<h3 className="text-gray-900 text-[16px] md:text-[22px] font-bold leading-snug relative z-10">
										Global Brand Guru and award-winning keynote speaker,{" "}
										<span className="text-gray-500 font-normal">
											helping brands thrive in the age of AI.
										</span>
									</h3>

									{/* Subtitle / Credential */}
									<p className="text-[13px] text-gray-600 leading-relaxed relative z-10">
										Ranked No. 2 globally (2020 & 2022), with 30+ years of experience across 41 countries.
									</p>

									{/* Video Thumbnail */}
									<div
										onClick={() => setIsVideoPopupOpen(true)}
										className="w-full rounded-xl overflow-hidden relative group cursor-pointer border border-gray-100 shadow-sm bg-black z-10"
									>
										<img
											src="/images/ai-training/youtube-xB7gQ0tNQEo.jpg"
											alt="Dr. Jerome Joseph Showreel - #2 Global Brand Guru and Hall of Fame Speaker"
											title="Watch Dr. Jerome Joseph Showreel"
											className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
										/>
										<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
										<div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
											<button
												type="button"
												aria-label="Play Showreel"
												className="rounded-full bg-white hover:bg-[#f1f1f1] p-3 md:p-3.5 shadow-xl transition-all duration-300 transform group-hover:scale-110 flex items-center justify-center cursor-pointer"
											>
												<IconPlayerPlayFilled className="text-black ml-0.5" size={22} />
											</button>
										</div>
										<div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] font-medium tracking-wide">
											<span className="bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10">
												Watch Keynote Reel
											</span>
										</div>
									</div>

									{/* Contact Button */}
									<div className="relative z-10">
										<Button
											text="Contact Me"
											size="large"
											onClick={() => setIsContactPopupOpen(true)}
											customclassName="w-full text-center !bg-dark-100 !text-white !border-dark-100 hover:!bg-dark-100 hover:!text-white hover:!border-dark-100 shadow-md"
										/>
									</div>
								</div>

								{/* Free AI Guide Book Card */}
								<div className="mt-6 rounded-2xl md:rounded-[24px] border border-white/10 bg-gradient-to-br from-[#0A0B11] to-[#141624] p-5 md:p-6 shadow-xl flex flex-col gap-4 relative overflow-hidden text-white group hover:border-[#86B6FF]/30 transition-all duration-300">
									{/* Top-Right Decorative Glow */}
									<div className="absolute top-0 right-0 w-36 h-36 bg-[#71A3EE]/10 rounded-full blur-2xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
									{/* Top-Right Concentric Decorative Circles */}
									<div className="absolute top-0 right-0 w-20 h-20 rounded-full border border-[#71A3EE] pointer-events-none translate-x-1/3 -translate-y-1/3" />
									<div className="absolute top-0 right-0 w-28 h-28 rounded-full border border-[#71A3EE] pointer-events-none translate-x-1/3 -translate-y-1/3" />

									{/* Eyebrow Badge */}
									<div className="flex items-center gap-2 relative z-10">
										<span className="text-[11px] font-bold text-[#71A3EE] uppercase">
											FREE AI GUIDE
										</span>
									</div>

									{/* Title & Subtitle */}
									<div className="relative z-10 space-y-1.5">
										<h3 className="text-white text-[16px] md:text-[20px] font-bold leading-snug">
											101 Ways to Use AI to Grow Your Business
										</h3>
										<p className="text-[12.5px] text-white/70 leading-relaxed">
											A practical guide for business owners, teams and organisations to save time, work smarter and scale faster.
										</p>
									</div>

									{/* Book Cover Image */}
									<div 
										onClick={() => setIsDownloadModalOpen(true)}
										className="w-full flex justify-center items-center py-2 relative z-10 cursor-pointer"
									>
										<img
											src="/images/101_ai_use.webp"
											alt="101 Ways to Use AI to Grow Your Business - Free Guide"
											title="101 Ways to Use AI to Grow Your Business"
											className="max-h-[220px] w-auto object-contain rounded-lg drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-500"
										/>
									</div>

									{/* Download Button */}
									<div className="relative z-10 mt-1">
										<Button
											text="Download Free"
											size="large"
											onClick={() => setIsDownloadModalOpen(true)}
											customclassName="w-full text-center shadow-lg"
										/>
									</div>
								</div>
							</aside>
						</div>
					</div>
				</div>

				<div className="bg-dark-100 pt-14 md:pt-18">
					<Suspense fallback={null}>
						<Enquiryform title="Contact Dr. Jerome Joseph" />
					</Suspense>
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

			<PopupOverlay
				isOpen={isVideoPopupOpen}
				onClose={() => setIsVideoPopupOpen(false)}
				contentClassName="bg-[#0A0B11] h-auto rounded-2xl my-8 p-0 relative overflow-hidden"
			>
				<div className="w-full p-1 flex items-center justify-center">
					<div className="max-w-4xl aspect-video w-[90vw] md:w-[80vw]">
						{isVideoPopupOpen && (
							<iframe
								src="https://www.youtube.com/embed/xB7gQ0tNQEo?autoplay=1"
								title="Dr. Jerome Joseph Showreel"
								className="h-full w-full rounded-xl"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								allowFullScreen
							/>
						)}
					</div>
				</div>
			</PopupOverlay>

			{isContactPopupOpen && (
				<Suspense fallback={null}>
					<ContactPopup isOpen={isContactPopupOpen} onClose={() => setIsContactPopupOpen(false)} />
				</Suspense>
			)}

			<DownloadAiBookModal
				isOpen={isDownloadModalOpen}
				onClose={() => setIsDownloadModalOpen(false)}
			/>
		</WebLayout>
	);
}
