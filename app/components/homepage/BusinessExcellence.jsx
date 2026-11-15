import { headingShadowSecondStyle } from "../../lib/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { useEffect, useRef, useState } from "react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
// import { SwiperCard } from "./Inspiration";
import { Link } from "@remix-run/react";
import VideoCard from "../VideoCard";
import { Routespath } from "../../lib/routes";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/autoplay";

const BusinessImages = [
	{
		image: "/images/excellence4.avif",
		thumbUrl: "/images/business_excellence/Business_Online_Academy2_p2zavi-746.avif",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Business_Online_Academy2_p2zavi.mp4",
		id: 'Business_Online_Academy2_p2zavi',
		type: "video",
		link: `${Routespath.onlineacademy}`,
		alt: "Dr. Jerome Joseph Business Online Academy - Personal Brand Coaching",
		title: "Dr. Jerome Joseph Business Online Academy - Personal Brand Coaching"
	},
	{
		image: "/images/excellence4.avif",
		thumbUrl: "/images/business_excellence/Prasonal_Brand_Coaching_zszckv-746.avif",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Prasonal_Brand_Coaching_zszckv.mp4",
		id: 'Prasonal_Brand_Coaching_zszckv',
		type: "video",
		link: `${Routespath.personalbrandcoaching}`,
		alt: "Dr. Jerome Joseph Personal Branding Coaching Singapore - Global Brand Guru",
		title: "Dr. Jerome Joseph Personal Branding Coaching Singapore - Global Brand Guru"
	},
	{
		image: "/images/excellence4.avif",
		thumbUrl: "/images/business_excellence/Brand_Purpose_and_Leadership_ct4k3e-746.avif",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Brand_Purpose_and_Leadership_ct4k3e.mp4",
		id: 'Brand_Purpose_and_Leadership_ct4k3e',
		type: "video",
		link: `${Routespath.masterclasses}`,
		alt: "Dr. Jerome Joseph Brand Purpose and Leadership Masterclass",
		title: "Dr. Jerome Joseph Brand Purpose and Leadership Masterclass"
	},
	{
		image: "/images/excellence5.avif",
		thumbUrl: "/images/business_excellence/Untitled_design_2_gotfr3-746.avif",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Untitled_design_2_gotfr3_jv6ipu.mp4",
		id: "Untitled_design_2_gotfr3",
		type: "video",
		link: `${Routespath.keynotes}?keynote=keynote-culture-leadership`,
		alt: "Dr. Jerome Joseph Keynote Speaker Leadership Culture - Global Keynote Speaker",
		title: "Dr. Jerome Joseph Keynote Speaker Leadership Culture - Global Keynote Speaker"
	},
	{
		image: "/images/excellence6.avif",
		thumbUrl: "/images/business_excellence/Brand_Transformation_Power_pkni1q-746.avif",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/Brand_Transformation_Power_pkni1q.mp4",
		type: "video",
		id: "Brand_Transformation_Power_pkni1q",
		link: `${Routespath.keynotes}?keynote=keynote-brand-transformation`,
		alt: "Dr. Jerome Joseph Brand Transformation Strategy Session - Strategic Advisory",
		title: "Dr. Jerome Joseph Brand Transformation Strategy Session - Strategic Advisory"
	},
	{
		image: "/images/excellence6.avif",
		thumbUrl: "/images/business_excellence/download_2_etlv14-746.avif",
		videoUrl: "https://www.backend.jeromejoseph.com/uploads/reels/download_2_etlv14.mp4",
		type: "video",
		id: "download_2_etlv14",
		link: `${Routespath.keynotes}?keynote=keynote-ai-digital`,
		alt: "Dr. Jerome Joseph AI and Digital Branding Masterclass - AI Keynote Speaker",
		title: "Dr. Jerome Joseph AI and Digital Branding Masterclass - AI Keynote Speaker"
	},
];

const swiperCustomStyles = {
	".swiper-slide": {
		transition: "all 1.2s cubic-bezier(0.645, 0.045, 0.355, 1)",
		filter: "brightness(0.4) blur(2px)",
		transform: "scale(0.75) translateY(60px)",
		opacity: 0,
	},
	".swiper-slide-active": {
		filter: "brightness(1) blur(0px)",
		transform: "scale(1) translateY(0)",
		opacity: 1,
		boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
	},
	".swiper-slide-prev, .swiper-slide-next": {
		filter: "brightness(0.6) blur(1px)",
		transform: "scale(0.8) translateY(30px)",
		opacity: 0.7,
	},
};

