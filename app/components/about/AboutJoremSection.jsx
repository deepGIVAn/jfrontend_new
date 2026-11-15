// import React from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage } from "../../lib/cloud"
import AnimatedText from "../common/AnimatedText"

// gsap.registerPlugin(ScrollTrigger);

const AboutJoremSection = () => {
  // const about_je = getCldImage('images/aboutjerome_ktckyv',2500);
  const para1 = [
    "Dr. Jerome Joseph ranks among the world's top thought leaders in branding, recognized as the No. 2 Global Brand Guru in 2020 and 2022. As a Hall of Fame speaker and best-selling author of 14 books, he brings over 30 years of expertise, having worked with over 1,000 brands, including Fortune 500 companies, across 41 countries. Dr. Jerome's journey from CEO of a publicly listed brand agency to global speaker has allowed him to impact over 1.2 million people with his unique insights focusing on Brand and looking at how that impacts Strategy, AI, Internal Branding, Sales/Marketing, Customer experience, and Leadership."
  ];

  return (
    <div className="w-full bg-dark-100 relative md:h-[44rem] overflow-hidden">
      {/* <img src="/images/ai_intro.png" alt="" className="absolute left-0 w-[52%] !max-w-[52%] hidden md:block" /> */}
      <img loading="lazy" decoding="async" src="/images/ai_left_top.svg" alt="" className="absolute left-0 w-[80%] h-auto top-0 translate-y-[-49%]" />
      <img loading="lazy" decoding="async" src="/images/ai_left_bottom.svg" alt="" className="absolute  left-0 w-[80%] h-auto bottom-0 translate-y-[45%]" />
      <img loading="lazy" decoding="async" src="/images/ai_right.svg" alt="" className="absolute  xl:right-[2%] w-[80%] h-auto top-0 translate-y-[-20%] block md:hidden" />
      <img loading="lazy" decoding="async" src="/images/aboutjerome_ktckyv.avif" alt="Dr. Jerome Joseph - Recognized #2 Global Brand Guru" title="Dr. Jerome Joseph - Recognized #2 Global Brand Guru" className="absolute !z-[15] left-0 !max-w-[52%] md:h-[90%] xl:h-auto object-cover hidden md:block" />
      <img loading="lazy" decoding="async" src="/images/aboutrec.svg" className="absolute !z-[18] right-[-10rem] xl:right-[-5rem] 2xl:right-[0rem] w-[110%] h-auto xl:-top-40 hidden md:block" alt="" />
      <img loading="lazy" decoding="async" src="/images/about_je.svg" className="absolute !z-[18] left-0 bottom-0 translate-y-[50%] hidden md:block" alt="" />
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] flex justify-between flex-col md:flex-row text-white">
          <div>
            <div className='relative block md:hidden'>
              <img loading="lazy" decoding="async" src="/images/aboutjerome_ktckyv.avif" alt="Dr. Jerome Joseph - Expert AI Keynote Speaker Singapore" title="Dr. Jerome Joseph - Expert AI Keynote Speaker Singapore" className="w-full" />
              <img loading="lazy" decoding="async" src="/svg/ecs_top.svg" alt="" className='absolute top-0 -translate-y-1/2' />
              <img loading="lazy" decoding="async" src="/svg/ecs_bottom.svg" alt="" className='absolute bottom-0 translate-y-1/2' />
              <img loading="lazy" decoding="async" src="/svg/ecs_left.svg" alt="" className='absolute left-0 -translate-y-1/2 -translate-x-1/3' />
              <img loading="lazy" decoding="async" src="/svg/ecs_right.svg" alt="" className='absolute right-0 -translate-y-1/2' />
            </div>
          </div>
          <div className="w-[100%] !text-justify md:w-[50%] mt-16 mb-8 md:mb-0 md:mt-40 px-4 xl:px-0">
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
  )
}

export default AboutJoremSection