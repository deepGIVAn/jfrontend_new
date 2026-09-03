// import React from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { headingShadowSecondStyle } from "../../lib/utils";
import AnimatedText from "../common/AnimatedText"
import { Link } from "@remix-run/react";

// gsap.registerPlugin(ScrollTrigger);

const KeyIntro = () => {
  const para1 = [
    "Experience the power of a transformative keynote with Dr. Jerome Joseph, the award-winning brand strategist who has guided over 1,000 brands globally. Known for his engaging storytelling and actionable insights, Jerome's keynotes connect deeply with audiences, energizing them to take action. Whether you're looking to enhance brand strategy, embrace AI, or build an unforgettable customer experience, these sessions are crafted to spark new perspectives and deliver measurable impact."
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
          A keynote should do more than inspire—it should ignite action.
        </h2>
      </div>
      <div className="w-full relative md:h-[44rem] bg-dark-100">
        <img src="/images/key_intro.png" alt="Dr. Jerome Joseph - Best Corporate Trainer Singapore Engaging Keynotes" title="Dr. Jerome Joseph - Best Corporate Trainer Singapore Engaging Keynotes" className="absolute  left-0 w-[58%] xl:w-[46%] md:h-[70%] xl:h-auto object-cover hidden md:block" />
        <img src="/images/key_intro_left_up.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className="absolute left-0 top-0 translate-y-[-50%] hidden md:block" />
        <img src="/images/key_intro_left_down.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className="absolute left-0 bottom-40 xl:bottom-0 translate-y-[38%] w-[80%] hidden md:block" />
        <img src="/images/key_intro_right.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className="absolute  xl:right-[-10rem] top-[-12rem] min-w-[110%] hidden md:block" />
        <img src="/images/key_intro_star.png" alt="Keynote Intro Decor Star" title="Keynote Intro Decor Star" className="absolute right-0 top-[-24rem] z-[15] hidden md:block" />
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto h-full relative z-[20] flex justify-between flex-col md:flex-row text-white">
            <div>
              <div className='relative block md:hidden'>
                <img src="/images/key_intro.png" alt="Dr. Jerome Joseph - AI Keynote Speaker Singapore" title="Dr. Jerome Joseph - AI Keynote Speaker Singapore" className='w-full' />
                <img src="/svg/ecs_top.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className='absolute top-0 -translate-y-1/2' />
                <img src="/svg/ecs_bottom.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className='absolute bottom-0 translate-y-1/2' />
                <img src="/svg/ecs_left.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className='absolute left-0 -translate-y-1/2 -translate-x-1/3' />
                <img src="/svg/ecs_right.svg" alt="Keynote Intro Decor" title="Keynote Intro Decor" className='absolute right-0 -translate-y-1/2' />
              </div>
            </div>
            <div className="w-[100%] !text-justify md:w-[50%] mt-16 md:mt-40 mb-8 md:mb-0 px-4 xl:px-0">
              {para1.map((line, index)=>(
                <AnimatedText
                  key={`para1${index}`}
                  text={line}
                  className="text-md leading-5 xl:leading-8 xl:text-[1.3rem] font-medium"
                />
              ))}
              <p className="text-md leading-5 xl:leading-8 xl:text-[1.3rem] font-medium mt-6">
                For corporate events and conferences in Singapore, see his{" "}
                <Link to="/keynote-speaker-singapore" prefetch="intent" className="underline underline-offset-2 text-white">
                  keynote speaker in Singapore
                </Link>{" "}
                page.
              </p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default KeyIntro