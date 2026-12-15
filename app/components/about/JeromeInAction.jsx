import { IconPlayerPlayFilled } from "@tabler/icons-react"
// import SectionTitle from "../SectionTitle"
import BorderWrapper from "../common/BorderWrapper"
import Button from "../Button"
import PopupOverlay from "../common/PopupOverlay"
import { useState } from "react"
import SectionTitle from "../SectionTitle"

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
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[0px] md:pt-[40px] pb-[40px] md:pb-[40px] ">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
					<SectionTitle
						text="WATCH Dr. Jerome Joseph IN ACTION"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Experience the energy, expertise, and impact of Dr. Jerome Joseph live. Check out his Showreel to see him in action as he transforms brands, inspires teams, and delivers compelling insights that shape the future of branding.
					</div>
				</div>
				<div className="pt-[1rem] md:pt-[2rem] px-4 xl:px-0">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
						<BorderWrapper>
							<img loading="lazy" decoding="async" src="/images/ai-training/youtube-xB7gQ0tNQEo.jpg" alt="Dr. Jerome Joseph Showreel - #2 Global Brand Guru and Hall of Fame Speaker" title="Dr. Jerome Joseph Showreel - #2 Global Brand Guru and Hall of Fame Speaker" className="h-full w-full rounded-lg md:rounded-xl object-cover" />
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
									<img loading="lazy" decoding="async" src="/images/reels/tesla_car.jpg" alt="Dr. Jerome Joseph - AI Strategy and Digital Branding Insights" title="Dr. Jerome Joseph - AI Strategy and Digital Branding Insights" className="h-full w-full rounded-lg md:rounded-xl object-cover" />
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
									<img loading="lazy" decoding="async" src="/images/reels/future_self.jpg" alt="Dr. Jerome Joseph - Personal Branding Coaching and Workshops" title="Dr. Jerome Joseph - Personal Branding Coaching and Workshops" className="h-full w-full rounded-lg md:rounded-xl object-cover" />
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
									<img loading="lazy" decoding="async" src="/images/reels/disney_story.jpg" alt="Dr. Jerome Joseph - Master Storytelling and Brand Strategy" title="Dr. Jerome Joseph - Master Storytelling and Brand Strategy" className="h-full w-full rounded-lg md:rounded-xl object-cover" />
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
									<img loading="lazy" decoding="async" src="/images/reels/chatgpt_wife.jpg" alt="Dr. Jerome Joseph - Leading AI Innovation and Branding Speaker" title="Dr. Jerome Joseph - Leading AI Innovation and Branding Speaker" className="h-full w-full rounded-lg md:rounded-xl object-cover" />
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
				<div className="flex justify-center flex-col items-center mt-7 md:mt-14">
					<a href="https://www.youtube.com/playlist?list=PLZbtv29YLddIiVC3FHTP0qFFxk9N5An7h" rel="noreferrer" target="_blank"><Button text="See More Workshop and Keynote Videos" size="large"/></a>
				</div>

			</div>
			<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
				<div className="w-full p-1 flex items-center justify-center">
						<div className="max-w-4xl aspect-video w-[90vw] md:w-[80vw]">
							{typeof isVideoPopupOpen === "string" && isVideoPopupOpen.includes("youtube.com/embed/") ? (
								<iframe
									src={isVideoPopupOpen}
									title="Dr. Jerome Joseph Showreel"
									className="h-full w-full rounded-lg"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									allowFullScreen
								/>
							) : (
								<video
									src={isVideoPopupOpen}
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