// import { AdvancedImage } from "@cloudinary/react"
// import { getCldImage } from "../../lib/cloud"
import Button from "../Button";
import { headingShadowSecondStyle } from "../../lib/utils";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const AboutHeroSection = () => {
	// const about_hero = getCldImage(`images/about_herobackground_vetcso`, 3000);
	// const about_hero_mobile = getCldImage(`images/about_hero_mobile_uyd3hz`, 1000);

	return (
		<div className="h-[100vh] w-full bg-dark-100 relative !overflow-hidden">
			<img src="/svg/about_svg.svg" alt="Dr. Jerome Joseph - About Global Brand Guru and Keynote Speaker" title="Dr. Jerome Joseph - About Global Brand Guru and Keynote Speaker" className="absolute !z-10 w-[120vh] hidden md:block" />
			<img src="/svg/about1.svg" alt="AI Speaker Trainer Programs Singapore" title="AI Speaker Trainer Programs Singapore" className="absolute !z-20 top-[9vh] w-[20%] hidden md:block"  />
			<img src="/svg/about2.svg" alt="AI Keynote speaker Singapore and Branding Expert" title="AI Keynote speaker Singapore and Branding Expert" className="absolute !z-20 w-[15%] hidden md:block" />
			<img src="/svg/about_vector1.svg" alt="Keynote Speaker Asia - Dr. Jerome Joseph" title="Keynote Speaker Asia - Dr. Jerome Joseph" className="absolute !z-20 w-[30%] hidden md:block" />
			<img src="/svg/about_vector2.svg" alt="Personal branding keynote and AI Innovation" title="Personal branding keynote and AI Innovation" className="absolute !z-20 top-[9vh] w-[40%] hidden md:block" />

			<div className="absolute !z-0 !top-0 !right-0 w-full md:w-auto max-h-[100vh] md:max-h-[90vh]">
				<div className="relative w-full h-full">
					<img src="/images/about_herobackground_vetcsoo.avif" alt="Dr. Jerome Joseph - Top Global Brand Consultant and Keynote Speaker" title="Dr. Jerome Joseph - Top Global Brand Consultant and Keynote Speaker"  className="min-h-[90vh] max-h-[100vh] relative w-full object-cover hidden md:block" />
					<img src="/images/about_hero_mobile_uyd3hzz.avif" alt="Dr. Jerome Joseph - Top Global Brand Consultant and Keynote Speaker" title="Dr. Jerome Joseph - Top Global Brand Consultant and Keynote Speaker" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover object-top md:hidden" />
					{/* <AdvancedImage cldImg={about_hero} loading="lazy" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover hidden md:block" /> */}
					{/* <AdvancedImage cldImg={about_hero_mobile} loading="lazy" className="min-h-[90vh] max-h-[100vh] relative w-full object-cover md:hidden" /> */}
					<div className="absolute inset-0 bg-gradient-to-t z-10 from-dark-100 via-transparent to-transparent block md:hidden"></div>
				</div>
			</div>

			{/* <AdvancedImage cldImg={about_hero} loading="lazy" className="absolute !z-0 !top-0 !right-0 max-h-[100vh]" /> */}

			<img src="/svg/about_left_down.svg" alt="Dr. Jerome Joseph Branding Legacy and Global Success" title="Dr. Jerome Joseph Branding Legacy and Global Success" className="absolute !z-20 left-0 bottom-0 w-[90%] translate-y-[40%]" />
			<img src="/svg/about_right_down.svg" alt="Dr. Jerome Joseph - Impacting 1.2 Million Lives Worldwide" title="Dr. Jerome Joseph - Impacting 1.2 Million Lives Worldwide" className="absolute !z-20 right-0 xl:right-[-20rem] 2xl:right-[-20rem] bottom-0 w-[92%] h-auto translate-y-[48%]" />
			<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
				<div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
					<div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
						<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-4xl"
							style={headingShadowSecondStyle}
						>
							About Dr. Jerome Joseph - Global AI Keynote Speaker, AI Innovator and Global Brand Thought Leader
						</h1>
						<div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
							Global Brand Expert | Hall of Fame Speaker | Author of 12 Bestsellers
						</div>
						<div>
							<Link to={`${Routespath.contact}`} prefetch="intent">
								<Button text="Transform Your Brand - Book Now" size="large" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default AboutHeroSection