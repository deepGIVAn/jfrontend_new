// import React from 'react'

import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper"
import SectionTitle from "../SectionTitle"

const WhyChoose = () => {
  return (
    <div className="w-full bg-dark-100 text-white relative mt-[-4rem] z-[10]">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px]">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
          <SectionTitle
            text="Why choose  Dr. Jerome Joseph?"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
          />
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-8">
            Dr. Jerome&apos;s mission is to cultivate brand champions, transform brand experiences, and drive sustainable growth for a lasting legacy.
          </div>
        </div>
        <div className="py-[1rem] md:py-[2rem] max-w-4xl m-auto px-4 xl:px-0">
          <div className="flex flex-col md:flex-row mb-2.5 gap-2.5">
            <div className="md:col-span-6 md:!row-span-1 ">
              <AnimatedBorderWrapper>
                <img loading="lazy" decoding="async" src="/images/about_why_choose1.avif" alt="Global Impact - Keynote speaker asia and branding singapore" title="Global Impact - Keynote speaker asia and branding singapore" className="w-full max-w-[716px] object-cover h-full aspect-square md:aspect-auto" />
                <div className="absolute w-full h-full top-0 left-0 p-4 md:p-6 md:pe-24">
                  <div className="text-md md:!text-xl font-semibold mb-2">Global Impact</div>
                  <div className="opacity-60 text-xs md:text-sm">With a footprint in 41 countries and impacting over 1.2 Million people, Dr. Jerome has influenced diverse markets, adapting branding principles that resonate globally and drive results.</div>
                </div>
              </AnimatedBorderWrapper>
            </div>

            <div className="relative md:col-span-4 row-span-1">
              <AnimatedBorderWrapper rayColor="#607FC3">
                  <img loading="lazy" decoding="async" src="/images/about_why_choose2.avif" alt="High-Engagement Speaking Style - AI Motivational Speaker vietnam" title="High-Engagement Speaking Style - AI Motivational Speaker vietnam" className="w-full object-cover h-full aspect-square md:aspect-auto" />
                  <div className="absolute w-full h-full top-0 left-0 p-4 md:p-6 z-10">
                    <div className="text-md md:!text-xl font-semibold mb-2">High-Engagement Speaking Style</div>
                    <div className="opacity-60 text-xs md:text-sm">Known for his infectious energy and interactive approach, Dr. Jerome&apos;s sessions are transformative, balancing insightful content with memorable storytelling that keeps audiences engaged and inspired.</div>
                  </div>          
              </AnimatedBorderWrapper>
            </div>

          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <AnimatedBorderWrapper rayColor="#6E0112">
            <div className="relative p-0 overflow-hidden rounded-2xl bg-gradient-to-r from-[#A6B2EB]/20 to-[#A6B2EB]/10">
              <img loading="lazy" decoding="async" src="/images/about_why_choose3.avif" alt="Thought Leadership - AI Keynote speaker in India and Branding Guru" title="Thought Leadership - AI Keynote speaker in India and Branding Guru" className="w-full object-cover h-full aspect-square md:aspect-auto" />
              <div className="absolute w-full h-full top-0 left-0 p-4 md:p-6 md:pe-24">
                <div className="text-md md:!text-xl font-semibold mb-2">Thought Leadership</div>
                <div className="opacity-60 text-xs md:text-sm">Ranked Number 2 Global Brand Guru in the World in 2020 and 2022 and recognized among the top branding experts worldwide, Dr. Jerome&apos;s contributions to strategy, culture, and personal branding are widely acclaimed in both corporate and entrepreneurial circles.</div>
              </div>
            </div>
            </AnimatedBorderWrapper>
            <AnimatedBorderWrapper rayColor="#5AC4FB">
              <div className="p-0 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#A6B2EB]/4 to-[#A6B2EB]/10">
                <img loading="lazy" decoding="async" src="/images/about_why_choose5.avif" alt="Real-Life Experience - Best AI Keynote Speaker for Events Malaysia" title="Real-Life Experience - Best AI Keynote Speaker for Events Malaysia" className="w-full object-cover h-full aspect-square md:aspect-auto" />
                <div className="absolute w-full h-full top-0 left-0 p-4 md:p-6 md:pe-24">
                  <div className="text-md md:!text-xl font-medium mb-2">Real-Life Experience</div>
                  <div className="opacity-60 text-xs md:text-sm max-w-sm">As a former CEO of Public Listed Consultancy, he brings practical, hands-on insights into brand growth, internal culture, and leadership transformation, speaking from a place of experience that truly resonates.</div>
                </div>
              </div>
            </AnimatedBorderWrapper>
          </div>
        </div>
      </div>
      <img loading="lazy" decoding="async" src="/images/choose_left.png" alt="" className="absolute left-0 top-[-10rem]" />
      <img loading="lazy" decoding="async" src="/images/choose_right.png" alt="" className="absolute right-0 top-0" />
    </div>
  )
}

export default WhyChoose