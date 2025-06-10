// import React from 'react'
import SectionTitle from '../SectionTitle'
// import AnimatedTitle from '../AnimatedTitle'
import Button from '../Button'
import { Link } from '@remix-run/react'
import { Routespath } from '../../lib/routes'

const LImitedSlots = () => {
  return (
    <div className='w-full pt-[20px] md:pt-[60px] pb-[40px] bg-dark-100'>
        <div className='max-w-6xl 2xl:max-w-[1440px] m-auto text-center px-4 xl:px-0'>
          <SectionTitle
              text="Limited Slots Available"
              className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
            />
            <div className="text-sm md:text-lg text-white/60 font-semibold text-center mb-6 md:mb-10">
              Dr. Jerome Joseph personally coaches only a select number of clients each year to ensure maximum impact. Don&apos;t miss this opportunity to transform your career, business, and influence.
            </div>
            <div className="text-sm md:text-lg text-white/60 font-semibold text-center mb-4 md:mb-8">
              The next step is yours. Book your coaching session today.
            </div>
            <div className='flex flex-col justify-center items-center'>
              <Link to={`${Routespath.contact}`} prefetch="intent">
                <Button text="Start Your Journey" size="large" />
              </Link>
            </div>
        </div>
    </div>
  )
}

export default LImitedSlots