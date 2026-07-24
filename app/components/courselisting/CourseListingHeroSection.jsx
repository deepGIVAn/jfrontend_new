// import { AdvancedImage } from "@cloudinary/react";
import { headingShadowSecondStyle } from "../../lib/utils";
// import { getCldImage } from "../../lib/cloud";

export default function CourseListingHeroSection() {
	// const ai_hero = getCldImage('images/1a_1_1_smpnkz', 2500);

	return (
		<div className="bg-dark-100 h-screen relative">
			<div className="absolute !z-0 !top-0 !right-0 min-h-[80vh] w-auto">
				<div className="!relative">
					<img src="/images/1a_1_1_smpnkz.avif" alt="Dr. Jerome Joseph Online Academy Courses Hero" title="Dr. Jerome Joseph Online Academy Courses Hero" className="min-h-[60vh] object-cover md:min-h-[80vh] md:hidden" />
					<img src="/images/1a_1_1_smpnkz.avif" alt="Dr. Jerome Joseph Online Academy Courses Hero" title="Dr. Jerome Joseph Online Academy Courses Hero" className="min-h-[60vh] object-cover md:min-h-[80vh] hidden md:block" />
					<div className="absolute inset-0 bg-gradient-to-r z-10 from-dark-100 to-transparent hidden md:block"></div>
					<div className="absolute top-[40vh] inset-0 bg-gradient-to-t z-10 from-dark-100 to-transparent block md:hidden h-[20vh]"></div>
				</div>
			</div>
			<img src="/images/ai_left_hero.svg" alt="Online Academy Background Decor" title="Online Academy Background Decor" className="absolute right-0 z-0 bottom-0 translate-y-[36%]" />
			<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
				<div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
						<div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
							<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-4xl"
								style={headingShadowSecondStyle}
							>
								Online Courses in AI, Branding, <br/> Sales and Personal Branding
							</h1>
							<div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
								Access Cutting-Edge Courses in Branding, Leadership, Sales, and AI.
							</div>
						</div>
					</div>
			</div>
		</div>
	)
}
