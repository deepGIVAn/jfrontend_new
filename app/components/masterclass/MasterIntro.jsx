// import React from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { headingShadowSecondStyle } from "../../lib/utils";
import AnimatedText from "../common/AnimatedText"

// gsap.registerPlugin(ScrollTrigger);

const MasterIntro = () => {
  const para1 = [
    "Take your organization to the next level with Dr. Jerome Joseph's immersive masterclasses. These high-impact sessions are designed to go beyond inspiration—equipping you and your team with the tools, strategies, and frameworks to implement real change. Whether it's a half-day boost or a multi-day deep dive, each masterclass is tailored to create lasting transformation.From branding and leadership to AI and customer experience, Dr. Jerome combines his 30 years of expertise with hands-on activities to deliver results that matter. Elevate your team, empower your leaders, and ignite innovation with these dynamic workshops."];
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
          Hands-on. High-impact. Designed for those who are serious about growth.
        </h2>
      </div>
      <div className="w-full relative md:h-[44rem]  bg-dark-100 overflow-hidden">
        <img src="/images/ai_intro.png" alt="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" title="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" className="absolute left-0 w-[52%] !max-w-[52%] xl:w-[46%]  z-0 md:h-[70%] xl:h-auto object-cover hidden md:block" />
        <img src="/images/ai_left_top.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className="absolute  left-0 w-[80%] h-auto top-0 translate-y-[-50%] hidden md:block" />
        <img src="/images/ai_left_bottom.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className="absolute  left-0 w-[80%] h-auto bottom-40 xl:bottom-0 translate-y-[45%] hidden md:block" />
        <img src="/images/master_right.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className="absolute  right-[2%] w-[80%] h-auto top-0 translate-y-[-20%] hidden md:block" />
        {/* <img src="/images/master_intro_right.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className="absolute right-0 top-[-20rem] z-10 hidden md:block" /> */}
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto h-auto xl:h-full relative z-[20] flex justify-between flex-col md:flex-row text-white">
            <div>
              <div className='relative block md:hidden'>
                  <img src="/images/ai_intro.png" alt="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" title="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" className='w-full' />
                  <img src="/svg/ecs_top.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className='absolute top-0 -translate-y-1/2' />
                  <img src="/svg/ecs_bottom.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className='absolute bottom-0 translate-y-1/2' />
                  <img src="/svg/ecs_left.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className='absolute left-0 -translate-y-1/2 -translate-x-1/3' />
                  <img src="/svg/ecs_right.svg" alt="Masterclass Intro Decor" title="Masterclass Intro Decor" className='absolute right-0 -translate-y-1/2' />
                </div>
              </div>
            <div className="w-[100%] !text-justify md:w-[50%] mt-16 md:mt-40 px-4 xl:px-0">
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

export default MasterIntro