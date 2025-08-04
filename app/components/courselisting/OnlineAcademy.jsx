import SectionTitleH1 from "../SectionTitleH1";

// import React from 'react'
export default function OnlineAcademy() {
  return (
    <div className="w-full bg-dark-100 text-white relative">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <div className="max-w-4xl mx-auto">
            <SectionTitleH1
              text="Welcome to Dr. Jerome Joseph's Online Academy"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
            />
          </div>
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
            Empower yourself or your team with world-class training programs designed to inspire growth, deliver actionable insights, and drive measurable success. Explore a selection of stand-alone courses or comprehensive bundles tailored to meet your personal and professional development needs.
          </div>
        </div>
      </div>
    </div>
  )
}
