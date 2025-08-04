// import React from 'react'

import { AVATAR_URL } from "../../env";
import Button from "../Button"
// import SectionTitle from "../SectionTitle"
import SectionTitleH4 from "../SectionTitleH4";

const Ready = () => {
  
  const handleBotNavigate = () => {
    window.location.href = AVATAR_URL;
  };
  
  return (
    <div className="w-full bg-dark-100 text-white relative">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto md:pt-[40px] pb-6 md:pb-0 px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <div className="max-w-4xl mx-auto">
            <SectionTitleH4
              text="Ready to Elevate Your Brand, Team, and Leadership?"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
            />
          </div>
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
            Start a conversation with my digital avatar to unlock tailored strategies and expert insights.
          </div>
        </div>
        <div className="flex justify-center">
          <Button text="Ask me anything" size="large" onClick={()=>handleBotNavigate()} />
        </div>
      </div>
    </div>
  )
}

export default Ready