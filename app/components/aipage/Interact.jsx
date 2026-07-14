// import React from 'react'

import AnimatedTitle from "../AnimatedTitle"
import SectionTitle from "../SectionTitle"

const InteractSteps = [
  {
    title: "Start the conversation",
    color: "#FFADBB",
    description: "Click the “Ask Me Anything” button to begin your journey.",
  },
  {
    title: "Ask questions across my key pillars",
    color: "#D5AB13",
    description: "From branding, leadership, AI to customer experience, get expert answers to all of your business questions.",
  },
  {
    title: "Receive insights",
    color: "#5E5BFF",
    description: "Access actionable advice and proven frameworks tailored to your challenges.",
  },
  {
    title: "Go deeper",
    color: "#83BF4F",
    description: "Let the avatar guide you further—dive deeper into your topics through follow-up questions, expert tips, and insightful explanations tailored to your needs.",
  },
]


const Interact = () => {
  return (
    <div className="w-full bg-dark-100 text-white relative">
      <img src="/images/ai_interact_left.png" alt="AI Interaction Guide - Dr. Jerome Joseph" title="AI Interaction Guide - Dr. Jerome Joseph" className="absolute z-[5] -top-80" />
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto pb-[40px] md:pb-[70px] relative z-10 px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
            <SectionTitle
              text="How to Interact with Dr. Jerome&apos;s AI"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
            />
            <AnimatedTitle
              title="A Collaborative Journey to Sustainable Success"
              containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
            />
            <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
              Dr. Jerome&apos;s strategic advisory process is designed for precision and impact:
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 mt-16 md:mt-24 gap-8">
            {InteractSteps.map((step, index) => (
              <div
                key={`interactai_${index}`}
                className="relative group md:ps-10 md:pb-6"
              >
                {index !== InteractSteps.length - 1 && (
                  <>
                    <img
                      src="/svg/arrow_down.svg"
                      className="absolute bottom-0 left-[50%] -translate-x-1/2 block md:hidden h-6 translate-y-1/2"
                      alt="Interaction Step Arrow"
                      title="Interaction Step Arrow"
                    />
                    <img
                      src="/images/ai_interact_vector.png"
                      className="absolute top-0 left-[100%] hidden md:block"
                      alt="Interaction Process Flow"
                      title="Interaction Process Flow"
                    />
                  </>
                )}
                <div className="mb-6 ms-10 md:ms-2 md:me-2">
                  <div className={`absolute top-0 left-0 -translate-y-1/2 text-5xl md:text-6xl font-semibold opacity-60 md:opacity-10  transition-all duration-100 ease-in-out group-hover:!opacity-100`}>
                    <span style={{
                      color: step.color
                    }}>{index+1}</span>
                  </div>
                  <div className="">
                    <div className="font-semibold text-lg md:text-xl mb-3 md:mb-5">{step.title}</div>
                    <div className="opacity-70 md:pe-8 text-xs md:text-sm">{step.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  )
}

export default Interact