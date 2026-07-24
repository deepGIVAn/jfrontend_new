// import React from 'react'
import { headingShadowSecondStyle } from '../../lib/utils';

export default function VlogHeroSection() {
  return (
    <div className='bg-dark-100 h-screen relative'>
      <img src="/svg/vlog_top.svg" loading="lazy" className="absolute top-0 !w-full" alt="Dr. Jerome Joseph Vlog Hero Decor" title="Dr. Jerome Joseph Vlog Hero Decor" />
      <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
        <div className="flex lg:flex-row flex-col-reverse justify-between items-end md:items-center h-screen">
          <div className="flex flex-col gap-[16px] md:gap-8 px-4 xl:px-0 mb-12 lg:mb-0">
            <h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-2xl"
              style={headingShadowSecondStyle}
            >
              AI Keynote Videos, Branding Talks and Business Insights
            </h1>
            <div className="text-sm md:text-xl text-white/60 font-normal max-w-[35rem]">
              Dr. Jerome Joseph&apos;s vlogs offer a dynamic and insightful window into the world of branding and customer experience. Through these video series, Dr. Joseph shares his vast global experiences, providing practical branding strategies.
            </div>
          </div>
          <div className="mt-52 lg:mt-0 w-full lg:w-auto flex justify-center lg:justify-end">
            <div className="relative overflow-hidden rounded-xl">
              <iframe className='hidden md:block' width="537.6" height="302.4" src="https://www.youtube.com/embed/V0JsPXl2Jvs?si=wJiIJf0Oeeb3kp_t" title="Dr. Jerome Joseph SHOWREEL 2023" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
              <iframe className='md:hidden' width="336" height="189" src="https://www.youtube.com/embed/V0JsPXl2Jvs?si=wJiIJf0Oeeb3kp_t" title="Dr. Jerome Joseph SHOWREEL 2023" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
