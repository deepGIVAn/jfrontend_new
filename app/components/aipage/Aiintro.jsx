// import React from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AnimatedText from "../common/AnimatedText"

// gsap.registerPlugin(ScrollTrigger);

const Aiintro = () => {
  const para1 = [
    "Dive into the world of transformative branding and leadership with my AI-powered digital avatar. Bringing together decades of expertise and actionable strategies, this tool is designed to help you elevate your brand, empower your team, and create unforgettable customer experiences. Whether you're focusing on internal branding, crafting a compelling customer journey, or building a standout personal brand, my avatar is here to guide you—anytime, anywhere."
  ];

  return (
    <div className="w-full bg-dark-100 relative md:h-[44rem]">
      <img loading="lazy" decoding="async" src="/images/ai_intro.png" alt="AI Twin Avatar - Dr. Jerome Joseph" title="AI Twin Avatar - Dr. Jerome Joseph" className="absolute left-0 w-[52%] !max-w-[52%] hidden md:block" />
      <img loading="lazy" decoding="async" src="/images/ai_left_top.svg" alt="" className="absolute left-0 w-[80%] h-auto top-0 translate-y-[-49%]" />
      <img loading="lazy" decoding="async" src="/images/ai_left_bottom.svg" alt="" className="absolute  left-0 w-[80%] h-auto bottom-0 translate-y-[45%]" />
      <img loading="lazy" decoding="async" src="/images/ai_right.svg" alt="" className="absolute  right-[2%] w-[80%] h-auto top-0 translate-y-[-20%]" />
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] flex justify-between flex-col md:flex-row text-white">
          <div className=''>
            <div className='relative block md:hidden'>
              <img loading="lazy" decoding="async" src="/images/ai_intro.png" alt="AI Twin Avatar - Dr. Jerome Joseph" title="AI Twin Avatar - Dr. Jerome Joseph" className='w-full' />
              <img loading="lazy" decoding="async" src="/svg/ecs_top.svg" alt="" className='absolute top-0 -translate-y-1/2' />
              <img loading="lazy" decoding="async" src="/svg/ecs_bottom.svg" alt="" className='absolute bottom-0 translate-y-1/2' />
              <img loading="lazy" decoding="async" src="/svg/ecs_left.svg" alt="" className='absolute left-0 -translate-y-1/2' />
              <img loading="lazy" decoding="async" src="/svg/ecs_right.svg" alt="" className='absolute right-0 -translate-y-1/2' />
            </div>
          </div>
          <div className="w-[100%] !text-justify md:w-[50%] mt-16 mb-16 md:mb-0 px-4 xl:px-0">
            {para1.map((line, index)=>(
              <AnimatedText
                key={`para1${index}`}
                text={line}
                className="text-md leading-5 md:leading-8 md:text-[1.3rem] font-medium"
              />
            ))}
          </div>
      </div>
    </div>
  )
}

export default Aiintro