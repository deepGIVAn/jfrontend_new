// import React from 'react'

import { Link } from "@remix-run/react";
import Button from "../Button";
import SectionTitle from "../SectionTitle";

export default function GetStarted() {
  return (
    <div className="w-full bg-dark-100 text-white">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto md:pt-[40px] pb-6 md:pb-0 px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <div className="max-w-4xl mx-auto">
            <SectionTitle
              text="Get Started Today"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
            />
          </div>
          <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
            Empower yourself and your team with the knowledge and tools to excel.
          </div>
        </div>
        <div className="flex justify-center">
          <Link to="/online-academy" prefetch="intent" ><Button text="Shop now" size="large"/></Link>
        </div>
      </div>
    </div>
  )
}
