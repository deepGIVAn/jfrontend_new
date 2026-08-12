import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import { IconChevronLeft, IconChevronRight, IconLink, IconCheck, IconBrandWhatsapp, IconBrandFacebook, IconBrandX, IconBrandLinkedin } from "@tabler/icons-react";
import { Routespath } from "../lib/routes";
import { motion } from "framer-motion";
import { BlogCategories } from "../utils/utils";
import { stripNofollowFromHtml } from "../utils/stripNofollowFromHtml";
import { BlogCard } from "../components/blogs/AllBlogs";
import { format, parseISO } from "date-fns";
import { useLenis } from "../components/LenisProvider";

const formatDate = (dateString) => {
	if (!dateString) return "";
	try {
		const date = parseISO(dateString);
		return format(date, "MMMM dd, yyyy");
	} catch {
		return "";
	}
};

const slugifyHeading = (text) =>
	text
		.toLowerCase()
		.replace(/&nbsp;/gi, " ")
		.replace(/&amp;/gi, "and")
		.replace(/&#\d+;|&[a-z]+;/gi, "")
		.replace(/[^\w\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-")
		.replace(/-+/g, "-");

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

/** Enforce one page H1: demote body H1→H2, H4–H6→H3. Collect H2 for TOC. */
const createHeadingProcessor = () => {
	const usedIds = new Map();
	const headings = [];

	const makeId = (text) => {
		const base = slugifyHeading(text) || "section";
		const count = usedIds.get(base) || 0;
		usedIds.set(base, count + 1);
		return count === 0 ? base : `${base}-${count + 1}`;
	};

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

		return next.replace(
			/<(h[2-3])(\s[^>]*)?>([\s\S]*?)<\/\1>/gi,
			(full, tag, attrs = "", inner) => {
				const text = stripTags(inner);
				if (!text) return full;

				const existingId = attrs.match(/\sid=["']([^"']+)["']/i);
				const id = existingId?.[1] || makeId(text);
				if (!existingId) {
					attrs = `${attrs || ""} id="${id}"`;
				}

				if (tag.toLowerCase() === "h2") {
					headings.push({ id, text, level: "h2" });
				}

				return `<${tag}${attrs}>${inner}</${tag}>`;
			}
		);
	};

	const addManualHeading = (text) => {
		if (!text?.trim()) return null;
		const id = makeId(text.trim());
		headings.push({ id, text: text.trim(), level: "h2" });
		return id;
	};

	return { processHtml, addManualHeading, headings };
};

export default function BlogDetailPage({blog, blogs}) {
	const RelatedPosts = (blogs || []).filter(b => b._id !== blog._id) || [];
	const lenis = useLenis();

	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);
	const [activeHeadingId, setActiveHeadingId] = useState("");
	const [copied, setCopied] = useState(false);

	const headingProcessor = createHeadingProcessor();
	const imageAltFallback = stripTags(blog?.title) || "Blog image";
	const processedContent = headingProcessor.processHtml(blog?.content, imageAltFallback);
	const processedContent2 = headingProcessor.processHtml(blog?.content2, imageAltFallback);
	const sectionIds = (blog?.sections || []).map((section) =>
		headingProcessor.addManualHeading(section.title)
	);
	const processedContent3 = headingProcessor.processHtml(blog?.content3, imageAltFallback);
	const tableOfContents = headingProcessor.headings;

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

	useEffect(() => {
		if (!tableOfContents.length || typeof window === "undefined") return;

		const ids = tableOfContents.map((item) => item.id);

		const getReadingLine = () => {
			// Active marker sits below sticky header, scales with viewport
			const fromViewport = window.innerHeight * 0.28;
			return Math.min(300, Math.max(160, fromViewport));
		};

		let rafId = 0;
		const updateActiveHeading = () => {
			rafId = 0;
			const readingLine = getReadingLine();
			let currentId = ids[0];

			for (const id of ids) {
				const el = document.getElementById(id);
				if (!el) continue;
				if (el.getBoundingClientRect().top <= readingLine) {
					currentId = id;
				} else {
					break;
				}
			}

			setActiveHeadingId((prev) => (prev === currentId ? prev : currentId));
		};

		const scheduleUpdate = () => {
			if (rafId) return;
			rafId = window.requestAnimationFrame(updateActiveHeading);
		};

		updateActiveHeading();

		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		document.addEventListener("scroll", scheduleUpdate, { passive: true, capture: true });
		window.addEventListener("resize", scheduleUpdate);

		let attachedLenis = null;
		const attachLenis = () => {
			const instance = lenis?.current;
			if (!instance || attachedLenis === instance) return;
			if (attachedLenis) attachedLenis.off("scroll", scheduleUpdate);
			attachedLenis = instance;
			attachedLenis.on("scroll", scheduleUpdate);
		};
		attachLenis();
		const lenisPoll = window.setInterval(attachLenis, 200);

		// Safety net: keep TOC in sync even if a scroll event is missed (Lenis / layout shifts)
		const syncPoll = window.setInterval(updateActiveHeading, 200);

		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", scheduleUpdate);
			document.removeEventListener("scroll", scheduleUpdate, { capture: true });
			window.removeEventListener("resize", scheduleUpdate);
			window.clearInterval(lenisPoll);
			window.clearInterval(syncPoll);
			if (attachedLenis) attachedLenis.off("scroll", scheduleUpdate);
		};
	}, [blog?._id, blog?.content, blog?.content2, blog?.content3, blog?.sections, lenis]);

	const scrollToHeading = (event, id) => {
		event.preventDefault();
		const target = document.getElementById(id);
		if (!target) return;

		setActiveHeadingId(id);

		const offset = -Math.min(300, Math.max(160, window.innerHeight * 0.28));

		if (lenis?.current) {
			lenis.current.scrollTo(target, { offset });
		} else {
			const top = target.getBoundingClientRect().top + window.scrollY + offset;
			window.scrollTo({ top, behavior: "smooth" });
		}

		window.history.replaceState(null, "", `#${id}`);
	};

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

	const TocNav = ({ className = "" }) => (
		<nav className={`rounded-2xl border border-gray-200 bg-white overflow-hidden ${className}`}>
			<p className="text-[11px] font-semibold uppercase text-gray-700 bg-[#EEF4FC] px-5 py-3 border-b border-[#D6E4F7]">
				On this page
			</p>
			<ul className="space-y-[6px] p-2">
				{tableOfContents.map((item) => {
					const isActive = activeHeadingId === item.id;
					return (
						<li key={item.id}>
							<a
								href={`#${item.id}`}
								onClick={(event) => scrollToHeading(event, item.id)}
								className={`block text-[12px] rounded-md px-2 py-1 transition-colors border-l-2 ${
									isActive
										? "text-[#1E5AAD] bg-[#EEF4FC] border-[#71A3EE]"
										: "text-gray-700 hover:text-gray-900 border-transparent hover:bg-gray-50"
								}`}
							>
								{item.text}
							</a>
						</li>
					);
				})}
			</ul>
		</nav>
	);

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
							<button className="px-6 py-3 bg-[#71A3EE] text-white font-semibold rounded-xl hover:bg-opacity-95 hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer">
								{btnTxt}
							</button>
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
					<div className="max-w-5xl mx-auto px-4 md:px-8">
						{/* Top Section: Category Tag + Full Width Title */}
						<div className="w-full">
							{blog?.category && (
								<div className="flex items-center gap-1.5 mb-4 text-white/80 text-[15px] leading-[1.5] font-medium tracking-wide">
									<span className="w-1.5 h-1.5 rounded-full bg-[#71A3EE]" />
									{BlogCategories.find(c => c.value === blog.category)?.name || blog.category}
								</div>
							)}

							<motion.h1
								id="blog-title"
								initial={{ opacity: 0, y: 50, filter: "blur(6px)" }}
								whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								transition={{ duration: 0.8, ease: "easeOut" }}
								viewport={{ once: true, amount: 0.2 }}
								className="w-full text-[24px] md:text-[40px] font-bold uppercase heading-class leading-[1.2]"
								dangerouslySetInnerHTML={{ __html: blog.title }}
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
					</div>
				</div>

				{/* Hero Image */}
				<div className="w-full relative z-[5]">
					<div className="max-w-5xl mx-auto px-4 md:px-8">
						<div className="w-full aspect-video rounded-2xl md:rounded-[32px] overflow-hidden mb-8 md:mb-12 shadow-sm border border-gray-100">
							<img
								src={blog.imageUrl}
								alt={imageAltFallback}
								title={stripTags(blog.title) || imageAltFallback}
								className="w-full h-full object-cover"
							/>
						</div>
					</div>
				</div>

				<div className="relative z-[5] max-w-5xl mx-auto pt-8 md:pt-0 px-4 md:px-8">
					{tableOfContents.length > 0 && (
						/* Desktop only: TOC in left gutter — hidden on mobile & tablet */
						<aside className="hidden xl:block absolute inset-y-0 right-full mr-8 mb-12 w-[min(300px,max(0px,calc((min(100vw,100rem)-64rem)/2-2rem)))] pointer-events-none">
							<div className="sticky top-32 pointer-events-auto">
								<TocNav />
							</div>
						</aside>
					)}

					<div className="min-w-0 flex flex-col gap-[30px]">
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
															src={section.imageUrl}
															alt={section.title}
															className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
														/>
													</div>
												)}
											</div>
											<div className="flex-1 w-full">
										<h2
											id={sectionIds[index] || undefined}
											className="text-[24px] md:text-[28px] font-semibold text-black mb-5 mt-0 leading-[1.25] scroll-mt-28"
										>
											{section.title}
										</h2>
										<div className="text-gray-600 blog-content"
											dangerouslySetInnerHTML={{
												__html: ensureImageAlts(section.description || "", imageAltFallback),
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
											aria-label="Share on Twitter"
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
