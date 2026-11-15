// import React from 'react'

import BorderWrapper from "../common/BorderWrapper"
import SectionTitle from "../SectionTitle"

const Publicphotos = () => {
	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] px-4 xl:px-0">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto">
					<SectionTitle
						text="Publicity photos"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						High-quality promotional images for marketing and press.
					</div>
				</div>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-7xl 2xl:max-w-[1600px] m-auto">
					<div className="col-span-2 row-span-2">
						<BorderWrapper>
							<img loading="lazy" decoding="async" src="/images/download2.png" alt="Dr. Jerome Joseph Publicity Photo 1" title="Dr. Jerome Joseph Publicity Photo 1" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="col-span-1 row-span-1">
						<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/download4.png" alt="Dr. Jerome Joseph Publicity Photo 2" title="Dr. Jerome Joseph Publicity Photo 2" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="row-span-2">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/photo3_updated.jpg" alt="Dr. Jerome Joseph Publicity Photo 3" title="Dr. Jerome Joseph Publicity Photo 3" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="col-span-1 row-span-1">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/download3.png" alt="Dr. Jerome Joseph Publicity Photo 4" title="Dr. Jerome Joseph Publicity Photo 4" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="col-span-1 row-span-1">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/photo5_283.jpg" alt="Dr. Jerome Joseph Publicity Photo 5" title="Dr. Jerome Joseph Publicity Photo 5" className="w-full h-full rounded-lg md:rounded-xl object-cover"/>
						</BorderWrapper>
					</div>
					<div className="col-span-2 row-span-2 hidden md:block">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/photo6.png" alt="Dr. Jerome Joseph Publicity Photo 6" title="Dr. Jerome Joseph Publicity Photo 6" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="col-span-1 row-span-1">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/download5_uppdated.jpeg" alt="Dr. Jerome Joseph Publicity Photo 7" title="Dr. Jerome Joseph Publicity Photo 7" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="col-span-1 row-span-1">
						<BorderWrapper>
							<img loading="lazy" decoding="async" src="/images/download4jeromej.jpeg" alt="Dr. Jerome Joseph Publicity Photo 8" title="Dr. Jerome Joseph Publicity Photo 8" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
					<div className="col-span-1 row-span-1">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/download6.png" alt="Dr. Jerome Joseph Publicity Photo 9" title="Dr. Jerome Joseph Publicity Photo 9" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
					</BorderWrapper>
					</div>
					<div className="col-span-2 row-span-2 block md:hidden">
					<BorderWrapper>
						<img loading="lazy" decoding="async" src="/images/photo6.png" alt="Dr. Jerome Joseph Publicity Photo 10" title="Dr. Jerome Joseph Publicity Photo 10" className="w-full h-full rounded-lg md:rounded-xl object-cover" />
						</BorderWrapper>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Publicphotos