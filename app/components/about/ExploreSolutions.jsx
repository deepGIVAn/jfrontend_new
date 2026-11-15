// import React from 'react'

import { Link } from "@remix-run/react"
import SectionTitle from "../SectionTitle"
import { Routespath } from "../../lib/routes"
import Button from "../Button"

const ExploreSolutions = () => {
  return (
    <div className="w-full bg-dark-100 text-white">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto !pt-[0px] py-[30px] md:!pt-[70px] md:py-[70px]">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
          <SectionTitle
            text="Explore Solutions"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
          />
        </div>
        <div className="pt-[1.6rem] md:pt-[2.6rem] grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 xl:px-0">
          <Link to={`${Routespath.keynotes}`} className="rounded-2xl md:rounded-3xl overflow-hidden relative">
            <img loading="lazy" decoding="async" src="/images/explore1.png" alt="Keynote Speaker Singapore - AI Innovation Speaker Asia" title="Keynote Speaker Singapore - AI Innovation Speaker Asia" className="h-full w-full object-cover" />
            <div className="absolute left-3 md:left-5 bottom-3 md:bottom-5 font-semibold text-lg md:text-xl">Keynotes</div>
          </Link>
          <Link to={`${Routespath.masterclasses}`} className="rounded-2xl md:rounded-3xl overflow-hidden relative">
            <img loading="lazy" decoding="async" src="/images/explore2.png" alt="AI and Branding Masterclasses Singapore - Learn AI Online" title="AI and Branding Masterclasses Singapore - Learn AI Online" className="h-full w-full object-cover" />
            <div className="absolute left-3 md:left-5 bottom-3 md:bottom-5 font-semibold text-lg md:text-xl">Materclasses</div>
          </Link>
          <Link to={`${Routespath.personalbrandcoaching}`} className="rounded-2xl md:rounded-3xl overflow-hidden relative">
            <img loading="lazy" decoding="async" src="/images/explore3.png" alt="Personal Brand Coaching for Leaders - Global Keynote Speaker" title="Personal Brand Coaching for Leaders - Global Keynote Speaker" className="h-full w-full object-cover" />
            <div className="absolute left-3 md:left-5 bottom-3 md:bottom-5 font-semibold text-lg md:text-xl">Coaching</div>
          </Link>
          <Link to={`${Routespath.strategicadvisory}`} className="rounded-2xl md:rounded-3xl overflow-hidden relative">
            <img loading="lazy" decoding="async" src="/images/explore4.png" alt="Strategic Advisory for Brand Growth - AI Keynote speaker in Dubai" title="Strategic Advisory for Brand Growth - AI Keynote speaker in Dubai" className="h-full w-full object-cover" />
            <div className="absolute left-3 md:left-5 bottom-3 md:bottom-5 font-semibold text-lg md:text-xl">Advisory</div>
          </Link>
        </div>
        <div className="flex justify-center flex-col items-center mt-7 md:mt-14 relative z-[20]">
          <Link to={`${Routespath.contact}`} prefetch="intent"><Button text="Reach out now!" size="large"/></Link>
        </div>
      </div>
    </div>
  )
}

export default ExploreSolutions