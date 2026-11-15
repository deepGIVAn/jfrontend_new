// import React from 'react'

import AnimatedTitle from "../AnimatedTitle";
import Button from "../Button";
import SectionTitle from "../SectionTitle";

export default function OurProductBundles() {
  return (
		<div className="w-full bg-dark-100 text-white">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-[40px]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<div className="max-w-4xl mx-auto">
						<SectionTitle
							text="Our Product Bundles"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
						<AnimatedTitle
							title="Maximize Your Learning with Curated Bundles"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
						/>
					</div>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10 relative">
						Combine courses for a comprehensive approach to personal and professional growth while saving more.
					</div>
				</div>
			</div>
			<div className="mt-[20px] md:mt-[60px] max-w-7xl 2xl:max-w-[1600px] m-auto pb-[40px] md:pb-[80px] px-4 xl:px-0">
				<div className="mt-15 rounded-2xl border border-[#A6B2EB]/20 bg-gradient-to-r from-transparent to-[rgba(55,58,77,0.6)] py-6 md:py-8 px-4 md:px-8">
					<div className="flex flex-col-reverse md:flex-row">
						<div className="w-full md:flex-grow flex flex-col justify-between">
						<button className="self-start mb-1 text-xs px-2 py-1 text-[#FF8C66] bg-[#FF8C66]/10 rounded-md border border-[#FF8C66]/20">🔥 Trending</button>
						<p className="text-2xl font-medium mb-4">The LinkedIn personal branding masterclass</p>
						<p className="text-md md:text-lg mb-4 font-medium">$249</p>
						<p className="text-md md:text-lg mb-6"><span className="opacity-60">Packed with powerful information and case studies, Internal is an very Branding: Building e...</span> <span type="button" className="cursor-pointer">Read more</span></p>
						<div className="flex flex-col md:flex-row gap-4 md:gap-6">
							<div className="w-full">
								<Button text="Buy now" size="small" customclassName="w-full" />
							</div>
							{/* <div className="w-full">
								<Button text="Add to Cart" size="smallin" customclassName="w-full" />
							</div> */}
						</div>
						</div>
						<div className="w-full md:w-2/5 md:flex-shrink-0 flex justify-center items-center py-4">
							<img loading="lazy" decoding="async" src="/images/course_image_tbumb.jpg" alt="Dr. Jerome Joseph LinkedIn Personal Branding Masterclass Bundle" title="Dr. Jerome Joseph LinkedIn Personal Branding Masterclass Bundle" className="h-[175px] md:h-[260px] m-auto rounded-xl" />
						</div>
					</div>
				</div>
			</div>
		</div>
  )
}
