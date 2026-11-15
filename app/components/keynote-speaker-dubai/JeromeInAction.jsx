import { IconPlayerPlayFilled } from "@tabler/icons-react"
import BorderWrapper from "../common/BorderWrapper"
import PopupOverlay from "../common/PopupOverlay"
import { useState } from "react"
import SectionTitleH4 from "../SectionTitleH4"
import AnimatedTitle from "../AnimatedTitle"

const JeromeInAction = () => {
	const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);

	const closeVideoPopup = () => {
		setIsVideoPopupOpen(false);
	}

	const openPopup = (link) => {
		setIsVideoPopupOpen(link);
	}

	return (
		<div className="w-full bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[0px] md:pt-[40px] pb-[10px] md:pb-[40px] relative z-[10]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
					<SectionTitleH4
						text="WATCH Dr. Jerome Joseph IN ACTION"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-5xl font-bold mb-4"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Experience the energy, expertise, and impact of Dr. Jerome Joseph live. Check out his Showreel to see him in action as he transforms brands, inspires teams, and delivers compelling insights that shape the future of branding.
					</div>
				</div>
				<div className="pt-[1rem] md:pt-[2rem] px-4 xl:px-0">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
						<BorderWrapper>
							<img src="/images/ai-training/youtube-xB7gQ0tNQEo.jpg" alt="Keynote speaker Dubai Dr. Jerome Joseph in action" title="Keynote speaker Dubai Dr. Jerome Joseph in action" className="h-full w-full rounded-lg md:rounded-xl object-cover" loading="lazy" decoding="async" />
							<div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
								<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-4 md:p-5" onClick={()=>openPopup('https://www.youtube.com/embed/xB7gQ0tNQEo?autoplay=1')} >
									<IconPlayerPlayFilled className="text-black hidden md:block" size={24} />
									<IconPlayerPlayFilled className="text-black block md:hidden" size={18} />
								</button>
							</div>
						</BorderWrapper>
						<div className="grid grid-cols-2 gap-4 md:gap-8">
							<div className="relative group">
								<BorderWrapper>
									<img src="/images/ai-training/tesla_car.jpg" alt="Keynote speaker Dubai on AI trends with Dr. Jerome Joseph" title="Keynote speaker Dubai on AI trends with Dr. Jerome Joseph" className="h-full w-full rounded-lg md:rounded-xl object-cover" loading="lazy" decoding="async" />
									<div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-50">
										<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-2 md:p-3  transition-all duration-300 ease-in-out opacity-0 transform group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={()=>openPopup('/media/tesla_car.mp4')} >
											<IconPlayerPlayFilled className="text-black hidden md:block" size={20} />
											<IconPlayerPlayFilled className="text-black block md:hidden" size={16}/>
										</button>
									</div>
								</BorderWrapper>
							</div>
							<div className="relative group">
								<BorderWrapper>
									<img src="/images/ai-training/future_self.jpg" alt="Keynote speaker Dubai leadership insight from Dr. Jerome Joseph" title="Keynote speaker Dubai leadership insight from Dr. Jerome Joseph" className="h-full w-full rounded-lg md:rounded-xl object-cover" loading="lazy" decoding="async" />
									<div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-50">
										<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-2 md:p-3  transition-all duration-300 ease-in-out opacity-0 transform group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={()=>openPopup('/media/future_self.mp4')} >
											<IconPlayerPlayFilled className="text-black hidden md:block" size={20} />
											<IconPlayerPlayFilled className="text-black block md:hidden" size={16}/>
										</button>
									</div>
								</BorderWrapper>
							</div>
							<div className="relative group">
								<BorderWrapper>
									<img src="/images/ai-training/disney_story.jpg" alt="Branding keynote speaker Dubai Dr. Jerome Joseph" title="Branding keynote speaker Dubai Dr. Jerome Joseph" className="h-full w-full rounded-lg md:rounded-xl object-cover" loading="lazy" decoding="async" />
									<div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-50">
										<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-2 md:p-3  transition-all duration-300 ease-in-out opacity-0 transform group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={()=>openPopup('/media/disney_story.mp4')} >
											<IconPlayerPlayFilled className="text-black hidden md:block" size={20} />
											<IconPlayerPlayFilled className="text-black block md:hidden" size={16}/>
										</button>
									</div>
								</BorderWrapper>
							</div>
							<div className="relative group">
								<BorderWrapper>
									<img src="/images/ai-training/chatgpt_wife.jpg" alt="Generative AI keynote speaker Dubai Dr. Jerome Joseph" title="Generative AI keynote speaker Dubai Dr. Jerome Joseph" className="h-full w-full rounded-lg md:rounded-xl object-cover" loading="lazy" decoding="async" />
									<div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-50">
										<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-2 md:p-3  transition-all duration-300 ease-in-out opacity-0 transform group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={()=>openPopup('/media/chatgpt_wife.mp4')} >
											<IconPlayerPlayFilled className="text-black hidden md:block" size={20} />
											<IconPlayerPlayFilled className="text-black block md:hidden" size={16}/>
										</button>
									</div>
								</BorderWrapper>
							</div>
						</div>
					</div>
				</div>
				<div className="mt-7 md:mt-14">
					<AnimatedTitle
						title="To See More Jerome in Action follow Dr. Jerome Channels"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
					/>
				</div>
				<div className="flex gap-8 md:gap-16 justify-center mt-6 md:mt-8 items-center mb-6">
						<a target="_blank" rel="noreferrer" href="https://www.tiktok.com/@drjeromejoseph" aria-label="Dr Jerome Joseph on TikTok">
							<img loading="lazy" decoding="async"
								src="/svg/tiktok.svg"
								alt="TikTok — follow keynote speaker Dubai Dr. Jerome Joseph"
								title="TikTok — follow keynote speaker Dubai Dr. Jerome Joseph"
								className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
								style={{ minWidth: "34px", maxWidth: "34px", maxHeight: "34px", alignSelf: "center" }}
							/>
						</a>
						<a  target="_blank" rel="noreferrer" href="https://www.youtube.com/jeromejoseph" aria-label="Dr Jerome Joseph on YouTube">
							<img loading="lazy" decoding="async"
								src="/svg/youtube.svg"
								alt="YouTube — keynote speaker Dubai Dr. Jerome Joseph"
								title="YouTube — keynote speaker Dubai Dr. Jerome Joseph"
								className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
								style={{ minWidth: "34px", maxWidth: "34px", maxHeight: "34px", alignSelf: "center" }}
							/>
						</a>
						<a  target="_blank" rel="noreferrer" href="https://www.instagram.com/jeromebrandguy/" aria-label="Dr Jerome Joseph on Instagram">
							<img loading="lazy" decoding="async"
								src="/svg/insta.svg"
								alt="Instagram — keynote speaker Dubai Dr. Jerome Joseph"
								title="Instagram — keynote speaker Dubai Dr. Jerome Joseph"
								className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
								style={{ minWidth: "34px", maxWidth: "34px", maxHeight: "34px", alignSelf: "center" }}
							/>
						</a>
						<a  target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jeromebrandguru" aria-label="Dr Jerome Joseph on LinkedIn">
							<img loading="lazy" decoding="async"
								src="/svg/linkedin.svg"
								alt="LinkedIn — keynote speaker Dubai Dr. Jerome Joseph"
								title="LinkedIn — keynote speaker Dubai Dr. Jerome Joseph"
								className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
								style={{ minWidth: "34px", maxWidth: "34px", maxHeight: "34px", alignSelf: "center" }}
							/>
						</a>
				</div>
				{/* <div className="flex justify-center flex-col items-center mt-7 md:mt-14">
					<a href="https://www.youtube.com/playlist?list=PLZbtv29YLddIiVC3FHTP0qFFxk9N5An7h" rel="noreferrer" target="_blank"><Button text="See More Workshop and Keynote Videos" size="large"/></a>
				</div> */}

			</div>
			<PopupOverlay
				isOpen={isVideoPopupOpen}
				onClose={() => closeVideoPopup()}
				contentClassName="bg-[#0A0B11] h-auto rounded-2xl my-10 md:my-16 py-8 px-3 md:px-8 relative w-[min(96vw,1100px)]"
			>
				<div className="w-full flex items-center justify-center">
					<div className="w-full aspect-video">
						{typeof isVideoPopupOpen === "string" &&
						isVideoPopupOpen.includes("youtube.com/embed/") ? (
							<iframe
								src={isVideoPopupOpen}
								title="Keynote speaker Dubai Dr. Jerome Joseph in action"
								className="h-full w-full rounded-lg"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								allowFullScreen
							/>
						) : (
							<video
								src={isVideoPopupOpen || undefined}
								controls
								autoPlay
								className="h-full w-full object-contain"
								preload="metadata"
								crossOrigin="anonymous"
							>
								<track kind="captions" src="" label="English" srcLang="en" default />
							</video>
						)}
					</div>
				</div>
			</PopupOverlay>
		</div>
	)
}

export default JeromeInAction