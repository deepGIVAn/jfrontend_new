// import React from 'react'
// import { getCldImage } from '../../lib/cloud'
// import { AdvancedImage } from '@cloudinary/react';
import { useState, lazy, Suspense } from 'react';
import { headingShadowSecondStyle } from '../../lib/utils';
// import { Link } from '@remix-run/react';
import Button from '../Button';
import { useLenis } from '../LenisProvider';
// import { Routespath } from '../../lib/routes';

const ContactPopup = lazy(() => import('../ContactPopup'));

const KeyHeroSection = () => {
  // const key_hero = getCldImage('images/keynotes_hero_section_11zon_bd57kk', 2500);
  // const key_hero_mobile = getCldImage('images/keynotes_hero_mobile_hmghus', 1000);

  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const lenis = useLenis();

  const handleExploreClick = () => {
    setTimeout(() => {
      const element = document.getElementById('keynotes_series') || document.getElementById('key-transformation');
      if (element) {
        if (lenis?.current) {
          lenis.current.scrollTo(element, { offset: -110, duration: 1.5 });
        } else {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 100);
  };

  return (
    <div className='bg-dark-100 h-screen relative'>
			<div className="absolute !z-0 !top-0 !right-0 max-h-[90vh] w-auto">
				<div className="relative">
          <img src="/images/keynotes_hero_section_11zon_bd57kk.avif" alt="Keynote Speaker Singapore Dr. Jerome Joseph" title="Keynote Speaker Singapore Dr. Jerome Joseph" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover hidden md:block" />
          <img src="/images/keynotes_hero_mobile_hmghus.avif" alt="Keynote Speaker Singapore Dr. Jerome Joseph" title="Keynote Speaker Singapore Dr. Jerome Joseph" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover md:hidden" />
					<div className="absolute inset-0 bg-gradient-to-t z-10 from-dark-100 via-transparent to-transparent block md:hidden"></div>
				</div>
			</div>

    
      {/* <AdvancedImage cldImg={key_hero} loading="lazy" className="absolute !z-0 !top-0 !right-0 max-h-[100vh] opacity-100" /> */}
      {/* <div className='absolute inset-0 z-1 left-0 w-full'
        style={{
          background: 'linear-gradient(to right, #0a0b11 0%, #0a0b11 40%, transparent 100%)',
        }}
      ></div> */}
      <img src="/images/keyheroleft.svg" className='absolute right-0 bottom-0 z-10 translate-y-[44%]' alt="Dr. Jerome Joseph Keynote Speaker Decor" title="Dr. Jerome Joseph Keynote Speaker Decor" />
      <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
        <div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
          <div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
            <h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-3xl "
              style={headingShadowSecondStyle}
            >
              Global Keynote Speaker on AI, Branding, Sales and Culture Transformation
            </h1>
            <div className="text-sm md:text-xl text-white/60 font-normal max-w-[40rem]">
              Inspiring, Engaging, and Transformative Insights to Shape Your Brand&apos;s Future
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                text="Explore Program"
                size="large"
                onClick={handleExploreClick}
              />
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

export default KeyHeroSection