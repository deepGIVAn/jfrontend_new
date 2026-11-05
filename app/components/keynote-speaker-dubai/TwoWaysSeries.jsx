import { useState, lazy, Suspense } from "react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import SeriesBlock from "./SeriesBlock";
import { KEYNOTE_PROGRAMS, MASTERCLASS_PROGRAMS } from "./seriesData";

const KeynoteSpeakerDubaiEnquiryPopup = lazy(
	() => import("./KeynoteSpeakerDubaiEnquiryPopup"),
);

export default function TwoWaysSeries() {
	const [enquiryOpen, setEnquiryOpen] = useState(false);
	const [enquiryProgramme, setEnquiryProgramme] = useState("Keynote");

	const openEnquiry = (programme) => {
		setEnquiryProgramme(programme);
		setEnquiryOpen(true);
	};

	return (
		<section className="w-full bg-dark-100 text-white relative" id="two-ways">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[50px] md:pt-[100px] pb-[28px] md:pb-[36px] px-4 xl:px-0">
				<div className="w-full m-auto">
					<SectionTitle
						text="Programmes"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-5xl font-bold mb-4"
					/>
					<p className="text-sm md:text-lg text-white/60 font-medium text-center max-w-6xl 2xl:max-w-[1200px] mx-auto">
						A keynote is a focused talk for your event audience. A masterclass
						gives a team more time to explore one topic through interactive work.
						Many events use both: a keynote for everyone, then a masterclass for
						the teams who need to build a skill.
					</p>
				</div>
			</div>

			<div id="keynote-series-areas" className="w-full relative">
				<SeriesBlock
					id="keynote-series"
					title="Eight Keynotes Built for Dubai’s Pace of Change"
					subtitle="For conferences, leadership events and wider audiences."
					programs={KEYNOTE_PROGRAMS}
					tightTop
				/>
				<SeriesBlock
					id="masterclass-series"
					title="Eight Masterclasses for Teams Ready to Build Skills"
					subtitle="For teams that want time to explore a topic through facilitated discussion and activities."
					programs={MASTERCLASS_PROGRAMS}
				/>
			</div>

			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-[40px] pb-[60px] md:pt-[50px] md:pb-[80px]">
				<div className="flex flex-wrap justify-center gap-4 md:gap-6">
					<div className="relative z-[1]">
						<Button
							text="Enquiry for Keynote Session"
							size="large"
							onClick={() => openEnquiry("Keynote")}
						/>
					</div>
					<div className="relative z-[1]">
						<Button
							text="Enquiry for Masterclass"
							size="large"
							onClick={() => openEnquiry("Masterclass")}
							customclassName="hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						/>
					</div>
				</div>
			</div>

			{enquiryOpen && (
				<Suspense fallback={null}>
					<KeynoteSpeakerDubaiEnquiryPopup
						isOpen={enquiryOpen}
						onClose={() => setEnquiryOpen(false)}
						defaultProgramme={enquiryProgramme}
					/>
				</Suspense>
			)}
		</section>
	);
}
