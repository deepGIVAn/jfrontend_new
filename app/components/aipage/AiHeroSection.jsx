// import React from 'react'
// import { AdvancedImage } from "@cloudinary/react";
// import { getCldImage } from "../../lib/cloud";
import { AVATAR_URL } from "../../env";
import { headingShadowSecondStyle } from "../../lib/utils"
import Button from "../Button";

const AiHeroSection = () => {
  // const ai_hero = getCldImage('images/ai_hero_image_mobile_igkknr', 2500);

  return (
    <div className="bg-dark-100 h-screen relative">
        <div className="absolute !z-0 !top-0 !right-0 min-h-[80vh] w-auto">
          <div className="!relative">
            <img src="/images/ai_hero_image_mobile_igkknr.avif" alt="AI Keynote Speaker Dr. Jerome Joseph Digital Avatar" title="AI Keynote Speaker Dr. Jerome Joseph Digital Avatar" className="min-h-[60vh] object-cover md:min-h-[80vh] md:hidden" />
            <img src="/images/ai_hero_image.avif" alt="AI Keynote Speaker Dr. Jerome Joseph Digital Avatar" title="AI Keynote Speaker Dr. Jerome Joseph Digital Avatar" className="min-h-[60vh] object-cover md:min-h-[80vh] hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-r z-10 from-dark-100 to-transparent hidden md:block"></div>
            <div className="absolute top-[40vh] inset-0 bg-gradient-to-t z-10 from-dark-100 to-transparent block md:hidden h-[20vh]"></div>
          </div>
        </div>
      <img src="/images/ai_left_hero.svg" alt="Dr. Jerome Joseph AI Strategy" title="Dr. Jerome Joseph AI Strategy" className="absolute right-0 z-0 bottom-0 translate-y-[36%]" />
      <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
        <div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
            <div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
              <h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-2xl"
                style={headingShadowSecondStyle}
              >
                Meet Dr. Jerome Joseph's AI Twin for Brand, AI, Sales and Leadership Insights
              </h1>
              <div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
              Explore Proven Frameworks and Insights with My Digital Avatar.
              </div>
						<div>
							<a href={AVATAR_URL}>
								<Button text="Talk to Dr. Jerome Joseph AI TWIN" size="large" />
							</a>
						</div>
            </div>
          </div>
      </div>
    </div>
  )
}

export default AiHeroSection