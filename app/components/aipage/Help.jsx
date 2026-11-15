// import React from 'react'
import SectionTitle from "../SectionTitle"
import { motion } from "framer-motion";

const HelpSteps = [
  {
    title:"Branding",
    icon: <img loading="lazy" decoding="async" src="/svg/strategic_advisory.svg" className="h-10 md:h-16" alt="Branding Strategy Advisory" title="Branding Strategy Advisory" />,
    steps: [
      "Strategies to craft a differentiated, purpose-driven brand.",
      "Tools for enhancing brand equity and market positioning.",
      "Insights into aligning brand strategy with business goals."
    ]
  },
  {
    title:"Internal Branding",
    icon: <img loading="lazy" decoding="async" src="/svg/vaadin_globe.svg" className="h-10 md:h-16"  alt="Internal Branding and Global Presence" title="Internal Branding and Global Presence" />,
    steps: [
      "Creating a unified team of brand champions.",
      "Aligning leadership and culture with brand aspirations.",
      "Fostering a purpose-driven, branded workplace culture."
    ]
  },
  {
    title:"Leadership and Culture Transformation",
    icon: <img loading="lazy" decoding="async" src="/svg/books.svg" className="h-10 md:h-16"  alt="Leadership and Culture Transformation Books" title="Leadership and Culture Transformation Books" />,
    steps: [
      "Leading with purpose and creating a branded leadership style.",
      "Fostering collaboration and innovation within your organization.",
      "Strategies to align leadership actions with cultural transformation."
    ]
  },
  {
    title:"Sales",
    icon: <img loading="lazy" decoding="async" src="/svg/fluent_people-team-32-filled.svg" className="h-10 md:h-16"  alt="Sales Growth and Team Training" title="Sales Growth and Team Training" />,
    steps: [
      "Proven strategies to drive client acquisition and business growth.",
      "Tools to improve conversion, build trust, and shorten the sales cycle.",
      "Insights into leveraging personal brand and AI to elevate sales performance."
    ]
  },
  {
    title:"Personal Branding",
    icon: <img loading="lazy" decoding="async" src="/svg/fluent-person-filled.svg" className="h-10 md:h-16"  alt="Personal Branding Coaching Singapore" title="Personal Branding Coaching Singapore" />,
    steps: [
      "Steps to establish trust, authority, and influence.",
      "Techniques for building a standout personal brand online and offline.",
      "AI-driven tools to enhance visibility and credibility."
    ]
  },
  {
    title:"AI and Digital Branding",
    icon: <img loading="lazy" decoding="async" src="/svg/ri_speak-ai-fill.svg" className="h-10 md:h-16"  alt="AI and Digital Branding Insights" title="AI and Digital Branding Insights" />,
    steps: [
      "Leveraging AI to boost branding, marketing, and sales.",
      "Integrating AI tools for efficiency and impact.",
      "Future-proofing your brand in a digital-first world."
    ]
  },
]

const Help = () => {
  return (
    <div className="w-full bg-dark-100 text-white relative">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <SectionTitle
            text="What My Digital Avatar Can Help With"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
          />
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-0 md:mb-10">
            Dr. Jerome Joseph delivers transformative solutions for brand growth, culture, sales, visibility, and AI integration—empowering brands to lead with impact, trust, and future-ready strategies.
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-0 py-10 max-w-7xl 2xl:max-w-[1600px] mx-auto">
          {HelpSteps.map((step, index) => (
            <motion.div
              key={`help_${index}`}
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
                className={`py-[20px] md:py-[40px] px-[14px] md:px-[30px] border-1 border-white/10 relative group ${
                index % 3 !== 0 && "lg:border-l"
                // index < 4 ? "lg:border-b" : "lg:border-t"
              } 
               ${
                 index >= 3 && "lg:border-t"
                 //  index % 4 === 0
                 //    ? "lg:border-e"
                 //    : index % 4 === 3
                 //    ? "lg:border-s"
                 //    : "lg:border-x"
               }
              `}
            >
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
              <motion.div className="flex justify-between flex-col">
                <div>
                  <motion.div
                    className=""
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >{step.icon}</motion.div>
                  <motion.h3 
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 md:mt-6 text-md md:text-xl font-medium mb-6">
                    {step.title}
                  </motion.h3>
                </div>
                <motion.p 
                initial={{ opacity: 0.6 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="ps-2 md:ps-6 opacity-60 ">
                  <ul className="list-disc">
                    {step.steps.map((step, index) => (
                      <li key={index} className="text-xs md:text-[16px] md:leading-6">{step}</li>
                    ))}
                  </ul>
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>


      </div>
    </div>
  )
}

export default Help