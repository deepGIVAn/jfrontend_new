// import React from 'react'
import { motion } from "framer-motion"
import SectionTitle from "../SectionTitle"

const Brands = () => {
  return (
    <div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[80px] pb-[20px] md:py-[40px] px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
            <SectionTitle
              text="Brands Transformed, Legacies Built"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
            />
            <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
              Dr. Jerome Joseph has empowered over 1000+  brands globally to achieve lasting impact, inspire loyalty, and lead with purpose in a global marketplace.
            </div>
        </div>
      </div>
      <img src="/images/about_brand.png" alt="Dr. Jerome Joseph - Global Clients and Brand Partnerships" title="Dr. Jerome Joseph - Global Clients and Brand Partnerships" className="absolute right-0 -top-52" />
      <div className="py-0 pb-[60px] md:py-[1rem] overflow-x-hidden md:pb-[90px] opacity-60">
        <Marquee />
      </div>
    </div>
  )
}

export default Brands

const Marquee = () => {
  const upperMarquee = [
    "/images/1_m.png",
    "/images/2_m.png",
    "/images/3_m.png",
    "/images/4_m.png",
    "/images/5_m.png",
    "/images/6_m.png",
    "/images/7_m.png",
    "/images/8_m.png",
    "/images/9_m.png",
    "/images/10_m.png",
    "/images/11_m.png",
    "/images/12_m.png",
    "/images/13_m.png",
    "/images/14_m.png",
    "/images/15_m.png",
    "/images/16_m.png",
    "/images/17_m.png",
    "/images/18_m.png",
    "/images/19_m.png",
    "/images/20_m.png",
    "/images/21_m.png",
    "/images/22_m.png",
    "/images/23_m.png",
    "/images/24_m.png",
    "/images/25_m.png",
    "/images/26_m.png",
    "/images/27_m.png",
    "/images/28_m.avif",
    "/images/29_m.png",
    "/images/30_m.png",
    "/images/31_m.png",
    "/images/32_m.png",
    "/images/33_m.png",
    "/images/34_m.png",
    "/images/35_m.png",
    "/images/36_m.png",
    "/images/37_m.png",
    "/images/38_m.png",
    "/images/39_m.png",
    "/images/40_m.png",
    "/images/41_m.png",
    "/images/42_m.png",
    "/images/43_m.png",
    "/images/44_m.png",
    "/images/45_m.png",
  ]

  const lowerMarquee = [
    "/images/41_m.png",
    "/images/42_m.png",
    "/images/43_m.png",
    "/images/44_m.png",
    "/images/45_m.png",
    "/images/36_m.png",
    "/images/37_m.png",
    "/images/38_m.png",
    "/images/39_m.png",
    "/images/40_m.png",
    "/images/31_m.png",
    "/images/32_m.png",
    "/images/33_m.png",
    "/images/34_m.png",
    "/images/35_m.png",
    "/images/26_m.png",
    "/images/27_m.png",
    "/images/28_m.avif",
    "/images/29_m.png",
    "/images/30_m.png",
    "/images/21_m.png",
    "/images/22_m.png",
    "/images/23_m.png",
    "/images/24_m.png",
    "/images/25_m.png",
    "/images/16_m.png",
    "/images/17_m.png",
    "/images/18_m.png",
    "/images/19_m.png",
    "/images/20_m.png",
    "/images/11_m.png",
    "/images/12_m.png",
    "/images/13_m.png",
    "/images/14_m.png",
    "/images/15_m.png",
    "/images/6_m.png",
    "/images/7_m.png",
    "/images/8_m.png",
    "/images/9_m.png",
    "/images/10_m.png",
    "/images/1_m.png",
    "/images/2_m.png",
    "/images/3_m.png",
    "/images/4_m.png",
    "/images/5_m.png",
  ]

  return (
    <div>
      <div className="flex">
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:120, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image} className="h-10 md:h-16 w-auto mx-4 md:mx-16" alt="Dr. Jerome Joseph Client Brand Logo" title="Dr. Jerome Joseph Client Brand Logo" key={index} />
          ))}
        </motion.div>
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:120, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image} className="h-10 md:h-16 w-auto mx-4 md:mx-16" alt="Client Brand Logo" title="Client Brand Logo" key={index} />
          ))}
        </motion.div>
      </div>
      <div className="flex mt-6 md:mt-12">
        <motion.div initial={{x:"-100%"}} animate={{x:0}} transition={{duration:120, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {lowerMarquee.map((image, index) => (
            <img src={image} className="h-10 md:h-16 w-auto mx-4 md:mx-16" alt="Dr. Jerome Joseph Client Brand Logo" title="Dr. Jerome Joseph Client Brand Logo" key={index} />
          ))}
        </motion.div>
        <motion.div initial={{x:"-100%"}} animate={{x:0}} transition={{duration:120, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {lowerMarquee.map((image, index) => (
            <img src={image} className="h-10 md:h-16 w-auto mx-4 md:mx-16" alt="Client Brand Logo" title="Client Brand Logo" key={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}