// import React from 'react'
// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage} from "../../lib/cloud"
import { headingShadowSecondStyle } from "../../lib/utils";

const MeetingHeroSection = () => {
	// const personal_hero = getCldImage(`images/meeting_hero_section_background_qmixja`, 3000);

	return (
	<div className="bg-dark-100 h-screen relative">
		<img src="/svg/about_svg.svg" alt="Meeting Planner Hero Background Decor" title="Meeting Planner Hero Background Decor" className="absolute !z-10 w-[120vh] hidden xl:block" />
		<img src="/svg/about1.svg" alt="Meeting Planner Vector Decor 1" title="Meeting Planner Vector Decor 1" className="absolute !z-20 top-[9vh] w-[20%] hidden xl:block" />
		<img src="/svg/about2.svg" alt="Meeting Planner Vector Decor 2" title="Meeting Planner Vector Decor 2" className="absolute !z-20 w-[15%] hidden xl:block" />
		<img src="/svg/about_vector1.svg" alt="Meeting Planner Vector Decor 3" title="Meeting Planner Vector Decor 3" className="absolute !z-20 w-[30%] hidden xl:block" />
		<img src="/svg/about_vector2.svg" alt="Meeting Planner Vector Decor 4" title="Meeting Planner Vector Decor 4" className="absolute !z-20 top-[9vh] w-[40%] hidden xl:block" />
		<div className="absolute !z-0 !top-0 !right-0 max-h-[90vh] w-auto">
			<div className="relative">
				<img src="/images/meeting_hero_section_background_qmixja.avif" alt="Dr. Jerome Joseph Meeting Planner Hero Image" title="Dr. Jerome Joseph Meeting Planner Hero Image" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover hidden md:block md:right-[-1rem]" />
				<img src="/images/meeting_mobile_hero_section_background_qmixja.avif" alt="Dr. Jerome Joseph Meeting Planner Hero Image" title="Dr. Jerome Joseph Meeting Planner Hero Image" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover md:right-[-1rem] md:hidden" />
				<div className="absolute inset-0 bg-gradient-to-r z-10 from-dark-100 to-transparent"></div>
			</div>
		</div>
		<img src="/images/meeting_right_bottom.svg" alt="Meeting Planner Bottom Decor" title="Meeting Planner Bottom Decor" className="absolute right-0 z-0 bottom-[2vh] translate-y-[50%]" />
		<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
			<div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
				<div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
					<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-2xl" style={headingShadowSecondStyle}>
						Meeting Planner Resources for Booking Dr. Jerome Joseph
					</h1>
					<div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
					Streamline Your Planning with Access to Essential Resources—All in One Place
					</div>
				</div>
			</div>
		</div>
	</div>
	)
}

export default MeetingHeroSection