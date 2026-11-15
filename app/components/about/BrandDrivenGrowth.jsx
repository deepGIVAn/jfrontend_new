// import React from 'react'
import { Link } from "@remix-run/react";
import useDeviceType from "../../lib/device";
import Button from "../Button"
import SectionTitle from "../SectionTitle"
import { Routespath } from "../../lib/routes";
import { motion } from "framer-motion";

const GrowthModelPartOne = [
  {
    title:"Strategy",
    icon: <img loading="lazy" decoding="async" src="/svg/strategic_advisory.svg" className="h-10 md:h-14" alt="Branding Strategy Advisory" title="Branding Strategy Advisory" />,
    description: "Crafting a brand-centered strategy that aligns with long-term business goals, ensuring brand positioning fuels every decision.",
  },
  {
    title:"Culture",
    icon: <img loading="lazy" decoding="async" src="/svg/vaadin_globe.svg" className="h-10 md:h-14" alt="Global Branded Culture" title="Global Branded Culture" />,
    description: "Building a branded culture that permeates every level of the organization, where employees embody and champion the brand's values.",
  },
  {
    title:"Leadership",
    icon: <img loading="lazy" decoding="async" src="/svg/books.svg" className="h-10 md:h-14" alt="Brand Leadership Training" title="Brand Leadership Training" />,
    description: "Developing leaders who align personal purpose with brand purpose, driving consistency and authenticity at every touchpoint.",
  },
  {
    title:"AI",
    icon: <img loading="lazy" decoding="async" src="/svg/ri_speak-ai-fill.svg" className="h-10 md:h-14" alt="Generative AI Keynote speakers Singapore" title="Generative AI Keynote speakers Singapore" />,
    description: "AI is a driver for brand growth and influencing and impacting the way to lead, sell, brand, market and engage.",
  },
  {
    title:"Personal Branding",
    icon: <img loading="lazy" decoding="async" src="/svg/fluent_people-team-32-filled.svg" className="h-10 md:h-14" alt="Personal branding speaker and coach" title="Personal branding speaker and coach" />,
    description: "Empowering individuals to strengthen their personal brands, fueling engagement, loyalty, and professional growth.",
  },
  {
    title:"Customer Experience",
    icon: <img loading="lazy" decoding="async" src="/svg/fluent-person-filled.svg" className="h-10 md:h-14" alt="Branded Customer Experience" title="Branded Customer Experience" />,
    description: "Designing branded experiences that resonate with customers, turning transactions into transformative interactions that build loyalty. ",
  },
  {
    title:"Sales",
    icon: <img loading="lazy" decoding="async" src="/svg/sales_icon.svg" className="h-10 md:h-14" alt="Sales Trainer Singapore" title="Sales Trainer Singapore" />,
    description: "Integrating brand into every step of the sales journey, enhancing trust, and converting prospects into long-term advocates.",
  },
  {
    title:"Marketing",
    icon: <img loading="lazy" decoding="async" src="/svg/carbon_network_icon.svg" className="h-10 md:h-14" alt="AI Marketing Course Singapore" title="AI Marketing Course Singapore" />,
    description: "Embedding brand strategy into every marketing touchpoint—boosting visibility, building emotional connection, and driving engagement that attracts and nurtures loyal customers.",
  },
]

const BrandDrivenGrowth = () => {
  const { isMobile } =  useDeviceType();

  return (
    <motion.div 
    initial={false}
    transition={{ duration: 0.8 }}
    className="w-full bg-dark-100 text-white relative"
    >
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] relative z-20">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
          <SectionTitle
              text="Brand-Driven Growth Model"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
            />
            <div className="text-sm md:text-lg text-white/60 font-medium text-center">
              In today&apos;s competitive landscape, Dr. Jerome Joseph&apos;s approach is more than just branding; it&apos;s about using Brand as the core driver across the 8 critical growth pillars:
            </div>
        </div>
        <div className="py-[40px] md:py-[90px] max-w-7xl 2xl:max-w-[1600px] m-auto relative z-20 px-4 xl:px-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {GrowthModelPartOne.map((item, index)=>(
              <motion.div 
                key={`growth1_${index}`} 
                className={`relative`} >
                <motion.div 
                  initial={false}
                  transition={{ 
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                className={`py-6 group md:py-10 w-full h-full relative border-1 border-white/20  ${ index >= 4 && "lg:border-t"} ${isMobile && index >=2 && "border-t"} `}>
                <motion.div 
                  className="absolute opacity-0 top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 group-hover:opacity-100 transition-all duration-300"
                >
                  <div className="w-40">
                    <motion.div 
                      className="bg-white/60 h-20 w-20 -z-1 rounded-full blur-2xl"
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.4, 0.6, 0.4]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <motion.div 
                      className="bg-white/60 h-16 w-16 -z-1 rounded-full ms-auto blur-xl"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                    />
                  </div>
                </motion.div>
                  <motion.div className={`px-4 md:px-10 h-full border-1 border-white/20  ${index % 4 !== 0 && "lg:border-l"} ${isMobile && index % 2 !== 0 && "border-l"}`}>
                    <motion.div 
                      className=""
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.icon}
                    </motion.div>
                    <motion.div 
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      className="mt-3 md:mt-4 text-md md:text-xl font-medium mb-4 md:mb-6">
                      {item.title}
                    </motion.div>
                    <motion.p 
                    initial={{ opacity: 0.6 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs md:text-[16px] md:leading-[24px] opacity-60">
                      {item.description}
                    </motion.p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0 flex justify-center flex-col items-center">
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
            This holistic model, developed by Dr. Jerome Joseph, aligns each pillar to create synergy, ensuring that brand serves as the connective force for sustained growth and measurable performance.        
          </div>
          <Link to={`${Routespath.keynotes}`} prefetch="intent"><Button text="Ignite Your Brand" size="large"/></Link>
        </div>
      </div>
      {/* <img src="/svg/brand_growth_left.svg" alt="" className="absolute left-0 bottom-[-10rem] z-[10]" /> */}
      <img loading="lazy" decoding="async" src="/images/brand_driven_right.png" alt="Keynote speaker personal branding and corporate trainer" title="Keynote speaker personal branding and corporate trainer" className="absolute right-0 -top-[10rem] z-[5]" />
      <img loading="lazy" decoding="async" src="/images/brand_driven_left.png" alt="Keynote speaker AI and Innovation Singapore" title="Keynote speaker AI and Innovation Singapore" className="absolute left-0 top-[30rem]" />
    </motion.div>
  )
}

export default BrandDrivenGrowth