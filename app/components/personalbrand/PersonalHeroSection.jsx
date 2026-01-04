// import React from 'react'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage} from "../../lib/cloud"
import { headingShadowStyle } from "../../lib/utils";

const PersonalHeroSection = () => {
  // const personal_hero = getCldImage(`images/3_zazyam`, 2500);
  // const personal_hero_mobile = getCldImage(`images/personal_branding_mobile_y2nbjz`, 2500);

  return (
  <div className="bg-dark-100 h-screen relative">
    <img src="/svg/about_svg.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute !z-10 w-[120vh] hidden xl:block" />
    <img src="/svg/about1.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute !z-20 top-[9vh] w-[20%] hidden md:block"  />
    <img src="/svg/about2.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute !z-20 w-[15%] hidden md:block" />
    <img src="/svg/about_vector1.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute !z-20 w-[30%] hidden md:block" />
    <img src="/svg/about_vector2.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute !z-20 top-[9vh] w-[40%] hidden md:block" />

    <div className="absolute !z-0 !top-0 !right-0 max-h-[90vh] w-auto">
      <div className="relative">
        <img src="/images/3_zazyam.avif" alt="Jerome Joseph - Personal Branding Coach Singapore" title="Jerome Joseph - Personal Branding Coach Singapore" className="min-h-[90vh] xl:min-h-[40vh] max-h-[97vh] relative w-full object-cover xl:right-[-10rem] hidden md:block" />
        <img src="/images/personal_branding_mobile_y2nbjz.avif" alt="Jerome Joseph - Personal Branding Coach Singapore" title="Jerome Joseph - Personal Branding Coach Singapore" className="min-h-[90vh] xl:min-h-[40vh] max-h-[97vh] relative w-full object-cover xl:right-[-10rem] md:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r z-10 from-dark-100 to-transparent hidden md:block"></div>
      </div>
    </div>
    <img src="/svg/about_left_down.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute !z-20 left-0 bottom-0 w-[90%] translate-y-[40%]" />
    <img src="/images/meeting_right_bottom.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className="absolute right-0 z-0 bottom-[2vh] translate-y-[50%]" />
    <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
          <div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
              <div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
                <h1 className="uppercase text-white sf-inter-heading text-3xl md:text-5xl font-bold md:leading-[56px]" style={headingShadowStyle}>
                  Personal Branding Coaching
                </h1>
                <div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
                  Empowering Leaders, Entrepreneurs, Executives, and Sales Professionals to Dominate the Digital Landscape with Proven Personal Branding Strategies.
                </div>
              </div>
          </div>
      </div>
  </div>
  )
}

export default PersonalHeroSection