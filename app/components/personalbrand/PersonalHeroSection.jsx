// import React from 'react'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage} from "../../lib/cloud"
import { useState, lazy, Suspense } from 'react';
import { headingShadowStyle } from "../../lib/utils";
import Button from '../Button';

const ContactPopup = lazy(() => import('../ContactPopup'));

const PersonalHeroSection = () => {
  // const personal_hero = getCldImage(`images/3_zazyam`, 2500);
  // const personal_hero_mobile = getCldImage(`images/personal_branding_mobile_y2nbjz`, 2500);

  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  return (
  <div className="bg-dark-100 h-screen relative">
    <img src="/svg/about_svg.svg" alt="Personal Branding Coaching & Brand Management Course Singapore" title="Personal Branding Coaching & Brand Management Course Singapore" className="absolute !z-10 w-[120vh] hidden xl:block" />
    <img src="/svg/about1.svg" alt="Best Keynote Speaker for Personal Branding" title="Best Keynote Speaker for Personal Branding" className="absolute !z-20 top-[9vh] w-[20%] hidden md:block"  />
    <img src="/svg/about2.svg" alt="Personal Brand Training Singapore" title="Personal Brand Training Singapore" className="absolute !z-20 w-[15%] hidden md:block" />
    <img src="/svg/about_vector1.svg" alt="Keynote Speaker Personal Branding" title="Keynote Speaker Personal Branding" className="absolute !z-20 w-[30%] hidden md:block" />
    <img src="/svg/about_vector2.svg" alt="Personal Branding Speaker Singapore" title="Personal Branding Speaker Singapore" className="absolute !z-20 top-[9vh] w-[40%] hidden md:block" />

    <div className="absolute !z-0 !top-0 !right-0 w-full md:w-auto max-h-[100vh] md:max-h-[90vh]">
      <div className="relative w-full h-full">
        <img src="/images/3_zazyam.avif" alt="Dr. Jerome Joseph - Personal Branding Coach Singapore & Branding Courses Online" title="Dr. Jerome Joseph - Personal Branding Coach Singapore & Branding Courses Online" className="min-h-[90vh] xl:min-h-[40vh] max-h-[97vh] relative w-full object-cover xl:right-[-10rem] hidden md:block" />
        <img src="/images/personal_branding_mobile_y2nbjz.avif" alt="Dr. Jerome Joseph - Personal Brand Coaching Singapore" title="Dr. Jerome Joseph - Personal Brand Coaching Singapore" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover object-top md:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r z-10 from-dark-100 to-transparent hidden md:block"></div>
        <div className="absolute inset-0 bg-gradient-to-t z-10 from-dark-100 via-transparent to-transparent block md:hidden"></div>
      </div>
    </div>
    <img src="/svg/about_left_down.svg" alt="AI in Branding Singapore" title="AI in Branding Singapore" className="absolute !z-20 left-0 bottom-0 w-[90%] translate-y-[40%]" />
    <img src="/images/meeting_right_bottom.svg" alt="Personal Branding Coaching Singapore" title="Personal Branding Coaching Singapore" className="absolute right-0 z-0 bottom-[2vh] translate-y-[50%]" />
    <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
          <div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
              <div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
                <h1 className="uppercase sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-3xl" style={headingShadowStyle}>
                  Personal Branding Coach for Executives, Leaders and Sales Professionals
                </h1>
                <div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
                  Empowering Leaders, Entrepreneurs, Executives, and Sales Professionals to Dominate the Digital Landscape with Proven Personal Branding Strategies.
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    text="Schedule a consultation"
                    size="large"
                    onClick={() => setIsContactPopupOpen(true)}
                  />
                </div>
              </div>
          </div>
      </div>

    {isContactPopupOpen && (
      <Suspense fallback={null}>
        <ContactPopup isOpen={isContactPopupOpen} onClose={() => setIsContactPopupOpen(false)} />
      </Suspense>
    )}
  </div>
  )
}

export default PersonalHeroSection