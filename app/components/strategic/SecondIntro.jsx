// import React from 'react'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage } from "../../lib/cloud"
import AnimatedText from '../common/AnimatedText'

const SecondIntro = () => {
  //  const about_je = getCldImage('images/aboutjerome_ktckyv',2500);
   const lines = [
    "In today's fast-moving business world, the right partner makes all the difference. Dr. Jerome Joseph brings 30+ years of experience, helping 1,000+ brands across 41 countries grow. As a former CEO, he understands real-world challenges firsthand. From branding to cultural transformation, his insights help businesses find clarity and seize opportunities. A trusted advisor to top leaders, he crafts strategies that align vision, culture, and performance. His guidance isn't theory—it’s real, results-driven, and built on experience. With Dr. Jerome, businesses don’t just get advice—they get a roadmap to success.",
   ]
  return (
    <div className='w-full relative h-[40rem] bg-dark-100'>
      <img loading="lazy" decoding="async" src="/images/startegic_intro_image_second.avif" alt="Dr. Jerome Joseph Strategic Advisory and Consultation Session" title="Dr. Jerome Joseph Strategic Advisory and Consultation Session" className='absolute top-16 right-0 !max-w-[52%]' />
      <img loading="lazy" decoding="async" src="/images/strategic_second_top_right.svg" alt="" className='absolute top-0 right-0 translate-y-[-50%]' />
      <img loading="lazy" decoding="async" src="/images/strategic_second_top_left.svg" alt="" className='absolute top-0 right-[18%]' />
      <img loading="lazy" decoding="async" src="/images/strategic_second_bottom_right.svg" alt="" className='absolute bottom-0 right-0 translate-y-[50%]' />
      <img loading="lazy" decoding="async" src="/images/strategic_second_bottom_left.svg" alt="" className='absolute top-0 left-0 z-10' />
      
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto h-full relative z-[20] flex justify-between items-center text-white">
          <div className="text-start w-[50%] mt-16">
            {lines.map((line, index)=>(
              <AnimatedText
                key={`lines23_${index}`}
                text={line}
                className="text-[1.3rem] font-medium"
              />
            ))}
          </div>
          <div></div>
      </div>
    </div>
  
    //     <div className="w-full bg-dark-100 relative h-screen">
    //   <AdvancedImage  cldImg={about_je} className="absolute !z-[20] right-0 !max-w-[52%]" />
    //   <img src="/images/aboutrec.png" className="absolute !z-[18] left-0 w-[80%] h-auto -top-36" />
    //   <img src="/images/about_je.png" className="absolute !z-[18] left-0 bottom-0 translate-y-[50%]" />
    //   <div className='relative !z-30 container text-white min-h-screen py-2'>
    //     <div className='flex justify-start w-full'>
    //       <div className='w-[681px]'>
    //         {lines.map((line, index) => (
    //           <AnimatedText 
    //             key={index}
    //             text={line}
    //             className="text-[24px] leading-[33.89px] mb-6"
    //           />
    //         ))}
    //       </div>
    //     </div>
    //   </div>
    // </div>
  )
}

export default SecondIntro