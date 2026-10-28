import { useState, lazy, Suspense } from "react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import SeriesBlock from "./SeriesBlock";
import { KEYNOTE_PROGRAMS, MASTERCLASS_PROGRAMS } from "./seriesData";

const AiTrainingEnquiryPopup = lazy(() => import("./AiTrainingEnquiryPopup"));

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
						text="Two Formats for Corporate AI Training"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
					/>
					<p className="text-sm md:text-lg text-white/60 font-medium text-center max-w-6xl 2xl:max-w-[1200px] mx-auto">
						AI training Singapore is delivered in two formats, matched to audience
						and purpose: a keynote for an event, or an interactive masterclass for
						a team. A keynote is a focused event talk. A masterclass gives a
						group more time to explore a selected topic.
					</p>
				</div>
			</div>

			<div id="ai-series-areas" className="w-full relative">
				<SeriesBlock
					id="ai-keynote-series"
					title="AI Keynote Series"
					subtitle="For conferences, leadership events and wider audiences. Dr. Jerome presents a focused perspective shaped around the event, its audience and the selected keynote topic."
					programs={KEYNOTE_PROGRAMS}
					tightTop
				/>
				<SeriesBlock
					id="ai-masterclass-series"
					title="AI Masterclass Series"
					subtitle="For teams that want time to explore an AI topic through facilitated discussion and activities. The topic and depth are selected with the organisation; confirm the specific tools, exercises, outputs and duration in the proposal."
					programs={MASTERCLASS_PROGRAMS}
				/>
			</div>

			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-[40px] pb-[60px] md:pt-[50px] md:pb-[80px]">
				<div className="flex flex-wrap justify-center gap-4 md:gap-6">
					<div className="relative z-[1]">
						<Button
							text="Enquiry for AI Keynote Session"
							size="large"
							onClick={() => openEnquiry("Keynote")}
						/>
					</div>
					<div className="relative z-[1]">
						<Button
							text="Enquiry for AI Training for Masterclass"
							size="large"
							onClick={() => openEnquiry("Masterclass")}
							customclassName="hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						/>
					</div>
				</div>
			</div>

			{enquiryOpen && (
				<Suspense fallback={null}>
					<AiTrainingEnquiryPopup
						isOpen={enquiryOpen}
						onClose={() => setEnquiryOpen(false)}
						defaultProgramme={enquiryProgramme}
					/>
				</Suspense>
			)}
		</section>
	);
}
