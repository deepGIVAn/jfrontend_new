// import React from 'react'
import AnimatedTitle from '../AnimatedTitle'
import AnimatedBorderWrapper from '../common/AnimatedBorderWrapper'
// import SectionTitle from '../SectionTitle'
import SectionTitleH3 from '../SectionTitleH3'


const AreaExpertise = () => {
  return (
    <div className="w-full bg-dark-100 text-white relative z-[20]">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px]">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
          <SectionTitleH3
            text="Key Areas of Expertise"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
          />
					<AnimatedTitle
						title="Tailored Expertise That Delivers Tangible Impact"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:!text-2xl !mb-4 leading-none"
					/>
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-4 md:mb-8">
            Dr. Jerome Joseph&apos;s strategic advisory services focus on solving critical business challenges in these core areas:
          </div>
        </div>
        <div className="pt-[10px] md:pt-[20px] max-w-4xl m-auto px-4 xl:px-0">
          <div className="flex flex-col md:flex-row mb-2.5 gap-2.5">
            <div className="md:col-span-6 md:!row-span-1">
              <AnimatedBorderWrapper rayColor='#FF7C93'>
                <div className="relative p-0 overflow-hidden rounded-2xl bg-dark-100">
                  <img loading="lazy" decoding="async" src="/images/strat_brand.webp" alt="Brand Strategy Strategic Advisory" title="Brand Strategy Strategic Advisory" className="w-full object-cover h-full max-h-[560px]" />
                  <div className="absolute w-full h-full top-0 left-0 p-6 md:pe-24">
                    <div className="text-xl font-semibold mb-4">Brand Strategy</div>
                    <ul className='list-disc ps-4 text-white/80 text-sm'>
                      <li className='mb-2'>Competitive positioning and differentiation</li>
                      <li className='mb-2'>Defining and strengthening brand equity</li>
                      <li className='mb-2'>Purpose-driven branding to connect emotionally and strategically</li>
                    </ul>
                  </div>
                </div>
              </AnimatedBorderWrapper>
            </div>

        <div className="relative md:col-span-4 row-span-1">
          <AnimatedBorderWrapper rayColor="#00FF9D">
              <div className="relative p-0 overflow-hidden rounded-2xl bg-dark-100">
                <img loading="lazy" decoding="async" src="/images/strat_sales.webp" alt="Sales Optimization Strategic Advisory" title="Sales Optimization Strategic Advisory" className="w-full object-cover h-full" />
                <div className="absolute w-full h-full top-0 left-0 p-6 z-10">
                  <div className="text-xl font-semibold mb-4">Sales</div>
                  <ul className='list-disc ps-4 text-white/80 text-sm'>
                    <li className='mb-2'>High-performance sales playbooks and scripts</li>
                    <li className='mb-2'>Proven sales training to unlock revenue potential</li>
                    <li className='mb-2'>Consultative selling frameworks for sustainable success</li>
                  </ul>
                </div>
              </div>
          </AnimatedBorderWrapper>
        </div>
            
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <AnimatedBorderWrapper rayColor="#FFECB9">
            <div className="relative p-0 overflow-hidden rounded-2xl bg-dark-100">
              <img loading="lazy" decoding="async" src="/images/strat_marketing.webp" alt="Marketing in the Age of AI Strategic Advisory" title="Marketing in the Age of AI Strategic Advisory" className="w-full object-cover h-full" />
              <div className="absolute w-full h-full top-0 left-0 p-6 md:pe-24">
                <div className="text-xl font-semibold mb-4">Marketing in the Age of AI</div>
                <ul className='list-disc ps-4 text-white/80 text-sm'>
                  <li className='mb-2'>Go-to-market strategies that drive visibility and conversions</li>
                  <li className='mb-2'>AI-driven marketing for digital dominance</li>
                  <li className='mb-2'>Executive personal branding to amplify credibility and trust</li>
                </ul>
              </div>
            </div>
            </AnimatedBorderWrapper>
            <AnimatedBorderWrapper rayColor="#0091FF">
              <div className="p-0 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#A6B2EB]/4 to-[#A6B2EB]/10">
                <img loading="lazy" decoding="async" src="/images/start_organisation.webp" alt="Organizational Culture Strategic Advisory" title="Organizational Culture Strategic Advisory" className="w-full object-cover h-full" />
                <div className="absolute w-full h-full top-0 left-0 p-6 md:pe-24">
                  <div className="text-xl font-medium mb-4">Organizational Culture</div>
                  <ul className='list-disc ps-4 text-white/80 text-sm'>
                    <li className='mb-2'>Designing culture strategies that foster growth and innovation</li>
                    <li className='mb-2'>Aligning employees as brand champions to drive success</li>
                    <li className='mb-2'>Enhancing employee engagement to build a thriving, aligned workforce</li>
                  </ul>
                </div>
              </div>
            </AnimatedBorderWrapper>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AreaExpertise