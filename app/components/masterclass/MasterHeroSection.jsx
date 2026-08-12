// import React from 'react'
import { useState, lazy, Suspense } from 'react';
// import { AdvancedImage } from "@cloudinary/react";
// import { getCldImage } from "../../lib/cloud";
import { headingShadowSecondStyle } from "../../lib/utils";
import Button from "../Button";
import { useLenis } from "../LenisProvider";

const ContactPopup = lazy(() => import('../ContactPopup'));

const MasterHeroSection = () => {
	// const personal_hero = getCldImage(`images/meeting_hero_section_gceqtu`, 3000);
	// const master_hero_mobile = getCldImage(`images/masterclass_hero_mobile_oxyxfw`, 1000);
	
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
	const lenis = useLenis();

	const handleExploreClick = () => {
		setTimeout(() => {
			const element = document.getElementById('explore_masterclass') || document.getElementById('masterbrand');
			if (element) {
				if (lenis?.current) {
					lenis.current.scrollTo(element, { offset: -110, duration: 1.5 });
				} else {
					element.scrollIntoView({ behavior: 'smooth' });
				}
			}
		}, 100);
	};

	return (
	<div className="bg-dark-100 h-screen relative">
		<div className="absolute !z-0 !top-0 !right-0 max-h-[90vh] w-auto">
			<div className="relative">
				<img src="/images/meeting_hero_section_gceqtu.avif" alt="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" title="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" className="min-h-[90vh] max-h-[97vh] relative object-cover xl:right-[-10rem] hidden md:block" fetchPriority="high" />
				<img src="/images/masterclass_hero_mobile_oxyxfw.avif" alt="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" title="Dr. Jerome Joseph - AI and Branding Masterclasses Singapore" className="min-h-[90vh] max-h-[97vh] relative object-cover xl:right-[-10rem] md:hidden" fetchPriority="high"/>
				<div className="absolute inset-0 bg-gradient-to-t z-10 from-dark-100 to-transparent md:hidden"></div>
				<div className="absolute inset-0 bg-gradient-to-r z-10 from-dark-100 to-transparent hidden md:block"></div>
			</div>
		</div>
		<img src="/images/meeting_right_bottom.svg" alt="Masterclass Decor" title="Masterclass Decor" className="absolute right-0 z-0 bottom-[2vh] translate-y-[50%]" />
		<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
			<div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
					<div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
						<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-2xl" style={headingShadowSecondStyle}>
							Corporate Training in AI, Branding, Sales and Culture Transformation
						</h1>
						<div className="text-sm md:text-xl text-white/60 font-normal max-w-[60rem]">
							Inspiring, Engaging, and Transformative - Insights to Shape Your Brand&apos;s Future
						</div>
						<div className="flex flex-wrap items-center gap-4">
							<Button
								text="Explore Program"
								size="large"
								onClick={handleExploreClick}
							/>
							<Button
								text="Schedule a consultation"
								size="large"
								onClick={() => setIsContactPopupOpen(true)}
							/>
						</div>
					</div>
			</div>
		</div>

		{isContactPopupOpen && (
			<Suspense fallback={null}>
				<ContactPopup isOpen={isContactPopupOpen} onClose={() => setIsContactPopupOpen(false)} />
			</Suspense>
		)}
	</div>
	)
}

export default MasterHeroSection