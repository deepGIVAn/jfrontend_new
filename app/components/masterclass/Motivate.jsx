// import React from 'react'
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper"
import SectionTitle from "../SectionTitle"


const Motivate = () => {
  return (
    <div className="w-full bg-dark-100 text-white relative mt-[-4rem]">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[100px] pb-[80px]">
        <div className="">
          <SectionTitle
            text="Motivate. Strategize. Lead. Deliver. Dominate."
            className="uppercase text-white sf-inter-heading text-center text-5xl font-bold mb-4"
          />
          <div className="text-lg text-white/60 font-medium text-center mb-10">
            Dr. Jerome Joseph&apos;s Brand Transformation Model captures the journey from inspiration to action. It focuses on building cohesive strategies that empower individuals, energize teams, and deliver market success.
          </div>
        </div>
        <div className="py-[2rem] max-w-4xl m-auto relative z-[10]">
          <div className="flex mb-2.5 gap-2.5">
            <div className="md:col-span-6 !row-span-1">
              <AnimatedBorderWrapper>
                <img loading="lazy" decoding="async" src="/images/about_why_choose1.avif" alt="Motivation Drives Transformation - Dr. Jerome Joseph" className="w-full object-cover h-full" />
                <div className="absolute w-full h-full top-0 left-0 p-8 pe-24">
                  <div className="text-xl font-semibold mb-2">Motivation Drives Transformation</div>
                  <div className="opacity-60 text-sm">Inspiring individuals and teams to embrace change and take action.</div>
                </div>
              </AnimatedBorderWrapper>
            </div>

        <div className="relative md:col-span-4 row-span-1">
          <AnimatedBorderWrapper>
              <img loading="lazy" decoding="async" src="/images/about_why_choose2.png" alt="Brand Strategy Sets Direction - Dr. Jerome Joseph" className="w-full object-cover h-full" />
              <div className="absolute w-full h-full top-0 left-0 p-8 z-10">
                <div className="text-xl font-semibold mb-2">Brand Strategy Sets Direction</div>
                <div className="opacity-60 text-sm">Crafting clear, differentiated strategies to win in competitive markets.</div>
              </div>          
          </AnimatedBorderWrapper>
        </div>
            
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <AnimatedBorderWrapper>
            <div className="relative p-0 overflow-hidden rounded-2xl bg-gradient-to-r from-[#A6B2EB]/20 to-[#A6B2EB]/10">
              <img loading="lazy" decoding="async" src="/images/about_why_choose3.png" alt="Customer Experience, Sales and AI - Dr. Jerome Joseph" className="w-full object-cover h-full" />
              <div className="absolute w-full h-full top-0 left-0 p-8 pe-24">
                <div className="text-xl font-semibold mb-2">Customer Experience, Sales & AI Bring the Brand to Life</div>
                <div className="opacity-60 text-sm">Elevating customer interactions and leveraging technology to create unforgettable experiences.</div>
              </div>
            </div>
            </AnimatedBorderWrapper>
            <AnimatedBorderWrapper>
              <div className="p-0 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#A6B2EB]/4 to-[#A6B2EB]/10">
                <img loading="lazy" decoding="async" src="/images/motivate4.png" alt="Leadership and Personal Branding - Dr. Jerome Joseph" className="w-full object-cover h-full" />
                <div className="absolute w-full h-full top-0 left-0 p-8 pe-24">
                  <div className="text-xl font-medium mb-2">Leadership & Personal Branding Empowers Individuals</div>
                  <div className="opacity-60 max-w-sm text-sm">Equipping leaders and individuals to embody and drive the brand.</div>
                </div>
              </div>
            </AnimatedBorderWrapper>
          </div>
        </div>
      </div>
      <img loading="lazy" decoding="async" src="/images/choose_left.png" alt="" className="absolute left-0 top-[-10rem] z-[18]" />
      <img loading="lazy" decoding="async" src="/images/choose_right.png" alt="" className="absolute right-0 top-0 z-[18]" />
    </div>
  )
}

export default Motivate