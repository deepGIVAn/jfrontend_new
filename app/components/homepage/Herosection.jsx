import { useRef, useState, useEffect, lazy, Suspense } from "react";
import Button from "../Button";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import PopupOverlay from "../common/PopupOverlay";
import { useLenis } from "../LenisProvider";
import useDeviceType from "../../lib/device";

const ContactPopup = lazy(() => import("../ContactPopup"));

const REEL_POSTER = "/images/reel-poster-720.avif";
const headings = [
	"Dr. Jerome Joseph - Global AI Keynote Speaker, Brand Thought Leader and Strategic Advisor",
	"CREATING LASTING IMPACT.",
	"TRANSFORMING BUSINESSES.",
];

export default function Herosection() {
	const [currentIndex, setCurrentIndex] = useState(1);
	const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
	const [canUnmute, setCanUnmute] = useState(false);
	const [playVideo, setPlayVideo] = useState(false);
	const [desktopReady, setDesktopReady] = useState(false);
	const nextVdRef = useRef(null);
	const videoContainerRef = useRef(null);
	const popupVideoRef = useRef(null);
	const [currentHeading, setCurrentHeading] = useState(0);
	const [currentVideoPopup, setCurrentVideoPopup] = useState(null);
	const { isDesktop } = useDeviceType();

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentHeading((prev) => (prev + 1) % headings.length);
		}, 15000);
		return () => clearInterval(interval);
	}, []);

	useEffect(() => {
		const handleUserInteraction = () => setCanUnmute(true);
		document.addEventListener("click", handleUserInteraction, { once: true });
		document.addEventListener("keydown", handleUserInteraction, { once: true });
		document.addEventListener("touchstart", handleUserInteraction, { once: true });
		return () => {
			document.removeEventListener("click", handleUserInteraction);
			document.removeEventListener("keydown", handleUserInteraction);
			document.removeEventListener("touchstart", handleUserInteraction);
		};
	}, []);

	const getVideoSrc = (index) => `/media/reel_new_${index}.webm`;
	// const getVideoMp4 = (index) => `/media/reel_new_${index}_sm.mp4`;

	// Desktop only: load muted autoplay after idle + visible. Mobile: tap only.
	useEffect(() => {
		if (!isDesktop) return;
		const el = videoContainerRef.current;
		if (!el) return;

		let idleId;
		let timeoutId;
		let cancelled = false;

		const enableVideo = () => {
			if (!cancelled) setDesktopReady(true);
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
	}, [isDesktop]);

	const shouldShowVideo = isDesktop ? desktopReady : playVideo;

	useEffect(() => {
		if (!shouldShowVideo) return;
		const durations = { 1: 24000, 2: 31000, 3: 34000 };
		const videoTimer = setTimeout(() => {
			setCurrentIndex((prev) => (prev % 3) + 1);
		}, durations[currentIndex] || 24000);
		return () => clearTimeout(videoTimer);
	}, [currentIndex, shouldShowVideo]);

	useEffect(() => {
		const handleVideoError = () => {
			if (nextVdRef.current) {
				setTimeout(() => {
					if (nextVdRef.current) {
						nextVdRef.current.load();
						nextVdRef.current.play().catch(console.warn);
					}
				}, 1000);
			}
		};
		const video = nextVdRef.current;
		if (!video) return;
		video.addEventListener("error", handleVideoError);
		video.addEventListener("stalled", handleVideoError);
		return () => {
			video.removeEventListener("error", handleVideoError);
			video.removeEventListener("stalled", handleVideoError);
		};
	}, [currentIndex, shouldShowVideo]);

	const safeUnmute = async (videoElement) => {
		if (!videoElement || !canUnmute) return false;
		try {
			videoElement.muted = false;
			return !videoElement.muted;
		} catch (error) {
			console.warn("Could not unmute video:", error);
			return false;
		}
	};

	const safeMute = (videoElement) => {
		if (videoElement) videoElement.muted = true;
	};

	const handlePlayClick = (index = 0) => {
		setCurrentVideoPopup(getVideoSrc(index));
		setIsVideoPopupOpen(true);
		if (nextVdRef.current) nextVdRef.current.pause();
	};

	const closeVideoPopup = () => {
		setIsVideoPopupOpen(false);
		setCurrentVideoPopup(null);
		if (nextVdRef.current && shouldShowVideo) {
			nextVdRef.current.play().catch(() => {});
		}
		if (popupVideoRef.current) {
			popupVideoRef.current.pause();
			popupVideoRef.current.currentTime = 0;
		}
	};

	const lenis = useLenis();

	const buttonClicked = () => {
		setTimeout(() => {
			const element = document.getElementById("expertise");
			if (element && lenis?.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 1.5 });
			}
		}, 100);
	};

	const startInlineVideo = (index) => {
		if (index) setCurrentIndex(index);
		if (isDesktop) {
			setDesktopReady(true);
		} else {
			setPlayVideo(true);
		}
	};

	return (
		<div className="min-h-[100vh] relative bg-[#090B10]">
			<div className="w-full h-full overflow-hidden">
				<div className="relative w-full min-h-screen">
					<div className="absolute inset-0 w-full h-full z-0">
						<picture>
							<source
								media="(max-width: 767px)"
								srcSet="/images/1a_obl8fe_mobile.avif"
								type="image/avif"
							/>
							<source srcSet="/images/1a_obl8fe_1920.avif" type="image/avif" />
							<source srcSet="/images/1a_obl8fe.avif" type="image/avif" />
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
							{/* Hero copy paints from SSR — CSS only, never opacity:0 from JS */}
							<div className="min-h-[76vh] flex flex-col gap-4 md:gap-8 mt-28 justify-end md:justify-center px-4 xl:px-0">
								<div className="h-auto overflow-hidden bg-transparent relative">
									<h1
										key={currentHeading}
										className="hero-line uppercase heading-class sf-inter-heading text-start xl:text-left text-2xl md:text-3xl 2xl:text-4xl font-bold relative"
									>
										{headings[currentHeading]}
										<span className="hero-underline absolute -bottom-2 left-0 w-full h-1 bg-white block" />
									</h1>
								</div>

								<p className="hero-line hero-line-delay-1 text-sm md:text-base 2xl:text-lg text-white/80 font-medium max-w-2xl leading-6 md:leading-7">
									Dr Jerome Joseph is a global keynote speaker and corporate trainer based in Singapore, with 1,000+ brands
									across 40 countries.
								</p>

								<div className="hero-line hero-line-delay-1 text-sm md:text-xl 2xl:text-2xl text-white/80 font-medium">
									Elevating Brands through Keynotes, Workshops,
									<br /> Coaching, and Advisory.
								</div>

								<div className="hero-line hero-line-delay-2 flex flex-wrap items-center gap-4">
									<Button text="Discover now" size="large" onClick={() => buttonClicked()} />
									<Button
										text="Schedule a consultation"
										size="large"
										onClick={() => setIsContactPopupOpen(true)}
									/>
								</div>
							</div>

							<div
								className="relative px-6 md:px-0 bg-[#090B10] md:bg-transparent"
								ref={videoContainerRef}
							>
								<div className="relative xl:w-[43.33vh] md:mt-20 h-full md:w-[20rem] xl:h-[65vh] w-full md:max-h-[36em] rounded-3xl overflow-hidden z-50 xl:right-[-3.8rem] my-12 md:my-0">
									{shouldShowVideo ? (
										<video
											ref={nextVdRef}
											key={currentIndex}
											loop={false}
											autoPlay
											muted
											preload="none"
											playsInline
											poster={REEL_POSTER}
											width={384}
											height={576}
											onMouseEnter={async () => {
												if (nextVdRef.current && canUnmute) {
													await safeUnmute(nextVdRef.current);
												}
											}}
											onMouseLeave={() => safeMute(nextVdRef.current)}
											onEnded={() => setCurrentIndex((prev) => (prev % 3) + 1)}
											className="w-full h-full object-cover video-gradient !aspect-[384/576]"
										>
											<source src={getVideoSrc(currentIndex)} type="video/webm" />
											{/* <source src={getVideoMp4(currentIndex)} type="video/mp4" /> */}
										</video>
									) : (
										<button
											type="button"
											onClick={() => startInlineVideo(currentIndex)}
											className="w-full h-full relative block cursor-pointer"
										>
											<img
												src={REEL_POSTER}
												alt=""
												width={384}
												height={576}
												className="w-full h-full object-cover video-gradient !aspect-[384/576]"
												decoding="async"
											/>
											<span className="sr-only">Play showreel</span>
										</button>
									)}

									<div className="absolute top-4 w-full z-10">
										<div className="grid grid-cols-3 mx-4 gap-1 overflow-hidden">
											{[...Array(3)].map((_, index) => (
												<button
													key={index}
													className="w-full h-1 bg-white/30 rounded-full overflow-hidden"
													type="button"
													aria-label={`Play reel ${index + 1}`}
													onClick={() => startInlineVideo(index + 1)}
												>
													{index + 1 <= currentIndex - 1 && (
														<div className="w-full h-full bg-white" />
													)}
													{index + 1 === currentIndex && shouldShowVideo && (
														<div
															className={`w-full h-full bg-white animate-progress-bar${index + 1}`}
														/>
													)}
												</button>
											))}
										</div>
									</div>

									{/* Visible text is the accessible name — no overriding aria-label */}
									<button
										type="button"
										onClick={() => {
											startInlineVideo(currentIndex);
											handlePlayClick(currentIndex);
										}}
										className="absolute bottom-8 w-full z-10 hover:opacity-80 transition-opacity"
									>
										<div className="mx-6">
											<div className="flex items-center gap-5">
												<div className="rounded-full p-3 2xl:p-4 bg-white">
													<IconPlayerPlayFilled className="text-black hidden 2xl:block" size={18} />
													<IconPlayerPlayFilled className="text-black 2xl:hidden" size={16} />
												</div>
												<div className="flex flex-col items-start gap-1 text-left">
													<div className="uppercase font-medium text-sm 2xl:text-lg">
														Watch Dr. Jerome
													</div>
													<div className="uppercase text-2xl 2xl:text-3xl heading-class font-black">
														in action
													</div>
												</div>
											</div>
										</div>
									</button>

									<div className="absolute inset-0 bg-gradient-to-t from-dark-200 via-transparent to-dark-200 pointer-events-none" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<img
				src="/svg/home_hero_btm.svg"
				alt="Dr. Jerome Joseph Brand Shaping"
				title="Dr. Jerome Joseph Brand Shaping"
				width={1920}
				height={120}
				className="absolute bottom-[-1rem] left-0 w-full z-10"
				decoding="async"
			/>

			<PopupOverlay
				isOpen={isVideoPopupOpen}
				onClose={() => closeVideoPopup()}
				contentClassName="bg-[#0A0B11] h-auto rounded-2xl my-8 p-0 relative overflow-hidden"
			>
				<div className="flex items-center justify-center">
					<div className="h-[min(85vh,900px)] aspect-[384/576] max-w-[90vw] rounded-2xl overflow-hidden">
						<video
							ref={popupVideoRef}
							src={currentVideoPopup}
							controls
							autoPlay
							playsInline
							className="h-full w-full object-cover"
							preload="metadata"
							crossOrigin="anonymous"
						/>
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
