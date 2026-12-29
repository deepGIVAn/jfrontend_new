import { useRef, useState, useEffect } from "react";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
import PopupOverlay from "../common/PopupOverlay";
import WatchReelButton from "../common/WatchReelButton";
import useDeviceType from "../../lib/device";
import useAfterPageLoad from "../../hooks/useAfterPageLoad";

export const PHONE_PHOTO = [480, 828, 1200].map((w) => `/images/branding-trends/hero-phone-${w}.avif ${w}w`).join(", ");

/** This page's own copy of the landing template's hero. Changes here do not affect other pages. */
export default function HeroSection({ page, actions }) {
		const [currentIndex, setCurrentIndex] = useState(1);
		const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
		const [canUnmute, setCanUnmute] = useState(false);
		const nextVdRef = useRef(null);
		const popupVideoRef = useRef(null);
		// Showreel is held back until the page has loaded so it does not delay the hero text and image
		const { isMobile } = useDeviceType();
		const pageLoaded = useAfterPageLoad();
		// Phones show a play button instead of the preview card, so the preview is not loaded there
		const videoReady = pageLoaded && !isMobile;

		const [currentVideoPopup, setCurrentVideoPopup] = useState(null);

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

		const getVideoSrc = (index) => `/media/reel_new_${index}.webm`;

		// Add useEffect to handle video transitions
		useEffect(() => {
			// console.log(`Current Index: ${currentIndex}`);
			if (!videoReady) return;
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
		}, [currentIndex, videoReady]);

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
	
		// Started from the tap itself, which iPhones need to play with sound
		useEffect(() => {
			if (isVideoPopupOpen) popupVideoRef.current?.play()?.catch(() => {});
		}, [isVideoPopupOpen]);

		const closeVideoPopup = () => {
			setIsVideoPopupOpen(false);
			setCurrentVideoPopup(null);
			// Resume the preview video when popup closes
			if (nextVdRef.current && !isMobile) {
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
		
		return (
			// Phones: photo on top (--photo is its height), text below it.
			// Tablets: text left, reel right, speaker in between. All sized in vw, so nothing overlaps or leaves gaps.
			<div className="lg:min-h-[100vh] relative bg-[#090B10] [--photo:min(125vw,60svh)]">
				<div className="w-full h-full overflow-hidden">
					<div className="relative w-full lg:min-h-screen">
						<motion.div
							initial={false}
							animate={{ opacity: 1 }}
							transition={{ duration: 1.2, ease: "easeOut" }}
							className="absolute inset-x-0 top-0 w-full h-[var(--photo)] md:h-full z-0"
						>
							<picture>
								<source media="(max-width: 767px)" type="image/avif" srcSet={PHONE_PHOTO} sizes="100vw" />
								<source srcSet="/images/1a_obl8fe.avif" type="image/avif" />
								<img
									src="/images/1a_obl8fe.jpg"
									alt={page?.heroImageAlt || "Dr. Jerome Joseph - Global Keynote Speaker & Corporate Trainer"}
									title={page?.heroImageAlt || "Dr. Jerome Joseph - Global Keynote Speaker & Corporate Trainer"}
									className="w-full h-full object-cover max-md:object-top md:max-lg:object-[35%_50%]"
									fetchPriority="high"
									decoding="async"
								/>
							</picture>
							<div
								aria-hidden="true"
								className="md:hidden absolute inset-0 bg-[linear-gradient(to_top,#090B10_0%,rgba(9,11,16,0.8)_18%,rgba(9,11,16,0)_45%)]"
							/>
						</motion.div>
						
						<div className="w-full max-w-6xl 2xl:max-w-[1440px] m-auto text-white lg:min-h-screen relative z-[15]">
							<div className="w-full lg:min-h-screen md:max-lg:min-h-[76vw] flex justify-between items-center flex-col md:flex-row gap-12 md:gap-0 bg-transparent px-0 md:max-lg:px-[4vw] md:max-lg:pt-[110px] md:max-lg:pb-10 lg:px-6 xl:px-0">
								<motion.div 
									variants={containerVariants}
									initial={false}
									animate="visible"
									className="w-full md:w-[47vw] lg:w-auto lg:max-xl:min-w-[68%] lg:min-h-[76vh] flex flex-col gap-4 md:gap-5 lg:gap-8 mt-[calc(var(--photo)_-_4.5rem)] md:mt-0 lg:mt-28 lg:justify-center px-4 md:px-0 max-md:text-center"
								>
									<motion.div 
										variants={itemVariants}
										className="h-auto overflow-hidden perspective-[2000px] bg-transparent relative"
									>
										{page?.heroEyebrow && (
											<p className="mb-4 lg:mb-6 font-semibold text-white/80 text-[13px] lg:max-xl:text-xs xl:text-sm 2xl:text-base max-lg:leading-normal lg:whitespace-nowrap">
												{page.heroEyebrow}
											</p>
										)}
										<motion.h1
											key={0}
											initial={false}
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
											className="uppercase heading-class sf-inter-heading text-center md:text-start text-2xl md:text-[2.85vw] md:leading-tight lg:text-[28px] lg:leading-9 xl:text-[30px] 2xl:text-4xl xl:whitespace-nowrap font-bold relative"
										>
											{page?.heroTitle || ''}
											<motion.div
												className="absolute -bottom-2 left-0 w-full h-1 bg-white"
												initial={false}
												animate={{ scaleX: 1 }}
												transition={{ duration: 0.8, delay: 0.2 }}
											/>
										</motion.h1>
									</motion.div>
	
									<motion.div 
										variants={itemVariants}
										className="text-sm md:text-[15px] lg:text-lg 2xl:text-xl text-white/60 max-lg:text-white/75 font-medium md:max-w-[41vw] lg:max-w-[62%]"
									>
										{page?.heroSubtitle || ''}
									</motion.div>
	
									<motion.div
										variants={itemVariants}
										className="flex gap-4 max-md:justify-center"
									>
										{actions}
									</motion.div>
									<WatchReelButton onClick={() => handlePlayClick(1)} className="self-center mb-12" />
								</motion.div>
								<motion.div
									initial={false}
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
									className="hidden md:block relative md:w-auto"
								>
									<motion.div
										whileHover={{ scale: 1.02 }}
										transition={{ duration: 0.5 }}
										className="relative xl:w-[43.33vh] lg:mt-20 h-full md:max-lg:h-auto lg:min-w-[20rem] xl:h-[65vh] w-full md:w-[27vw] lg:w-full lg:max-h-[36em] rounded-3xl overflow-hidden z-50 min-[1400px]:right-[-3.8rem] mx-auto max-md:max-w-sm my-12 md:my-0 aspect-[384/576] lg:aspect-auto"
									>
										<video
											ref={nextVdRef}
											src={videoReady ? getVideoSrc(currentIndex) : undefined}
											poster="/images/reel-poster-720.avif"
											width={384}
											height={576}
											loop={false}
											autoPlay
											muted
											preload="none"
											playsInline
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

										{/* Story Progress Bars */}
										<div className="absolute top-4 w-full z-10">
											<div className="grid grid-cols-3 mx-4 gap-1 overflow-hidden">
												{[...Array(3)].map((_, index) => (
													<button key={index} aria-label={`Play reel ${index + 1}`} className="w-full h-1 bg-white/30 rounded-full overflow-hidden" type="button" onClick={() => setCurrentIndex(index + 1)}>
														{index + 1 <= currentIndex - 1 && (
															<div className="w-full h-full bg-white" />
														)}
														{index + 1 === currentIndex && (
															<div className={`w-full h-full bg-white animate-progress-bar${index + 1}`} />
														)}
													</button>
												))}
											</div>
										</div>

										{/* Play Button */}
										<button
											onClick={() => handlePlayClick(currentIndex)}
											className="absolute bottom-8 md:max-lg:bottom-4 w-full z-10 hover:opacity-80 transition-opacity"
										>
											<div className="mx-6 md:max-lg:mx-4">
												<div className="flex items-center gap-5 md:max-lg:gap-3">
													<div className="rounded-full p-3 md:max-lg:p-2.5 2xl:p-4 bg-white">
														<IconPlayerPlayFilled className="text-black hidden 2xl:block" size={18} />
														<IconPlayerPlayFilled className="text-black 2xl:hidden" size={16} />
													</div>
													<div className="flex flex-col items-start gap-1">
														<div className="uppercase font-medium text-sm md:max-lg:text-xs text-left 2xl:text-lg">Watch Dr. Jerome </div>
														<div className="uppercase text-2xl md:max-lg:text-lg 2xl:text-3xl heading-class font-black">in action</div>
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
					initial={false}
					animate={{ opacity: 1, y: 1 }}
					transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
					src="/svg/home_hero_btm.svg"
					alt=""
					className="absolute bottom-[-1rem] left-0 w-full z-10"
				/>
	
				{/* Video Popup */}
				<PopupOverlay
					isOpen={isVideoPopupOpen}
					onClose={closeVideoPopup}
					contentClassName="bg-[#0A0B11] h-auto rounded-2xl relative overflow-hidden"
				>
					{/* The reels are upright videos */}
					<div className="w-[min(88vw,60svh,600px)] aspect-[3/4]">
						{/* eslint-disable-next-line jsx-a11y/media-has-caption */}
						<video
							ref={popupVideoRef}
							src={currentVideoPopup}
							controls
							autoPlay
							playsInline
							className="h-full w-full object-contain"
							preload="metadata"
						/>
					</div>
				</PopupOverlay>
			</div>
		);
}