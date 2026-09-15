import SectionTitle from '../SectionTitle';
import AnimatedTitle from '../AnimatedTitle';
import Button from '../Button';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { useEffect, useRef, useState } from 'react';
import useDeviceType from '../../lib/device';
import { BooksData } from '../../data/books';
import { CourseListData } from '../../data/courses';
import { Link } from '@remix-run/react';
import PopupOverlay from '../common/PopupOverlay';
import BookDescriptionPopup from '../common/BookDescriptionPopup';
import DownloadAiBookModal from '../common/DownloadAiBookModal';
import { Routespath } from '../../lib/routes';

const data = BooksData;

const data2 = CourseListData;

const ThoughtLeadership = () => {
	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);
	const [listdata, setListdata] = useState(data);
	const [activeButton, setActiveButton] = useState("book");
	const [isAnimating, setIsAnimating] = useState(false);
	const { isMobile } =  useDeviceType();
	
	const [popupData, setPopupData] = useState(false);
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

	const openPopup = (book) => {
		if (!book) return;
		setPopupData(book);
		setIsPopupOpen(true);
	}

	const closePopup = () => {
		setPopupData(false)
		setIsPopupOpen(false);
	}

	const openDownloadModal = () => {
		setIsPopupOpen(false);
		setIsDownloadModalOpen(true);
	}

	const closeDownloadModal = () => {
		setIsDownloadModalOpen(false);
	}
	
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
	}, []);
	
	useEffect(()=>{
		if (activeButton == "book") {
			setListdata(data);
		} else {
			setListdata(data2);
		}
		if (swiperRef.current) {
			swiperRef.current.slideTo(0);
		}
	}, [activeButton])
	
	const handleTabChange = (newTab) => {
		if (activeButton === newTab || isAnimating) return;
		
		setIsAnimating(true);
		
		// Animate current cards out
		const cards = document.querySelectorAll('.card-item');
		cards.forEach((card, index) => {
			card.style.transform = 'translateX(-100px)';
			card.style.opacity = '0';
			card.style.transition = `all 0.5s ease ${index * 0.1}s`;
		});

		// Update data and animate new cards in
		setTimeout(() => {
			setActiveButton(newTab);
			setListdata(newTab === "book" ? data : data2);
			
			setTimeout(() => {
				const newCards = document.querySelectorAll('.card-item');
				newCards.forEach((card, index) => {
					card.style.transform = 'translateX(0)';
					card.style.opacity = '1';
					card.style.transition = `all 0.5s ease ${index * 0.1}s`;
				});
				setIsAnimating(false);
			}, 100);
		}, 500);
	};
	
	if (isMobile) {
		return (
			<div className='bg-dark-100 text-white relative'>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[4rem] pb-[2rem] px-4 xl:px-0">
					<div className='max-w-2xl m-auto'>
						<SectionTitle
							text="THOUGHT LEADERSHIP"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
						/>
						<AnimatedTitle
							title="INSIGHTS THAT SHAPE THE FUTURE"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md !md:text-2xl !mb-4 leading-none"
						/>
						<div className="text-sm md:text-lg text-white/80 font-medium text-center mb-6">
							Fuel your journey to brand greatness with Dr. Jerome&apos;s
							best-selling books and transformative eCourses.
						</div>
					</div>
					<div>
						<div className="flex justify-center gap-4">
							<Button 
								text="Book" 
								size={activeButton === "book" ? "small" : "smallin"} 
								onClick={() => handleTabChange("book")}
								className={`transition-all duration-300 ${
									activeButton === "book" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
							<Button 
								text="Courses" 
								size={activeButton === "courses" ? "small" : "smallin"} 
								onClick={() => handleTabChange("courses")}
								className={`transition-all duration-300 ${
									activeButton === "courses" ? "bg-white/10" : "bg-transparent"
								}`}
								disabled={isAnimating}
							/>
						</div>
						<div className="grid grid-cols-1 gap-4 my-10 mb-0">
							{listdata.map((item, index) => {
								return (
									<div key={`inpiration11_${index}`}>
										<CardItem item={item} index={index} activeButton={activeButton} openPopup={openPopup} openDownloadModal={openDownloadModal} />
									</div>
								);
							})}
						</div>
					</div>
				</div>
			<PopupOverlay isOpen={isPopupOpen} onClose={() => closePopup()}>
				<BookDescriptionPopup book={popupData} onDownloadFree={openDownloadModal} />
			</PopupOverlay>
			<DownloadAiBookModal isOpen={isDownloadModalOpen} onClose={closeDownloadModal} />
			</div>
		);
	}
	
	return (
		<>
			<div className="bg-dark-100 text-white relative">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[4rem] pb-[2rem]">
					<div className="max-w-2xl m-auto">
						<SectionTitle
							text="THOUGHT LEADERSHIP"
							className="uppercase text-white sf-inter-heading text-center text-5xl font-bold pb-2"
						/>
						<AnimatedTitle
							title="INSIGHTS THAT SHAPE THE FUTURE"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4"
						/>
						<div className="text-lg text-white/80 font-medium text-center mb-10">
							Fuel your journey to brand greatness with Dr. Jerome&apos;s
							best-selling books and transformative eCourses.
						</div>
					</div>
					<div className='px-0 md:px-4 xl:px-0'>
						<div className="flex justify-between mb-8">
							<div className="flex flex-row gap-3">
								<Button
									text="Book"
									size={activeButton === "book" ? "small" : "smallin"}
									onClick={() => handleTabChange("book")}
									className={`transition-all duration-300 ${
										activeButton === "book" ? "bg-white/10" : "bg-transparent"
									}`}
									disabled={isAnimating}
								/>
								<Button
									text="Courses"
									size={activeButton === "courses" ? "small" : "smallin"}
									onClick={() => handleTabChange("courses")}
									className={`transition-all duration-300 ${
										activeButton === "courses" ? "bg-white/10" : "bg-transparent"
									}`}
									disabled={isAnimating}
								/>
							</div>
							<div className="flex flex-row gap-3">
								{activeButton === "book" ? (
									<Link to={Routespath.books} prefetch='intent' className='flex items-center'>
										<Button text="View all" size="Unknown-small" />
									</Link>
								) : (
									<Link to={Routespath.onlineacademy} prefetch='intent' className='flex items-center'>
										<Button text="View all" size="Unknown-small" />
									</Link>
								)}
								<button
									className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
									onClick={() => swiperRef.current?.slidePrev()}
									disabled={isBeginning}
									aria-label="Previous slide"
								>
									<IconChevronLeft className="h-6 w-6 text-white" />
								</button>
								<button
									className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
									onClick={() => swiperRef.current?.slideNext()}
									disabled={isEnd}
									aria-label="Next slide"
								>
									<IconChevronRight className="h-6 w-6 text-white" />
								</button>
							</div>
						</div>
						<div className="my-[2rem] relative">
							{/* <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-dark-100 to-transparent z-10" />
							<div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-dark-100 to-transparent z-10" /> */}
							<Swiper
								modules={[Autoplay, EffectFade]}
								// spaceBetween={24}
								// slidesPerView={3.2}
								breakpoints={{
									320: {
										slidesPerView: 1,
										spaceBetween: 16
									},
									640: {
										slidesPerView: 2,
										spaceBetween: 18
									},
									768: {
										slidesPerView: 2.4,
										spaceBetween: 20
									},
									1024: {
										slidesPerView: 3.2,
										spaceBetween: 24
									}
								}}
									speed={700}
								onSwiper={(swiper) => (swiperRef.current = swiper)}
								style={{overflow:"visible"}}
			
								className="!overflow-visible"
							>
								{listdata.map((item, index) => (
									<SwiperSlide key={`course_${index}`}>
										<CardItem item={item} index={index} activeButton={activeButton} openPopup={openPopup} openDownloadModal={openDownloadModal} />
									</SwiperSlide>
								))}
							</Swiper>
						</div>
					</div>
				</div>
			</div>
			<PopupOverlay isOpen={isPopupOpen} onClose={() => closePopup()}>
				<BookDescriptionPopup book={popupData} onDownloadFree={openDownloadModal} />
			</PopupOverlay>
			<DownloadAiBookModal isOpen={isDownloadModalOpen} onClose={closeDownloadModal} />
		</>
	);
}

export default ThoughtLeadership;

const CardItem = ({item, index, activeButton, openPopup, openDownloadModal}) => {
	return (
		<>
			<div
				className={`card-item h-full group relative rounded-2xl border border-white/10
					bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden
					transition-all duration-500 hover:border-white/20
					hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]
					transform translate-x-[100px] opacity-0`}
				style={{
					transitionDelay: `${index * 100}ms`,
					transform: 'translateX(0)',
					opacity: 1
				}}
			>
				<div className="absolute h-full top-0 inset-x-0 bg-gradient-to-r from-transparent via-transparent to-[#A6B2EB14] z-[1] hover:to-[#8DC8FF]/20" >
					{item.imgSrc == 'images/courseimg.jpeg' &&
						<div className='h-full w-full flex justify-center items-center'>
							<div className='!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4'
								style={{
									textShadow: `
									  0px -3.8px 33px rgba(255, 255, 255, 0.2),
									  0px -0.8px 18px rgba(255, 90, 0, 0.05),
									  0px 0.8px 18px rgba(0, 87, 255, 0.05)
									`,
								}}
							>Coming Soon!</div>
						</div>
					}
				</div>
				<div className={`w-full h-full p-4 md:p-8 md:pb-7 flex flex-col justify-between gap-4 ${item.imgSrc == 'images/courseimg.jpeg' ? 'opacity-0' : '' }`}>
					<div>
						<div className="flex justify-center">
							<div className='h-[140px] md:h-[240px] flex items-center'><img src={item.imgSrc} alt={item.title} title={item.title} width={400} height={580} loading="lazy" decoding="async" className='object-contain max-h-full w-full rounded-md' /></div>
						</div>
						<p className="text-white/90 mt-6 md:mt-12 font-semibold text-sm md:text-lg text-left">
							{item.title}
						</p>
					</div>
					<div className="flex justify-between items-center relative z-10">
						<div className="flex gap-4 items-center">
							{item?.soldOut ? <>
								<Button text="Buy now" size="small" customclassName="opacity-50 cursor-not-allowed disabled no-pointer-events" />
							</>:<>
								{activeButton == 'book' ? <>
									{(item?._id === "101-ways-to-use-ai" || item?.title?.includes("101 Ways to Use AI")) ? (
										<Button text="Download for free" size="small" onClick={() => (openDownloadModal ? openDownloadModal(item) : openPopup(item))} />
									) : item?.title.includes('Ultimate Personal Brand Checklist') ? (
										<Button text="Download for free" size="small" onClick={() => openPopup(item)} />
									) : (
										<Button text="Buy now" size="small" onClick={() => openPopup(item)} />
									)}
								</>: 
								<>
									<Link to={`/order/${item._id}`} prefetch="intent">
										<Button text="Buy now" size="small" />
									</Link>
								</>}
							</>}
							{item?.soldOut ? <>
							</>:<>
								{(item?.price != null && item?.price != 0) &&
									<div>
										<p className="font-semibold text-md md:text-lg">
											${item.price}
										</p>
									</div>
								}
							</>}
						</div>
						{activeButton == 'book' ? <>
							{item?.soldOut ? <>
								<div className="text-yellow-300 text-sm">New editions in progress</div>
							</>:<>
								<Button text="View detail" size="smallin" onClick={() => openPopup(item)} />
							</>}
						</> : <>
							<Link to={`/courses/${item?.slug}`} prefetch="intent">
								<Button text="View detail" size="smallin" />
							</Link>
						</>}
					</div>
				</div>
			</div>
		</>
	)
}