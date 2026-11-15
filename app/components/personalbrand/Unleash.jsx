// import React from 'react'
import { IconPlayerPlayFilled } from "@tabler/icons-react"
import AnimatedTitle from "../AnimatedTitle"
import SectionTitle from "../SectionTitle"
import { useState } from "react";
import PopupOverlay from "../common/PopupOverlay";

const Unleash = () => {
	const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);

	const closeVideoPopup = () => {
		setIsVideoPopupOpen(false);
	}

	const openPopup = (link) => {
		setIsVideoPopupOpen(link);
	}

	return (
		<div className="w-full bg-dark-100 text-white relative">
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto py-[20px] md:py-[70px] pb-[40px] px-4 xl:px-0">
				<div className="">
					<SectionTitle
						text="Unleash the Power of Your Personal Brand"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="See real transformation through expert coaching. Watch the journey in this video"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl mb-6 md:mb-10 leading-none"
					/>
				</div>
				<div className="overflow-hidden rounded-xl md:rounded-3xl bg-white/20 p-1.5 md:p-2.5 relative max-w-5xl 2xl:max-w-6xl m-auto z-[5]">
					<img loading="lazy" decoding="async" src="/images/jerome_action_one_updated.jpg" alt="Dr. Jerome Joseph - Personal Branding Video Highlight" title="Dr. Jerome Joseph - Personal Branding Video Highlight" className="w-full h-full object-cover m-auto rounded-lg md:rounded-2xl opacity-80" />
					<div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
						<button 
							className="rounded-full bg-white hover:bg-[#f1f1f1] p-4 md:p-6" 
							onClick={()=>openPopup('/media/build-a-powerful-personal-brand-today-personal-brand-coaching-with-dr-jerome-joseph.mp4')}
						>
							<IconPlayerPlayFilled className="text-black hidden md:block" size={32}/>
							<IconPlayerPlayFilled className="text-black block md:hidden" size={20}/>
						</button>
					</div>
				</div>
			</div>
			<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
				<div className="w-full p-2 pb-0 flex items-center justify-center">
						<div className="max-w-4xl aspect-video">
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
						</div>
					</div>
			</PopupOverlay>
		</div>
	)
}

export default Unleash