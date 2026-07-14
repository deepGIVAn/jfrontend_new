// import React, { useEffect, useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage} from "../../lib/cloud"
import { headingShadowSecondStyle } from "../../lib/utils";
import AnimatedText from "../common/AnimatedText"

// gsap.registerPlugin(ScrollTrigger);

const PersonalIntro = () => {
  // const about_je = getCldImage('images/aboutjerome_ktckyv',2500);
  const para1 = [
    "In today's fast-paced, digital-first business landscape, a strong personal brand isn't just an asset—it's a necessity. Personal branding isn't about who you are; it's about how the world perceives you. Dr. Jerome Joseph, ranked #2 Global Brand Thought Leader, brings 30 years of experience working with over 1,000 brands across 40 countries. The first Asian to author a book on personal branding in 2007 (Turn Me ON), Dr. Jerome is also the author of the groundbreaking Personal Branding in the Age of AI. His programs have reached over 1.2 million participants globally and have empowered 300+ executives, CEOs, entrepreneurs, and sales professionals to achieve transformative success through 1 on 1 Coaching."
  ];
  const isVisible = true; 

  return (
    <div className="">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] px-4 xl:px-0">
        <h2
          className="max-w-6xl m-auto heading-class text-center mb-20 uppercase text-2xl md:text-3xl 2xl:text-4xl sf-inter-heading font-bold text-white pt-2"
          style={{
            ...headingShadowSecondStyle,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
            transition: 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s',
          }}
          id="business_exellence_second"
        >
          You are the brand. Let&apos;s make it powerful, visible, and unforgettable.
        </h2>
      </div>
      <div className="w-full bg-dark-100 relative xl:h-[44rem] overflow-hidden">
        <img src="/images/aboutjerome_ktckyv.avif" alt="Dr. Jerome Joseph - Expert Personal Branding Coach" title="Dr. Jerome Joseph - Expert Personal Branding Coach" className="absolute !z-[15] left-0 !max-w-[52%] h-[44rem] object-cover hidden md:block" />
        <img src="/images/aboutrec.svg" className="absolute !z-[18] left-[4rem] w-[110%] h-auto -top-36 hidden md:block" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" />
        <img src="/images/about_je.svg" className="absolute !z-[18] left-0 bottom-0 translate-y-[50%] hidden md:block" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" />
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto h-auto xl:h-full relative z-[20] flex justify-between items-center flex-col md:flex-row text-white">
            <div>
              <div className='relative block md:hidden'>
                <img src="/images/aboutjerome_ktckyv.avif" alt="Dr. Jerome Joseph - Expert Personal Branding Coach" title="Dr. Jerome Joseph - Expert Personal Branding Coach" className="w-full" />
                <img src="/svg/ecs_top.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className='absolute top-0 -translate-y-1/2' />
                <img src="/svg/ecs_bottom.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className='absolute bottom-0 translate-y-1/2' />
                <img src="/svg/ecs_left.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className='absolute left-0 -translate-y-1/2 -translate-x-1/3' />
                <img src="/svg/ecs_right.svg" alt="Personal Brand Coaching Decor" title="Personal Brand Coaching Decor" className='absolute right-0 -translate-y-1/2' />
              </div>
            </div>
            <div className="w-[100%] !text-justify md:w-[50%] mt-16 md:mt-40 mb-16 xl:mb-auto px-4 xl:px-0">
              {para1.map((line, index)=>(
                <AnimatedText
                  key={`para1${index}`}
                  text={line}
                  className="text-md leading-5 xl:leading-8 xl:text-[1.3rem] font-medium"
                />
              ))}
            </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalIntro