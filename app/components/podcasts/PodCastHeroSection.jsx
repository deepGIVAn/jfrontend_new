// import React from 'react'

import { headingShadowSecondStyle } from "../../lib/utils";
import Button from "../Button";

export default function PodCastHeroSection({ onStartListening }) {
  return (
    <div className='bg-dark-100 h-screen relative z-[10]'>
      <img src="/svg/vlog_top.svg" loading="lazy" className="absolute top-0 !w-full" alt="Dr. Jerome Joseph Podcast Hero Decor" title="Dr. Jerome Joseph Podcast Hero Decor" />
      <div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
        <div className="flex lg:flex-row flex-col-reverse justify-between items-end md:items-center h-screen">
          <div className="flex flex-col gap-[16px] md:gap-8 px-4 xl:px-0 mb-12 lg:mb-0">
            <div className="uppercase heading-class sf-inter-heading text-3xl md:text-5xl font-bold leading-none md:leading-[56px]"
              style={headingShadowSecondStyle}
            >
              The Brand Playbook <br/>Show: Sell the brand
            </div>
            <div className="text-sm md:text-xl text-white/60 font-normal max-w-[35rem]">
              Build your Personal Brand to tap into a wider audience and generate more business for yourself, and your organisation on the LinkedIn platform.
            </div>
            <div className="flex flex-row gap-2">
                <img src="/svg/spotify_dark.svg" alt="Listen on Spotify" title="Listen on Spotify" />
                <img src="/svg/youtube_dark.svg" alt="Watch on YouTube" title="Watch on YouTube" />
                <img src="/svg/streamlight.svg" alt="Listen on Streamlight" title="Listen on Streamlight" />
                <img src="/svg/apple.svg" alt="Listen on Apple Podcasts" title="Listen on Apple Podcasts" />
            </div>
            <div className="flex-row gap-4 hidden md:flex">
                <Button text="Start listening" size="large" customclassName="md:w-[220px]" onClick={onStartListening} />
                <Button text="Share" size="largein" customclassName="md:w-[220px]" />
            </div>
          </div>
          <div className="mt-52 lg:mt-0 w-full lg:w-auto flex justify-center lg:justify-end">
            <div className="relative overflow-hidden rounded-xl flex justify-end">
              <img src="/images/brand_playbook.jpg" alt="The Brand Playbook Show with Dr. Jerome Joseph - Global Brand Guru" title="The Brand Playbook Show with Dr. Jerome Joseph - Global Brand Guru" className="h-[240px] mb-[40px] md:mb-0 md:h-[400px] self-center rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
