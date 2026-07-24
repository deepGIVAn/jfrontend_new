// import React from 'react'
// import { getCldImage } from '../../lib/cloud'
// import { AdvancedImage } from '@cloudinary/react';
import { headingShadowSecondStyle } from '../../lib/utils';

const ContactHeroSection = () => {
    // const key_hero = getCldImage('images/keyhero_psssob', 2500);
    // const mobile_hero = getCldImage('images/contact_hero_mobile_buwxwr', 2500);
    // const keyheroleft = getCldImage('images/keyheroleft_jzvcxr', 6000);

    return (
        <div className='bg-dark-100 h-screen relative'>
        {/* <AdvancedImage cldImg={mobile_hero} loading="lazy" className="absolute !z-0 !top-0 !right-0 h-[90vh] object-cover md:hidden" />
        <AdvancedImage cldImg={key_hero} loading="lazy" className="absolute !z-0 !top-0 !right-0 h-[90vh] object-cover opacity-80 hidden md:block" /> */}
        <img src={"/images/contact_hero_mobile_buwxwr.avif"} alt="Dr. Jerome Joseph - Contact Dr. Jerome Joseph" title="Dr. Jerome Joseph - Contact Dr. Jerome Joseph" className="absolute !z-0 !top-0 !right-0 h-[90vh] object-cover md:hidden" />
        <img src={"/images/keyhero_psssob.avif"} alt="Dr. Jerome Joseph - Contact Dr. Jerome Joseph" title="Dr. Jerome Joseph - Contact Dr. Jerome Joseph" className="absolute !z-0 !top-0 !right-0 h-[90vh] object-cover opacity-80 hidden md:block" />
        <img src="/images/contact_hero_left.svg" alt="Contact Hero Decor" title="Contact Hero Decor" className='absolute right-0 bottom-0 z-10 md:translate-y-[44%]' />
        {/* <AdvancedImage cldImg={keyheroleft} className='absolute right-0 bottom-0 z-10 translate-y-[44%]' /> */}
        <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
          <div className="flex justify-between items-end md:items-center h-screen">
            <div className="flex flex-col gap-[16px] md:gap-8 px-4 xl:px-0 mb-12 md:mb-0">
              <h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold leading-none md:leading-[42px] max-w-4xl"
                style={headingShadowSecondStyle}
              >
                Book Dr. Jerome Joseph for Keynotes, Masterclasses and Strategic Advisory
              </h1>
              <div className="text-sm md:text-xl text-white/60 font-normal max-w-[40rem]">
                Let&apos;s Collaborate to Inspire, Transform, and Elevate Your Event, Organisation or Team.
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default ContactHeroSection