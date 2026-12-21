import SectionTitle from "../SectionTitle";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import Button from "../Button";
import { useState } from "react";
import PopupOverlay from "../common/PopupOverlay";

/** This page's own copy of the landing template's keynote cards and popup. Changes here do not affect other pages. */
export default function Keynotes({ page }) {
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupData, setPopupData] = useState(null);

	const closePopup = () => {
		setPopupData(null);
		setIsPopupOpen(false);
	}

	const openPopup = (keynoteData) => {
		if (!keynoteData) return;
		setPopupData(keynoteData);
		setIsPopupOpen(true);
	}

	return (
		<>
			<div className='w-full bg-dark-100 text-white relative'>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[30px] pb-[20px] md:py-[20px] px-4 xl:px-0 relative z-[5]">
					<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						<SectionTitle
							text={page.keynotesTitle || ''}
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							{page.keynotesSubtitle || ''}
						</div>
					</div>
				</div>
				<div className="py-0 pb-[60px] md:py-[1rem] overflow-x-hidden md:pb-[80px] relative z-[5]">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8">
							{page?.keynotes && page?.keynotes.map((item, index) => (
								<div key={`keynote_card_${index}`} className="group">
									<AnimatedBorderWrapper rayColor={item.color}>
										<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl h-full relative">
											{/* Background Image */}
											<div className="">
												<picture className="contents">
													<source type="image/avif" srcSet={item.avifUrl} />
													<img loading="lazy" decoding="async" 
														src={item.imageUrl} 
														alt={item.imageAlt || `${item.title} keynote in Malaysia`}
														title={item.imageAlt || `${item.title} keynote in Malaysia`}
														className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
													/>
												</picture>
												{/* <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B11] via-transparent to-transparent"></div> */}
											</div>
											
											{/* Content */}
											<div className="relative z-10 h-full flex flex-col p-6">
												<div className="mb-4">
													<h3 className="text-md font-bold mb-2 text-white leading-tight">
														{item.title}
													</h3>
													<p className={`text-sm text-white/80 font-medium mb-3 ${item.summary ? "min-h-[60px]" : "line-clamp-2 min-h-[40px]"}`}>
														{item.summary || item.subtitle}
													</p>
													{/* <p className="text-sm text-white/60 leading-relaxed mb-4">
														{item.description}
													</p> */}
												</div>
												
												<div className="mt-auto">
													<Button 
														text="Know More" 
														size="small" 
														onClick={() => openPopup(item)} 
													/>
												</div>
											</div>
										</div>
									</AnimatedBorderWrapper>
								</div>
							))}
						</div>
					</div>
				</div>
				
				{/* Background Elements */}
				<img loading="lazy" decoding="async" src="/images/key_ellipse.png" alt="" className="absolute right-0 top-[-10rem] z-[1]" />
				<img loading="lazy" decoding="async" src="/images/choose_left.png" alt="" className="absolute left-0 top-[-5rem] z-[1]" />
			</div>

			{/* Popup */}
			<PopupOverlay isOpen={isPopupOpen} onClose={closePopup}>
				<div className="w-full max-w-4xl m-auto h-full">
					<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl py-4 xl:py-6 px-4 xl:px-6">
						<div className="text-xl xl:text-2xl font-semibold mb-3 xl:mb-4 text-white">
							{popupData?.title}
						</div>
						<div className="text-md xl:text-lg font-medium mb-3 xl:mb-4 text-white/80">
							{popupData?.subtitle}
						</div>
						<div className="text-sm xl:text-base text-white/70 mb-4 xl:mb-6 leading-relaxed">
							{popupData?.description}
						</div>
						
						{popupData?.keyPoints && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-3 text-white">Key Learning Outcomes</div>
								<ul className="mb-6">
									{popupData.keyPoints.map((point, index) => (
										<li key={`point_${index}`} className='text-sm xl:text-base flex gap-x-3 mb-3'>
											<div>
												<div className='h-1.5 w-1.5 bg-white opacity-80 rounded-full mt-2'></div>
											</div>
											<span className='text-white/70'>{point}</span>
										</li>
									))}
								</ul>
							</>
						)}
						
						{popupData?.audience && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-3 text-white">Target Audience</div>
								<div className="text-sm xl:text-base text-white/70 mb-4">
									{popupData.audience}
								</div>
							</>
						)}
					</div>
				</div>
			</PopupOverlay>
		</>
	)
}
