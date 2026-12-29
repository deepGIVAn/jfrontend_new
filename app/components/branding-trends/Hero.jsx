import Button from "../Button";
import HeroSection from "./HeroSection";
import { FORM_ID } from "./trendsData";
import { useScrollTo } from "./useScrollTo";

const PAGE = {
	// One line on desktop. Two fixed lines on narrower screens, where one would run into the photo
	heroTitle: (
		<>
			<span className="block xl:inline">The Future of Branding</span>{" "}
			<span className="block xl:inline">Is Here.</span>
		</>
	),
	// Above the title. One line on desktop, and narrower screens break only between the parts.
	heroEyebrow: (
		<>
			<span className="whitespace-nowrap [font-weight:inherit]">Dr. Jerome Joseph |</span>{" "}
			<span className="whitespace-nowrap [font-weight:inherit]">Global Branding Expert<span className="max-lg:hidden"> |</span></span>{" "}
			<span className="whitespace-nowrap [font-weight:inherit]">International Keynote Speaker</span>
		</>
	),
	heroSubtitle: (
		<p className="font-normal text-white/90 leading-6 lg:text-xl lg:leading-8">
			5 Branding Trends That Will Shape the Future of Business, Leadership and Personal Brands
		</p>
	),
	heroImageAlt: "Dr. Jerome Joseph, global branding expert and international keynote speaker",
};

/* Tablets: smaller buttons so they fit the left column */
const TABLET_BUTTON = "md:max-lg:!px-4 md:max-lg:!text-sm";

/** The landing template's hero with the "Watch Dr. Jerome in action" video card. */
export default function Hero() {
	const scrollTo = useScrollTo();
	return (
		<HeroSection
			page={PAGE}
			actions={
				<div className="flex flex-wrap max-md:justify-center gap-4 md:max-lg:gap-3">
					<Button size="large" customclassName={TABLET_BUTTON} onClick={() => scrollTo(FORM_ID)}>
						Get Your Free 5 Branding Trends Report
					</Button>
				</div>
			}
		/>
	);
}
