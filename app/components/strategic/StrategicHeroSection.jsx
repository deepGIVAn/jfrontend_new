// import React from 'react'
// import { AdvancedImage } from '@cloudinary/react';
// import { getCldImage } from '../../lib/cloud';
import { useState, lazy, Suspense } from 'react';
import { headingShadowSecondStyle } from '../../lib/utils';
import Button from '../Button';
// import SectionTitle from '../SectionTitle'

const ContactPopup = lazy(() => import('../ContactPopup'));

const StrategicHeroSection = () => {
  // const about_hero = getCldImage(`images/2_1_qq7jft`, 3000);
  // const personal_hero_mobile = getCldImage(`images/strategic_hero_mobile_yfetcj`, 1000);
  
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  return (
  <div className="h-[100vh] w-full bg-dark-100 relative !overflow-hidden">
    <img src="/svg/about_svg.svg" alt="Dr. Jerome Joseph - Strategic Advisory & Global Keynote Speaker Singapore" title="Dr. Jerome Joseph - Strategic Advisory & Global Keynote Speaker Singapore" className="absolute !z-10 w-[120vh] hidden xl:block" />
    <img src="/svg/about1.svg" alt="AI Innovation Speaker Singapore" title="AI Innovation Speaker Singapore" className="absolute !z-20 top-[9vh] w-[20%] hidden xl:block"  />
    <img src="/svg/about2.svg" alt="AI Leadership Training Singapore" title="AI Leadership Training Singapore" className="absolute !z-20 w-[15%] hidden xl:block" />
    <img src="/svg/about_vector1.svg" alt="Advanced AI Marketing Training" title="Advanced AI Marketing Training" className="absolute !z-20 w-[30%] hidden xl:block" />
    <img src="/svg/about_vector2.svg" alt="Top AI Keynote Speaker" title="Top AI Keynote Speaker" className="absolute !z-20 top-[9vh] w-[40%] hidden xl:block" />
  
    {/* <img src="/images/2_1_qq7jft.avif" alt="" className="absolute !z-0 !top-0 object-cover xl:object-cover !right-0  min-h-[90vh] max-h-[100vh] hidden md:block" /> */}
    <img src="/images/strategic_desktop.avif" alt="Dr. Jerome Joseph - Strategic Advisory for Brand Excellence & Marketing Keynote Speaker" title="Dr. Jerome Joseph - Strategic Advisory for Brand Excellence & Marketing Keynote Speaker" className="absolute !z-0 !top-0 object-cover xl:object-cover !right-0  min-h-[90vh] max-h-[100vh] hidden md:block" />
    <img src="/images/strategic_mobile.avif" alt="Corporate Trainer & Brand Management Course Singapore" title="Corporate Trainer & Brand Management Course Singapore" className="absolute !z-0 !top-0 object-cover xl:object-contain !right-0 min-h-[90vh] max-h-[100vh] md:hidden" />
  
    <img src="/svg/about_left_down.svg" alt="AI Keynote speaker in Dubai" title="AI Keynote speaker in Dubai" className="absolute !z-20 left-0 bottom-0 w-[90%] translate-y-[40%]" />
    <img src="/svg/about_right_down.svg" alt="Leadership Speaker Middle East" title="Leadership Speaker Middle East" className="absolute !z-20 xl:right-[-40rem] 2xl:right-[-40rem] bottom-0 w-[92%] h-auto translate-y-[50%]" />
    <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
      <div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
        <div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
          <h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-2xl"
            style={headingShadowSecondStyle}
          >
            Strategic Advisory for Brand Growth, AI Transformation, Sales and Culture
          </h1>
          <div className="text-sm md:text-xl text-white/60 font-normal">
            Accelerating Success Through Strategic Vision and <br/> Expertise.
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

export default StrategicHeroSection