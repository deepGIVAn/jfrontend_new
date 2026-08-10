// import React from 'react'
import { useRef, useState, useEffect, lazy, Suspense } from "react";
import Button from "../Button";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
// import { AdvancedImage } from "@cloudinary/react";
import PopupOverlay from "../common/PopupOverlay";
// import { getCldImage } from "../../lib/cloud";
import { useLenis } from "../LenisProvider";
// import { AdvancedVideo, lazyload } from "@cloudinary/react";
// import { cld } from "../../lib/cloud";
// import { preview } from "@cloudinary/url-gen/actions/videoEdit";

const ContactPopup = lazy(() => import("../ContactPopup"));

export default function Herosection() {
		const [currentIndex, setCurrentIndex] = useState(1);
		const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
		const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
		const [canUnmute, setCanUnmute] = useState(false);
		const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
		const nextVdRef = useRef(null);
		const videoContainerRef = useRef(null);
		const popupVideoRef = useRef(null);
		const headings = [
			"Dr. Jerome Joseph - Global AI Keynote Speaker, Brand Thought Leader and Strategic Advisor",
			"CREATING LASTING IMPACT.",
			"TRANSFORMING BUSINESSES."
		];

		const [currentHeading, setCurrentHeading] = useState(0);
		const [currentVideoPopup, setCurrentVideoPopup] = useState(null);

		useEffect(() => {
			const interval = setInterval(() => {
				setCurrentHeading((prev) => (prev + 1) % headings.length);
			}, 15000); // Adjusted timing for the cube flip

			return () => clearInterval(interval);
		}, [headings.length]);

		// Add user interaction detection
		useEffect(() => {
			const handleUserInteraction = () => {
				setCanUnmute(true);
				// Remove listeners after first interaction
				document.removeEventListener('click', handleUserInteraction);
				document.removeEventListener('keydown', handleUserInteraction);
				document.removeEventListener('touchstart', handleUserInteraction);
			};

			document.addEventListener('click', handleUserInteraction, { once: true });
			document.addEventListener('keydown', handleUserInteraction, { once: true });
			document.addEventListener('touchstart', handleUserInteraction, { once: true });

			return () => {
				document.removeEventListener('click', handleUserInteraction);
				document.removeEventListener('keydown', handleUserInteraction);
				document.removeEventListener('touchstart', handleUserInteraction);
			};
		}, []);

		// Add video error handling and restart mechanism
		useEffect(() => {
			const handleVideoError = () => {
				if (nextVdRef.current) {
					// If video fails, try to restart it
					setTimeout(() => {
						if (nextVdRef.current) {
							nextVdRef.current.load();
							nextVdRef.current.play().catch(console.warn);
						}
					}, 1000);
				}
			};

			const video = nextVdRef.current;
			if (video) {
				video.addEventListener('error', handleVideoError);
				video.addEventListener('stalled', handleVideoError);
				
				return () => {
					video.removeEventListener('error', handleVideoError);
					video.removeEventListener('stalled', handleVideoError);
				};
			}
		}, [currentIndex]);

		const getVideoSrc = (index) => `/videos/reel_new_${index}.webm`;
		// const hero_img = getCldImage('images/1a_obl8fe', 3000);
		// const hero_img = "/images/1a_obl8fe.avif";

		// Defer hero reel until idle + visible — keeps LCP free of multi-MB video
		useEffect(() => {
			const el = videoContainerRef.current;
			if (!el) return;

			let idleId;
			let timeoutId;
			let cancelled = false;

			const enableVideo = () => {
				if (!cancelled) setShouldLoadVideo(true);
			};

			const observer = new IntersectionObserver(
				([entry]) => {
					if (!entry.isIntersecting) return;
					observer.disconnect();
					if ("requestIdleCallback" in window) {
						idleId = window.requestIdleCallback(enableVideo, { timeout: 2000 });
					} else {
						timeoutId = setTimeout(enableVideo, 1500);
					}
				},
				{ rootMargin: "100px" }
			);
			observer.observe(el);

			return () => {
				cancelled = true;
				observer.disconnect();
				if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
				if (timeoutId) clearTimeout(timeoutId);
			};
		}, []);

		// Add useEffect to handle video transitions
		useEffect(() => {
			if (!shouldLoadVideo) return;
			// console.log(`Current Index: ${currentIndex}`);
			let videoTimer;
			if (currentIndex == 1) {
				videoTimer = setTimeout(() => {
					setCurrentIndex((prev) => (prev % 3) + 1); // Cycles through 1, 2, 3
				}, 24000); // 24 seconds matching the progress bar animation
			} else if (currentIndex == 2) {
				videoTimer = setTimeout(() => {
					setCurrentIndex((prev) => (prev % 3) + 1); // Cycles through 1, 2, 3
				}, 31000); // 31 seconds matching the progress bar animation
			} else if (currentIndex == 3) {
				videoTimer = setTimeout(() => {
					setCurrentIndex((prev) => (prev % 3) + 1); // Cycles through 1, 2, 3
				}, 34000); // 34 seconds matching the progress bar animation
			}
	
			return () => clearTimeout(videoTimer);
		}, [currentIndex, shouldLoadVideo]);

		// Safe unmute function
		const safeUnmute = async (videoElement, index) => {
			if (!videoElement || !canUnmute) { 
				setCurrentIndex(index);
				safeUnmute(videoElement, index)
				return false;
			}
			
			try {
				videoElement.muted = false;
				// Test if unmuting worked by checking if volume is audible
				if (!videoElement.muted) {
					return true;
				}
			} catch (error) {
				console.warn('Could not unmute video:', error);
			}
			setCurrentIndex(index);
			safeUnmute(videoElement, index);
			return false;
		};

		// Safe mute function
		const safeMute = (videoElement) => {
			if (!videoElement) return;
			videoElement.muted = true;
		};

		const handlePlayClick = (index=0) => {
			setTimeout(()=>{},1000);
			let url = getVideoSrc(index);
			setCurrentVideoPopup(url);
			setIsVideoPopupOpen(true);
			// Pause the preview video when popup opens
			if (nextVdRef.current) {
				nextVdRef.current.pause();
			}
		};
	
		const closeVideoPopup = () => {
			setIsVideoPopupOpen(false);
			setCurrentVideoPopup(null);
			// Resume the preview video when popup closes
			if (nextVdRef.current) {
				nextVdRef.current.play();
			}
			// Reset the popup video
			if (popupVideoRef.current) {
				popupVideoRef.current.pause();
				popupVideoRef.current.currentTime = 0;
			}
		};
	
		// Add new stagger animation variants
		const containerVariants = {
			hidden: { opacity: 0 },
			visible: {
				opacity: 1,
				transition: {
					staggerChildren: 0.2,
					delayChildren: 0.3,
				}
			}
		};
	
		const itemVariants = {
			hidden: { 
				opacity: 0, 
				y: 100,
				rotate: -5,
				scale: 0.8 
			},
			visible: { 
				opacity: 1, 
				y: 0,
				rotate: 0,
				scale: 1,
				transition: {
					type: "spring",
					bounce: 0.4,
					duration: 1.2
				}
			}
		};
		
		const lenis = useLenis();

		const buttonClicked = () => {
			setTimeout(()=>{
				const element = document.getElementById(`expertise`);
				if (element && lenis.current) {
					lenis.current.scrollTo(element, { offset: -110, duration: 1.5 });
				}
			},100);
		}
	
		return (
			<div className="min-h-[100vh] relative bg-[#090B10]">
				<div className="w-full h-full overflow-hidden">
					<div className="relative w-full min-h-screen">
						{/* LCP: static paint, no fade-in — AVIF (~79KB) instead of JPG (~817KB) */}
						<div className="absolute inset-0 w-full h-full z-0">
							<picture>
								<source media="(max-width: 767px)" srcSet="/images/1a_obl8fe_mobile.avif" type="image/avif" />
								<source media="(min-width: 768px)" srcSet="/images/1a_obl8fe.avif" type="image/avif" />
								<img
									src="/images/1a_obl8fe.avif"
									alt="Dr. Jerome Joseph - AI Keynote Speaker Singapore"
									title="Dr. Jerome Joseph - AI Keynote Speaker Singapore"
									width={1920}
									height={1080}
									fetchPriority="high"
									decoding="async"
									className="w-full h-full object-cover object-center"
								/>
							</picture>
						</div>
						
						<div className="w-full max-w-6xl 2xl:max-w-[1440px] m-auto text-white min-h-screen relative z-[15]">
							<div className="w-full min-h-screen flex justify-between items-center flex-col md:flex-row gap-24 md:gap-0 bg-transparent px-0 md:px-6 xl:px-0">
								<motion.div 
									variants={containerVariants}
									initial="hidden"
									animate="visible"
									className="min-h-[76vh] flex flex-col gap-4 md:gap-8 mt-28 justify-end md:justify-center px-4 xl:px-0"
								>
									<motion.div 
										variants={itemVariants}
										className="h-auto overflow-hidden perspective-[2000px] bg-transparent relative"
									>
										<motion.h1
											key={currentHeading}
											initial={{ 
												rotateX: -90,
												scale: 0.9,
												filter: "blur(10px)"
											}}
											animate={{ 
												rotateX: 0,
												scale: 1,
												filter: "blur(0px)",
												transition: {
													duration: 0.8,
													ease: [0.4, 0, 0.2, 1]
												}
											}}
											exit={{ 
												rotateX: 90,
												scale: 0.9,
												filter: "blur(10px)"
											}}
											className="uppercase heading-class sf-inter-heading text-start xl:text-left text-2xl md:text-3xl 2xl:text-4xl font-bold relative"
										>
											{headings[currentHeading]}
											<motion.div
												className="absolute -bottom-2 left-0 w-full h-1 bg-white"
												initial={{ scaleX: 0 }}
												animate={{ scaleX: 1 }}
												transition={{ duration: 0.8, delay: 0.2 }}
											/>
										</motion.h1>
									</motion.div>
	
									<motion.div 
										variants={itemVariants}
										className="text-sm md:text-xl 2xl:text-2xl text-white/80 font-medium"
									>
										Elevating Brands through Keynotes, Workshops,
										<br /> Coaching, and Advisory.
									</motion.div>
	
									<motion.div
										variants={itemVariants}
										className="flex flex-wrap items-center gap-4"
									>
										<Button text="Discover now" size="large" onClick={() => buttonClicked()} />
										<Button text="Schedule a consultation" size="large" onClick={() => setIsContactPopupOpen(true)} />
									</motion.div>
								</motion.div>
								<motion.div
									initial={{ opacity: 0, x: 100, rotate: 5 }}
									animate={{ 
										opacity: 1, 
										x: 0, 
										rotate: 0,
										transition: {
											duration: 1.6,
											ease: "easeOut",
											type: "spring",
											bounce: 0.6
										}
									}}
									className="relative px-6 md:px-0 bg-[#090B10] md:bg-transparent"
								>
									<motion.div
										whileHover={{ scale: 1.02 }}
										transition={{ duration: 0.5 }}
										className="relative xl:w-[43.33vh] md:mt-20 h-full md:w-[20rem] xl:h-[65vh] w-full md:max-h-[36em] rounded-3xl overflow-hidden z-50 xl:right-[-3.8rem] my-12 md:my-0"
										ref={videoContainerRef}
									>
										{shouldLoadVideo ? (
										<video
											ref={nextVdRef}
											src={getVideoSrc(currentIndex)}
											loop={false}
											autoPlay
											muted
											preload="metadata"
											playsInline
											poster="/images/1a_obl8fe.avif"
											onMouseEnter={async () => {
												if (nextVdRef.current && canUnmute) {
													const unmuted = await safeUnmute(nextVdRef.current, currentIndex);
													if (!unmuted) {
														console.log('Failed to unmute video:');
														// If unmuting fails, ensure video continues playing
														try {
															await nextVdRef.current.play();
														} catch (error) {
															console.warn('Video play failed:', error);
														}
													}
												}
											}}
											onMouseLeave={() => {
												if (nextVdRef.current) {
													safeMute(nextVdRef.current);
												}
											}}
											onEnded={() => setCurrentIndex((prev) => (prev % 3) + 1)}
											className="w-full h-full object-cover video-gradient !aspect-[384/576]"
										/>
										) : (
											<img
												src="/images/dp.avif"
												alt="Dr. Jerome Joseph speaking reel preview"
												width={384}
												height={576}
												className="w-full h-full object-cover video-gradient !aspect-[384/576]"
												decoding="async"
											/>
										)}

										{/* Story Progress Bars */}
										<div className="absolute top-4 w-full z-10">
											<div className="grid grid-cols-3 mx-4 gap-1 overflow-hidden">
												{[...Array(3)].map((_, index) => (
													<button
														key={index}
														className="w-full h-1 bg-white/30 rounded-full overflow-hidden"
														type="button"
														aria-label={`Play reel ${index + 1}`}
														onClick={() => {
															setShouldLoadVideo(true);
															setCurrentIndex(index + 1);
														}}
													>
														{index + 1 <= currentIndex - 1 && (
															<div className="w-full h-full bg-white" />
														)}
														{index + 1 === currentIndex && shouldLoadVideo && (
															<div className={`w-full h-full bg-white animate-progress-bar${index + 1}`} />
														)}
													</button>
												))}
											</div>
										</div>

										{/* Play Button */}
										<button
											onClick={() => {
												setShouldLoadVideo(true);
												handlePlayClick(currentIndex);
											}}
											aria-label="Watch Dr. Jerome in action"
											className="absolute bottom-8 w-full z-10 hover:opacity-80 transition-opacity"
										>
											<div className="mx-6">
												<div className="flex items-center gap-5">
													<div className="rounded-full p-3 2xl:p-4 bg-white">
														<IconPlayerPlayFilled className="text-black hidden 2xl:block" size={18} />
														<IconPlayerPlayFilled className="text-black 2xl:hidden" size={16} />
													</div>
													<div className="flex flex-col items-start gap-1">
														<div className="uppercase font-medium text-sm 2xl:text-lg">Watch Dr. Jerome </div>
														<div className="uppercase text-2xl 2xl:text-3xl heading-class font-black">in action</div>
													</div>
												</div>
											</div>
										</button>
	
										<div className="absolute inset-0 bg-gradient-to-t from-dark-200 via-transparent to-dark-200 pointer-events-none"></div>
									</motion.div>
								</motion.div>
							</div>
						</div>
					</div>
					{/* Any other content goes here */}
				</div>
				<motion.img
					initial={{ opacity: 0, y: 0 }}
					animate={{ opacity: 1, y: 1 }}
					transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
					src="/svg/home_hero_btm.svg"
					alt="Dr. Jerome Joseph Brand Shaping"
					title="Dr. Jerome Joseph Brand Shaping"
					className="absolute bottom-[-1rem] left-0 w-full z-10"
				/>
	
				{/* Video Popup */}
				<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
					<div className="w-full flex items-center justify-center">
						<div className="max-w-4xl aspect-video">
							<video
								ref={popupVideoRef}
								src={currentVideoPopup}
								controls
								autoPlay
								className="h-full w-full object-contain"
								preload="metadata"
								crossOrigin="anonymous"
							/>
						</div>
					</div>
				</PopupOverlay>
				{/* Contact Popup */}
				{isContactPopupOpen && (
					<Suspense fallback={null}>
						<ContactPopup isOpen={isContactPopupOpen} onClose={() => setIsContactPopupOpen(false)} />
					</Suspense>
				)}
			</div>
		);
}