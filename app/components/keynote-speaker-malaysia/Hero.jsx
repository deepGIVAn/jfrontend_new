import HeroSection from "./HeroSection";
import AvailabilityButton from "./AvailabilityButton";
import Cta from "./Cta";

/* Tablets: both buttons fit side by side in the left column */
const TABLET_BUTTON = "md:max-lg:!px-4 md:max-lg:!text-sm whitespace-nowrap";

const PAGE = {
	// "Keynote Speaker in Malaysia" always stays on one line, at every screen size
	heroTitle: (
		<span className="block max-sm:text-[min(1.5rem,5.6vw)] max-sm:leading-tight md:max-w-[34rem] lg:max-w-[40rem]">
			<span className="whitespace-nowrap">Keynote Speaker in Malaysia</span>{" "}
			<span className="block whitespace-nowrap">for AI, Branding, Sales</span>{" "}
			<span className="block whitespace-nowrap">and Leadership</span>
		</span>
	),
	heroSubtitle:
		"From 500 business people at PDX 2026 in Penang to AIA's financial planners in Kuala Lumpur, Dr. Jerome Joseph helps Malaysian audiences understand what is changing and what to do next.",
	heroImageAlt: "Best keynote speaker in Malaysia, Dr. Jerome Joseph, speaking on stage to a full auditorium",
};

/** The landing template's hero and video card, with this page's copy and buttons. */
export default function Hero() {
	return (
		<HeroSection
			page={PAGE}
			actions={
				<div className="flex flex-wrap gap-4 md:max-lg:gap-3">
					<AvailabilityButton className={TABLET_BUTTON} />
					<Cta to="#recent-work" className={TABLET_BUTTON}>See Recent Work</Cta>
				</div>
			}
		/>
	);
}
