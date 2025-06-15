// import React from 'react'
import { useRef, useState, useEffect } from "react";
import Button from "../Button";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
// import { AdvancedImage } from "@cloudinary/react";
import PopupOverlay from "../common/PopupOverlay";
// import { getCldImage } from "../../lib/cloud";
import { useLenis } from "../LenisProvider";


export default function Herosection() {
		const [currentIndex, setCurrentIndex] = useState(1);
		const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
		const nextVdRef = useRef(null);
		const popupVideoRef = useRef(null);
		const headings = [
			"SHAPING ICONIC BRANDS.",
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

		const getVideoSrc = (index) => `videos/reel_${index}.webm`;
		// const hero_img = getCldImage('images/1a_obl8fe', 3000);
		const hero_img = "/images/1a_obl8fe.avif";

		// Add useEffect to handle video transitions
		useEffect(() => {
			const videoTimer = setTimeout(() => {
				setCurrentIndex((prev) => (prev % 3) + 1); // Cycles through 1, 2, 3
			}, 15000); // 5 seconds matching the progress bar animation
	
			return () => clearTimeout(videoTimer);
		}, [currentIndex]);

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
				const element = document.getElementById(`business_exellence_second`);
				if (element && lenis.current) {
					lenis.current.scrollTo(element, { offset: -110, duration: 1.5 });
				}
			},100);
		}
	
		return (
			<div className="min-h-[100vh] relative bg-[#090B10]">
				<div className="w-full h-full overflow-hidden">
					<div className="relative w-full min-h-screen">
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 1.2, ease: "easeOut" }}
						>
							<img 
								src={hero_img} 
								alt="Hero Image" 
								className="absolute inset-0 w-full min-h-screen object-cover z-0"
							/>
							{/* <AdvancedImage
								cldImg={hero_img}
								loading="lazy"
								className="absolute inset-0 w-full min-h-screen object-cover z-0"
							/> */}
						</motion.div>
						
						<div className="max-w-6xl 2xl:max-w-[1440px] m-auto text-white min-h-screen relative z-[15]">
							<div className="min-h-screen flex justify-between items-center flex-col md:flex-row gap-24 md:gap-0 bg-transparent px-0 md:px-6 xl:px-0">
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
										<motion.div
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
											className="uppercase heading-class sf-inter-heading text-start xl:text-center text-3xl md:text-5xl 2xl:text-6xl font-bold relative"
										>
											{headings[currentHeading]}
											<motion.div
												className="absolute -bottom-2 left-0 w-full h-1 bg-white"
												initial={{ scaleX: 0 }}
												animate={{ scaleX: 1 }}
												transition={{ duration: 0.8, delay: 0.2 }}
											/>
										</motion.div>
									</motion.div>
	
									<motion.div 
										variants={itemVariants}
										className="text-sm md:text-xl 2xl:text-2xl text-white/60 font-medium"
									>
										Elevating Brands through Keynotes, Workshops,
										<br /> Coaching, and Advisory.
									</motion.div>
	
									<motion.div
										variants={itemVariants}
									>
										<Button text="Discover now" size="large" onClick={() => buttonClicked()} />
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
										className="relative xl:w-auto md:mt-20 h-full md:w-[20rem] xl:h-[65vh] w-full md:max-h-[36em] rounded-3xl overflow-hidden z-50 xl:right-[-3.8rem] my-12 md:my-0"
									>
										{/* <AdvancedVideo
											className="w-full h-full object-cover video-gradient !aspect-[384/576]"
											width={1080}
											height={1920}
											cldVid={cld
												.video(getVideoSrc(currentIndex))
												.videoEdit(preview().duration(8))
												.quality("auto")
												// .format("auto")
											}
											autoPlay
											muted
											plugins={[lazyload()]}
										/> */}

										<video
											// ref={(el) => {
											// 	nextVdRef.current = el;
											// 	if (el) {
											// 		el.muted = true; // Ensure it starts muted
											// 	}
											// }}
											ref={nextVdRef}
											src={getVideoSrc(currentIndex)}
											loop={false}
											autoPlay
											muted
											preload="metadata"
											playsInline
											onMouseEnter={() => nextVdRef.current && (nextVdRef.current.muted = false)}
											onMouseLeave={() => nextVdRef.current && (nextVdRef.current.muted = true)}
											onEnded={() => setCurrentIndex((prev) => (prev % 3) + 1)}
											className="w-full h-full object-cover video-gradient !aspect-[384/576]"
										/>

										{/* Story Progress Bars */}
										<div className="absolute top-4 w-full z-10">
											<div className="grid grid-cols-3 mx-4 gap-1 overflow-hidden">
												{[...Array(3)].map((_, index) => (
													<div key={index} className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
														{index + 1 <= currentIndex - 1 && (
															<div className="w-full h-full bg-white" />
														)}
														{index + 1 === currentIndex && (
															<div className="w-full h-full bg-white animate-progress-bar" />
														)}
													</div>
												))}
											</div>
										</div>

										{/* Play Button */}
										<button
											onClick={() => handlePlayClick(currentIndex)}
											className="absolute bottom-8 w-full z-10 hover:opacity-80 transition-opacity"
										>
											<div className="mx-6">
												<div className="flex items-center gap-5">
													<div className="rounded-full p-3 2xl:p-4 bg-white">
														<IconPlayerPlayFilled className="text-black hidden 2xl:block" size={18} />
														<IconPlayerPlayFilled className="text-black 2xl:hidden" size={16} />
													</div>
													<div className="flex flex-col items-start gap-1">
														<div className="uppercase font-medium text-sm 2xl:text-lg">Watch dr. jerome</div>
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
				{/* <div className="absolute top-[20%] w-full h-[65vh] bg-slate-400"></div> */}
				{/* <motion.div
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ 
						opacity: [0, 0.8, 0.6],
						scale: [0.8, 1.1, 1],
						transition: {
							duration: 2,
							times: [0, 0.5, 1],
							ease: "easeOut"
						}
					}}
					className="absolute top-[325px] left-[57px] w-[954px] h-[435px] z-[-1] bg-[#0A0B11] shadow-[0_0_25px_25px_rgba(0,0,0,0.2)] rotate-12 rounded-full shadow-[#0A0B11] blur-lg"
				></motion.div> */}
				{/* <motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 0.3, x: 0 }}
					transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
					className="absolute top-[-50px] left-[-9%] w-[647px] h-[42px] z-[-1] bg-gradient-to-r from-[#A6B1EB4D] via-[#A6B1EB4D] to-[#A6B2EB26] rotate-[215deg] rounded-2xl shadow-[0_0_8px_8px_rgba(0,0,0,0.2)] shadow-[#A6B1EB4D] blur-lg"
				></motion.div> */}
				{/* <div className="absolute top-[100px] left-[-9%] w-[729.17px] h-[46.78px] z-[-1] bg-gradient-to-r from-[#A6B1EB4D] via-[#A6B1EB4D] to-[#A6B2EB26] rotate-[215deg] rounded-full shadow-[0_0_8px_8px_rgba(0,0,0,0.2)] shadow-[#A6B1EB4D] blur-lg opacity-30"></div> */}
				{/* <div className="absolute top-[190px] left-[-20%] w-[1038.67px] h-[76.23px] z-[-1] bg-gradient-to-r from-[#A6B1EB4D] via-[#A6B1EB4D] to-[#A6B2EB26] rotate-[215deg] rounded-full shadow-[0_0_8px_8px_rgba(0,0,0,0.2)] shadow-[#A6B1EB4D] blur-lg opacity-40"></div> */}
				{/* <div className="absolute top-[250px] left-[-35%] w-[1170.56px] h-[85.91px] z-[-1] bg-gradient-to-r from-[#A6B1EB4D] via-[#A6B1EB4D] to-[#A6B2EB26] rotate-[215deg] rounded-full shadow-[0_0_8px_8px_rgba(0,0,0,0.2)] shadow-[#A6B1EB4D] blur-lg opacity-40"></div> */}
				<motion.img
					initial={{ opacity: 0, y: 0 }}
					animate={{ opacity: 1, y: 1 }}
					transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
					src="/svg/home_hero_btm.svg"
					alt=""
					className="absolute bottom-[-1rem] left-0 w-full z-10"
				/>
	
				{/* Video Popup */}
				<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
					<div className="w-full h-[100vh] flex items-center justify-center">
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
	
				{/* {isVideoPopupOpen && (
					<div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center">
						<button 
							onClick={closeVideoPopup}
							className="absolute top-4 right-4 text-white p-2 text-xl"
						>
							<IconX  />
						</button>
						<div>
							<div className="w-full max-w-4xl aspect-video">
								<video
									ref={popupVideoRef}
									src={getVideoSrc(currentIndex)}
									controls
									autoPlay
									className="w-full h-full object-contain"
								/>
							</div>
						</div>
					</div>
				)} */}
			</div>
		);
}