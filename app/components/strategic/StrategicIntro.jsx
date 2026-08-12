// import React from 'react'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage } from "../../lib/cloud"
import { headingShadowSecondStyle } from '../../lib/utils';
import AnimatedText from '../common/AnimatedText'

const StrategicIntro = () => {
  // const about_je = getCldImage('images/aboutjerome_ktckyv',2500);
  const lines = [
    "In today's fast-moving business world, the right partner makes all the difference. Dr. Jerome Joseph brings 30 years of experience, helping 1,000+ brands across 40 countries grow. As a former CEO, he understands real-world challenges firsthand. From branding to cultural transformation, his insights help businesses find clarity and seize opportunities. A trusted advisor to top leaders, he crafts strategies that align vision, culture, and performance. His guidance isn’t theory—it's real, results-driven, and built on experience. With Dr. Jerome, businesses don’t just get advice—they get a roadmap to success."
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
          For brands serious about scaling, standing out, and dominating their space.
        </h2>
      </div>
      <div className="w-full relative md:h-[44rem] bg-dark-100 overflow-hidden">
        <img src="/images/startegic_intro_image.avif" alt="Dr. Jerome Joseph - Trusted Strategic Advisor and Global Brand Expert" title="Dr. Jerome Joseph - Trusted Strategic Advisor and Global Brand Expert" className="absolute left-0 w-[52%] !max-w-[52%] xl:w-[46%] z-[10] md:min-h-[30rem] max-h-[44rem] xl:h-auto object-cover hidden md:block" />
        <img src="/images/ai_left_top.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className="absolute  left-0 w-[80%] h-auto top-0 translate-y-[-80%] z-[11] hidden md:block" />
        <img src="/images/ai_left_bottom.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className="absolute  left-0 w-[80%] h-auto bottom-40 xl:bottom-0 translate-y-[45%] z-[11] hidden md:block" />
        <img src="/images/ai_right.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className="absolute  right-[2%] w-[80%] h-[64rem] top-0 translate-y-[-20%] z-[11] hidden md:block" />
        <img src="/images/master_intro_right.png" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className="absolute right-0 top-[-20rem] z-[11] hidden xl:block" />
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto h-auto xl:h-full relative z-[20] flex justify-between flex-col md:flex-row text-white">
            <div>
              <div className='relative block md:hidden'>
                <img src="/images/startegic_intro_image.avif" alt="Dr. Jerome Joseph - Trusted Strategic Advisor and Global Brand Expert" title="Dr. Jerome Joseph - Trusted Strategic Advisor and Global Brand Expert" className='w-full' />
                <img src="/svg/ecs_top.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className='absolute top-0 -translate-y-1/2' />
                <img src="/svg/ecs_bottom.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className='absolute bottom-0 translate-y-1/2' />
                <img src="/svg/ecs_left.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className='absolute left-0 -translate-y-1/2 -translate-x-1/3' />
                <img src="/svg/ecs_right.svg" alt="Strategic Advisory Intro Decor" title="Strategic Advisory Intro Decor" className='absolute right-0 -translate-y-1/2' />
              </div>
            </div>
            <div className="w-[100%] !text-justify md:w-[50%] mt-16 md:mt-40 mb-8 md:mb-0 px-4 xl:px-0">
              {lines.map((line, index)=>(
                <AnimatedText
                  key={`lines23_${index}`}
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

export default StrategicIntro