export default function BusinessExcellence() {
	const swiperRefhere = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);
	// const [isHovering, setIsHovering] = useState(false);

	useEffect(() => {
		if (swiperRefhere.current) {
			const swiper = swiperRefhere.current;
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);
			
			swiper.on("slideChange", () => {
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);
			});
		}
	}, []);

	// Content is visible from the start (no scroll-in animation)
	const [isVisible, setIsVisible] = useState(true);
	const [hasAnimated, setHasAnimated] = useState(false);
	const sectionRef = useRef(null);
	const swiperRef = useRef(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !hasAnimated) {
					setIsVisible(true);
					setHasAnimated(true);
					if (swiperRef.current) {
						swiperRef.current.slideTo(2, 0);
						setTimeout(() => {
							swiperRef.current.autoplay.start();
						}, 1500);
					}
				}
			},
			{ 
				threshold: 0.15,
				rootMargin: '-100px'
			}
		);

		if (sectionRef.current) {
			observer.observe(sectionRef.current);
		}

		return () => {
			if (sectionRef.current) {
				observer.unobserve(sectionRef.current);
			}
		};
	}, [hasAnimated]);

	const handleMouseEnter = () => {
		// setIsHovering(true);
		if (swiperRefhere.current) {
			swiperRefhere.current.autoplay.stop();
		}
	};

	const handleMouseLeave = () => {
		// setIsHovering(false);
		if (swiperRefhere.current) {
			swiperRefhere.current.autoplay.start();
		}
	};

	const handleSlideClick = (index) => {
		if (swiperRefhere.current) {
			swiperRefhere.current.slideTo(index);
		}
	};

	return (
		<div 
			className="w-full bg-[#0A0B11] text-white relative z-10 py-6 !pb-0 md:py-18 overflow-hidden"
			style={{
				opacity: isVisible ? 1 : 0,
				transform: isVisible ? 'translateY(0)' : 'translateY(120px)',
				transition: 'all 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
			}}
			ref={sectionRef}
		>
			<div className="px-4 xl:px-0">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative mb-3">
					<div className="relative">
						<div
							className="max-w-2xl m-auto heading-class text-center mb-20 uppercase text-2xl md:text-4xl 2xl:text-5xl sf-inter-heading font-bold"
							style={{
								...headingShadowSecondStyle,
								opacity: isVisible ? 1 : 0,
								transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
								transition: 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s',
							}}
							id="business_exellence_second"
						>
							Your Roadmap to Brand & Business Excellence
						</div>
						<div className="absolute right-0 top-[120%] md:top-[50%]">
							<div className="flex flex-row gap-3">
								<button
									className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
									onClick={() => swiperRefhere.current?.slidePrev()}
									disabled={isBeginning}
									aria-label="Previous slide"
								>
									<IconChevronLeft className="h-6 w-6 text-white" />
								</button>
								<button
									className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
									onClick={() => swiperRefhere.current?.slideNext()}
									disabled={isEnd}
									aria-label="Next slide"
								>
									<IconChevronRight className="h-6 w-6 text-white" />
								</button>
							</div>
						</div>
					</div>
					<Swiper
						modules={[Autoplay, EffectCoverflow]}
						slideToClickedSlide={false}
						onClickCapture={(e) => {
							e.stopPropagation(); // Stop click bubbling to Swiper
							e.preventDefault();  // Optional: prevent default action
						}}
						effect="coverflow"
						centeredSlides={true}
						slidesPerView={'auto'}
						coverflowEffect={{
							rotate: 0,
							stretch: 0,
							depth: 150,
							modifier: 1.5,
							slideShadows: false,
						}}
						speed={600}
						autoplay={{
							delay: 3500,
							disableOnInteraction: false,
							pauseOnMouseEnter: true,
						}}
						style={{
							overflow: "visible",
							"--swiper-animation-timing-function": "cubic-bezier(0.34, 1.56, 0.65, 1)",
							...swiperCustomStyles
						}}
						initialSlide={2}
						onSwiper={(swiper) => {
							swiperRefhere.current = swiper
							swiperRef.current = swiper;
							swiper.autoplay.stop();
							swiper.slideTo(2, 0);
						}}
						className="business-excellence-slider !overflow-visible"
						loop={true}
						breakpoints={{
							320: {
								slidesPerView: 1.3,
								spaceBetween: 20
							},
							640: {
								slidesPerView: 1.5,
								spaceBetween: 30
							},
							768: {
								slidesPerView: 3.2,
								spaceBetween: 30
							},
							1024: {
								slidesPerView: 3.2,
								spaceBetween: 30
							}
						}}
					>
						{BusinessImages.map((data, index) => (
							<SwiperSlide 
								key={`busi${index}`}
								onMouseEnter={handleMouseEnter}
								onMouseLeave={handleMouseLeave}
								onClick={() => handleSlideClick(index)}
							>
								<Link to={data?.link || '/'}>
									<div
										className="transform transition-all px-6"
										style={{
											opacity: isVisible ? 1 : 0,
											transform: isVisible
												? 'translateY(0) scale(1)'
												: 'translateY(0) scale(0.4)',
											transition: `all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) ${Math.abs(2 - index) * 150}ms`,
										}}
									>
										{data?.type == 'image' ?
											<img
												src={data.image}
												alt={data.alt}
												title={data.title}
												loading="lazy"
												decoding="async"
												className="rounded-xl aspect-[5/7] w-full object-cover"
												style={{
													// transformStyle: 'preserve-3d',
													backfaceVisibility: 'hidden',
													transition: 'all 0.4s cubic-bezier(0.645, 0.045, 0.355, 1)',
													// boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
												}}
												onMouseEnter={(e) => {
													e.currentTarget.style.transform = 'translateY(-10px)';
													// e.currentTarget.style.boxShadow = '0 30px 60px -12px rgba(0, 0, 0, 0.7), 0px 10px 20px rgba(255,255,255,0.8)';
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.transform = 'none';
													// e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
												}}
											/>
										:
											<VideoCard thumbUrl={data?.thumbUrl} videoUrl={data?.videoUrl} alt={data.alt} title={data.title} />
											// <SwiperCard it={data} muted={true} />
										}
									</div>
								</Link>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
			{/* <div 
				className="absolute inset-0 pointer-events-none"
				style={{
					background: 'radial-gradient(circle at 50% 50%, rgba(14,15,20,0) 0%, rgba(14,15,20,0.9) 100%)',
					opacity: isVisible ? 0.8 : 0,
					transition: 'opacity 1.5s ease-out 1s',
				}}
			/>
			<div 
				className="absolute inset-0 pointer-events-none"
				style={{
					background: 'linear-gradient(to bottom, rgba(14,15,20,1) 0%, rgba(14,15,20,0) 15%, rgba(14,15,20,0) 85%, rgba(14,15,20,1) 100%)',
					opacity: isVisible ? 1 : 0,
					transition: 'opacity 1.5s ease-out',
				}}
			/> */}
		</div>
	)
}
