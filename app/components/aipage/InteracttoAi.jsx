// import React from 'react'

// import { IconPlayerPlayFilled } from "@tabler/icons-react"
import AnimatedTitle from "../AnimatedTitle"
import SectionTitle from "../SectionTitle"
import Button from "../Button"
import { AVATAR_URL } from "../../env";

const InteracttoAi = () => {
  const handleBotNavigate = () => {
    window.location.href = AVATAR_URL;
  };
  
  return (
    <div className="w-full bg-dark-100 text-white relative">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[70px] px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <SectionTitle
            text="MEET Dr. Jerome'S AI TWIN"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
          />
          <AnimatedTitle
            title="Ask questions. Get insights. Explore branding like never before."
            containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
          />
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
            Dr. Jerome&apos;s strategic advisory process is designed for precision and impact:
          </div>
        </div>
        <div className="overflow-hidden rounded-xl md:rounded-3xl p-1.5 md:p-2.5 relative max-w-5xl 2xl:max-w-7xl m-auto">
          <img loading="lazy" decoding="async" src="/images/jerome_animation.avif" alt="AI Keynote Speaker Singapore - Dr. Jerome Joseph AI Twin" title="AI Keynote Speaker Singapore - Dr. Jerome Joseph AI Twin" className="w-full h-full object-cover m-auto rounded-lg md:rounded-2xl opacity-80" />
          <div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
            <Button text="Ask Me Anything" size="large" onClick={()=>handleBotNavigate()} />
           {/* <div className="rounded-full bg-white p-4 md:p-6">
             <IconPlayerPlayFilled className="text-black hidden md:block" size={32}/>
             <IconPlayerPlayFilled className="text-black block md:hidden" size={20}/>
           </div> */}
          </div>
       </div>
      </div>
    </div>
  )
}

export default InteracttoAi