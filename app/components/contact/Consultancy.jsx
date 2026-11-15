// import React from 'react'

// import { headingShadowStyle } from "../../lib/utils"
import Button from "../Button"
import SectionTitle from "../SectionTitle"

const Consultancy = ({gotoContactForm}) => {
  return (
    <div className="bg-dark-100 relative text-white">
        <img loading="lazy" decoding="async" src="/images/contact_schedule.avif" alt="Dr. Jerome Joseph Strategic Advisory - Schedule a Consultation" title="Dr. Jerome Joseph Strategic Advisory - Schedule a Consultation" className="h-[34rem] w-full object-cover" />
        <img loading="lazy" decoding="async" src="/images/consult_top.svg" alt="Dr. Jerome Joseph Brand Consultancy Decor" title="Dr. Jerome Joseph Brand Consultancy Decor" className="absolute top-0 translate-y-[-50%] right-0" />
        <img loading="lazy" decoding="async" src="/images/consult_bottom.svg" alt="Consultancy Decor Bottom" title="Consultancy Decor Bottom" className="absolute bottom-0 translate-y-[50%] right-0" />
        <div className="absolute left-0 text-white top-0 w-full h-full px-4 xl:px-0">
            <div className="max-w-6xl 2xl:max-w-[1440px] m-auto h-full flex items-start md:items-center">
                <div className="max-w-2xl text-center flex justify-center flex-col items-center md:justify-start md:text-start md:items-start">
                    <SectionTitle text="Schedule a consultation" className="uppercase text-white sf-inter-heading text-3xl md:text-5xl font-bold md:leading-[56px] mb-3" />
                    {/* <div className="" style={headingShadowStyle}></div> */}
                    <div className="text-md opacity-60 mb-9">Want to discuss your needs directly? Use the scheduling tool below to book a one-on-one consultation with Dr. Jerome Joseph</div>
                    <Button text="Book Your Consultation Now" size="large" onClick={()=>gotoContactForm()} />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Consultancy