// import React from 'react'
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper"
import SectionTitle from "../SectionTitle"

const KeyTransformation = () => {
  return (
    <div id="key-transformation" className="w-full bg-dark-100 text-white relative z-[15]">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[20px]">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <SectionTitle
              text="The Brand Transformation Model"
              className="uppercase text-white sf-inter-heading text-center text-5xl font-bold mb-4"
            />
            <div className="text-lg text-white/60 font-medium text-center">
              This model captures Dr. Jerome Joseph&apos;s comprehensive approach to brand success. Each keynote series builds on the other, creating a powerful journey. Together, they shape brands that don't just compete - they lead.
            </div>
        </div>

        <div className="py-[5rem] flex items-center justify-center relative z-[18]">
          <img loading="lazy" decoding="async" src="/images/key_transformation_main.png" alt="The Brand Transformation Model - Dr. Jerome Joseph Keynote Speaking" title="The Brand Transformation Model - Dr. Jerome Joseph Keynote Speaking" className="ms-[4rem]" />
          <div className="absolute top-[20%] left-[8%]">
            <AnimatedBorderWrapper rayColor="#FF6C3B">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-4 px-10 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">Personal Branding </div>
                  <div className="text-white/60 text-sm">Your Brand, Your Influence -<br/>Amplified in the Digital World</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
          <div className="absolute top-[15%] left-[42%]">
            <AnimatedBorderWrapper rayColor="#83BF4F">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-4 px-10 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">Culture & Leadership<br/> Transformation</div>
                  <div className="text-white/60 text-sm">Empowering Leaders & Creating<br/>Branded Cultures</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
          <div className="absolute top-[46%] left-[8%]">
            <AnimatedBorderWrapper rayColor="#FFFFFF">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-4 px-8 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">AI & Digital</div>
                  <div className="text-white/60 text-sm">Harness AI for the Future</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
          <div className="absolute top-[72%] left-[21%]">
            <AnimatedBorderWrapper rayColor="#71A3EE">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-4 px-8 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">Customer Experience </div>
                  <div className="text-white/60 text-sm">Turning Ordinary into<br/>Extraordinary Experiences</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
          <div className="absolute top-[45%] left-[38%]">
            <AnimatedBorderWrapper rayColor="#564FFD">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-5 px-8 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">Brand Transformation</div>
                  <div className="text-white/60 text-sm">Transforming Strategies into<br/>Market Success</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
          <div className="absolute top-[39%] left-[68%]">
            <AnimatedBorderWrapper rayColor="#F2B200">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-5 px-8 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">Sales</div>
                  <div className="text-white/60 text-sm">Drive Sales with Brand<br/>Alignment</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
          <div className="absolute top-[68%] left-[61%]">
            <AnimatedBorderWrapper rayColor="#F75E5E">
              <div className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-5 px-8 rounded-2xl">
                  <div className="font-semibold text-lg mb-3">Motivation</div>
                  <div className="text-white/60 text-sm">Building a Brand Legacy that <br/>Lasts</div>
              </div>
            </AnimatedBorderWrapper>
          </div>
        </div>

        <div className="max-w-3xl m-auto">
          <div className="text-lg text-white/60 font-medium text-center">
            Motivation drives transformation, Brand Strategy sets direction, Leadership and Personal Branding empower teams, and Customer Experience, Sales, and AI & Digital bring the brand to life in the market.
          </div>
        </div>
      </div>
      <img loading="lazy" decoding="async" src="/images/key_ellipse.png" alt="" className="absolute right-0 top-[-10rem] z-[15]" />
    </div>
  )
}

export default KeyTransformation