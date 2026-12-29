import { useRef, useState, useEffect, lazy, Suspense } from "react";
import Button from "../Button";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
import PopupOverlay from "../common/PopupOverlay";
import WatchReelButton from "../common/WatchReelButton";
import useDeviceType from "../../lib/device";
import useAfterPageLoad from "../../hooks/useAfterPageLoad";
// import { Link } from "react-router";
// import { Routespath } from "../../lib/routes";

const ContactPopup = lazy(() => import("../ContactPopup"));

const PHONE_PHOTO = [480, 828, 1200].map((w) => `/images/branding-trends/hero-phone-${w}.avif ${w}w`).join(", ");

export default function HeroSection() {
		const heroTitle = "Corporate Training in Singapore for Leaders and Teams";
		const heroSubtitle = "Dr. Jerome Joseph designs and leads corporate training in Singapore for organisations that want their people to sell, lead and serve in a way that reflects what the brand stands for. Choose practical training in sales, leadership, AI, personal branding, brand strategy, culture and customer experience. Programmes can run as a focused workshop for one team or a series of sessions over time.";
		const heroImageAlt = "Dr. Jerome Joseph conducting corporate training in Singapore";

		const [currentIndex, setCurrentIndex] = useState(1);
		const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
		const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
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
		// const hero_img = getCldImage('images/1a_obl8fe', 3000);
		const hero_img = "/images/1a_obl8fe.avif";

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
			<div className="md:min-h-[100vh] relative bg-[#090B10] [--photo:min(110vw,48svh)]">
				<div className="w-full h-full overflow-hidden">
					<div className="relative w-full md:min-h-screen">
						<motion.div
							initial={false}
							animate={{ opacity: 1 }}
							transition={{ duration: 1.2, ease: "easeOut" }}
							className="absolute inset-x-0 top-0 w-full h-[var(--photo)] md:h-full z-0 overflow-hidden"
						>
							<picture className="block w-full h-full">
								<source media="(max-width: 767px)" type="image/avif" srcSet={PHONE_PHOTO} sizes="100vw" />
								<source srcSet="/images/1a_obl8fe.avif" type="image/avif" />
								<img
									src="/images/1a_obl8fe.jpg"
									alt={heroImageAlt}
									title={heroImageAlt}
									className="relative w-full h-full object-cover object-top md:object-center"
									fetchPriority="high"
									decoding="async"
								/>
							</picture>
							<div
								aria-hidden="true"
								className="md:hidden absolute inset-0 bg-[linear-gradient(to_top,#090B10_0%,rgba(9,11,16,0.8)_18%,rgba(9,11,16,0)_45%)]"
							/>
						</motion.div>

						
						{/* Bottom fade sits above bg image but below copy + video */}
						<img
							src="/svg/home_hero_btm.svg"
							alt=""
							width={1920}
							height={120}
							className="absolute bottom-[-1rem] left-0 w-full z-[5] pointer-events-none"
							decoding="async"
						/>

						<div className="w-full max-w-6xl 2xl:max-w-[1440px] m-auto text-white md:min-h-screen relative z-[15]">
							<div className="w-full md:min-h-screen flex justify-between items-stretch md:items-center flex-col md:flex-row gap-0 md:gap-0 bg-transparent px-0 md:px-6 xl:px-0">
								<motion.div 
									variants={containerVariants}
									initial={false}
									animate="visible"
									className="relative md:min-h-[76vh] w-full md:max-w-[52%] xl:max-w-[50%] flex flex-col gap-4 md:gap-8 mt-[calc(var(--photo)_-_3rem)] md:mt-28 md:justify-center px-4 xl:px-0 pb-12 md:pb-0 md:overflow-hidden"
								>
									{/* Desktop only: soft blur wash behind text */}
									<div
										aria-hidden="true"
										className="pointer-events-none absolute z-0 left-[-8%] top-[8%] w-[115%] h-[84%] hidden md:block"
										style={{
											background:
												"radial-gradient(ellipse 70% 65% at 28% 48%, rgba(9,11,16,0.88) 0%, rgba(9,11,16,0.55) 38%, rgba(9,11,16,0.2) 62%, rgba(9,11,16,0) 78%)",
											filter: "blur(48px)",
											transform: "scale(1.15)",
										}}
									/>
									<div className="relative z-10 flex flex-col gap-4 md:gap-8">
									<motion.div 
										variants={itemVariants}
										className="h-auto w-full max-w-3xl overflow-hidden perspective-[2000px] bg-transparent relative"
									>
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
											className="uppercase heading-class sf-inter-heading text-start text-2xl md:text-3xl xl:text-4xl font-bold relative max-w-2xl leading-tight md:leading-snug break-words"
										>
											{heroTitle}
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
										className="text-sm md:text-lg 2xl:text-xl text-white/75 md:text-white/60 font-medium max-w-2xl"
									>
										{heroSubtitle}
									</motion.div>
	
									<motion.div
										variants={itemVariants}
										className="flex flex-wrap gap-3 md:gap-4"
									>
										<Button text="Schedule a Call" size="large" onClick={() => setIsContactPopupOpen(true)} />
										<a href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(heroTitle)}`} target='_blank' rel="noreferrer" className=""><Button text="WhatsApp Inquiry" size="large" /></a>
										<a href={`https://mail.google.com/mail/?view=cm&fs=1&to=jerome@jeromejoseph.com&su=${encodeURIComponent(heroTitle)}`} target='_blank' rel="noreferrer" className="text-[#8DC8FF]"><Button text="Email Us" size="large" /></a>
									</motion.div>
									<WatchReelButton onClick={() => handlePlayClick(1)} />
									</div>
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
									className="hidden md:block relative z-20 md:w-auto"
								>
									<motion.div
										whileHover={{ scale: 1.02 }}
										transition={{ duration: 0.5 }}
										className="relative xl:w-[43.33vh] md:mt-20 w-full md:min-w-[20rem] xl:h-[65vh] md:max-h-[36em] rounded-3xl overflow-hidden z-50 xl:right-[-3.8rem] mt-3 mb-6 md:my-0 aspect-[384/576] md:aspect-auto"
									>
										<video
											ref={nextVdRef}
											src={videoReady ? getVideoSrc(currentIndex) : undefined}
											poster="/images/reel-poster-720.avif"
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
											className="w-full h-full object-cover !aspect-[384/576] md:!aspect-auto"
										/>

										{/* Story Progress Bars */}
										<div className="absolute top-4 w-full z-10">
											<div className="grid grid-cols-3 mx-4 gap-1 overflow-hidden">
												{[...Array(3)].map((_, index) => (
													<button key={index} className="w-full h-1 bg-white/30 rounded-full overflow-hidden" type="button" onClick={() => setCurrentIndex(index + 1)}>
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
											className="absolute bottom-5 md:bottom-8 w-full z-20 hover:opacity-80 transition-opacity"
										>
											<div className="mx-5 md:mx-6">
												<div className="flex items-center gap-4 md:gap-5">
													<div className="rounded-full p-3 2xl:p-4 bg-white">
														<IconPlayerPlayFilled className="text-black hidden 2xl:block" size={18} />
														<IconPlayerPlayFilled className="text-black 2xl:hidden" size={16} />
													</div>
													<div className="flex flex-col items-start gap-0.5 md:gap-1">
														<div className="uppercase font-medium text-sm 2xl:text-lg text-white">Watch Dr. Jerome </div>
														<div className="uppercase text-xl md:text-2xl 2xl:text-3xl heading-class font-black">in action</div>
													</div>
												</div>
											</div>
										</button>
	
										{/* Video merge gradients — stronger bottom for text on mobile */}
										<div
											aria-hidden="true"
											className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#090B10] via-[#090B10]/25 to-transparent md:from-dark-200 md:via-transparent md:to-dark-200"
										/>
										<div
											aria-hidden="true"
											className="absolute inset-x-0 bottom-0 h-[45%] pointer-events-none md:hidden"
											style={{
												background:
													"linear-gradient(to top, rgba(9,11,16,0.95) 0%, rgba(9,11,16,0.55) 55%, rgba(9,11,16,0) 100%)",
											}}
										/>
									</motion.div>
								</motion.div>
							</div>
						</div>
					</div>
					{/* Any other content goes here */}
				</div>
	
				{/* Video Popup */}
				<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
					<div className="w-full flex items-center justify-center">
						<div className="max-w-4xl aspect-video max-md:w-[min(80vw,60svh)] max-md:aspect-[3/4]">
							<video
								ref={popupVideoRef}
								src={currentVideoPopup}
								controls
								autoPlay
								className="h-full w-full object-contain"
								preload="metadata"
								playsInline
								crossOrigin="anonymous"
							>
								<track kind="captions" srcLang="en" label="English" default />
							</video>
						</div>
					</div>
				</PopupOverlay>

			{isContactPopupOpen && (
				<Suspense fallback={null}>
					<ContactPopup isOpen={isContactPopupOpen} onClose={() => setIsContactPopupOpen(false)} />
				</Suspense>
			)}
			</div>
		);
}