// import React from 'react'
// import { getCldImage } from "../../lib/cloud";
import { headingShadowSecondStyle } from "../../lib/utils";
// import { AdvancedImage } from '@cloudinary/react';

export default function BookHeroSection() {
	// const book_hero = getCldImage('images/books_listing_image_fmkkfd', 2000);

	return (
		<div className='bg-dark-100 h-screen relative'>
			<img src="/svg/vlog_top.svg" loading="lazy" className="absolute top-0 !w-full" alt="Books and Toolkits Decor" title="Books and Toolkits Decor" />
			<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
				<div className="flex lg:flex-row flex-col-reverse justify-between items-end md:items-center h-screen">
					<div className="flex flex-col gap-[16px] md:gap-8 px-4 xl:px-0 mb-12 lg:mb-0">
						<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold leading-none md:leading-[42px] max-w-4xl"
							style={headingShadowSecondStyle}
						>
							Books on AI, Branding, Sales and Personal Branding by Dr. Jerome Joseph
						</h1>
						<div className="text-sm md:text-xl text-white/60 font-normal max-w-[35rem]">
							Access the resources you need to master branding, leadership, and personal development.
						</div>
					</div>
					<div className="mt-36 lg:mt-0 w-full lg:w-auto lg:max-w-[30%] flex justify-center lg:justify-end">
						<div className="relative overflow-hidden rounded-xl">
							<img src="/images/books_listing_image_fmkkfd.avif" alt="Dr. Jerome Joseph - Books and Strategic Toolkits" title="Dr. Jerome Joseph - Books and Strategic Toolkits" className="max-w-[70%] m-auto lg:max-w-[100%]" />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
