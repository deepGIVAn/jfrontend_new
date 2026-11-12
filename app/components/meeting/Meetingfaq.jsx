// import React from 'react'
import { useState } from "react";
import AnimatedTitle from "../AnimatedTitle"
import SectionTitle from "../SectionTitle"
import { IconChevronDown } from "@tabler/icons-react";
import { stripNofollowFromHtml, unwrapSelfLinks } from "../../utils/stripNofollowFromHtml";
// import Button from "../Button";

const Meetingfaq = ({ faqs }) => {
// 	const items = [
//     { 
//         title: "What is the process for booking Dr. Jerome Joseph as a keynote speaker?", 
//         content: <p>You can submit an inquiry through the form on this page or book a direct consultation. Once we understand your event needs, we'll confirm availability, discuss customization, and finalize all details.</p> 
//     },
//     { 
//         title: "What types of events does Dr. Jerome Joseph speak at?", 
//         content: <p>Dr. Jerome delivers keynotes and workshops for conferences, corporate events, leadership retreats, marketing summits, innovation forums, government programs, and team offsites globally.</p> 
//     },
//     { 
//         title: "Can Dr. Jerome Joseph tailor his keynote to our audience or industry?", 
//         content: <p>Yes. Every keynote or masterclass is fully customized to match your audience profile, industry focus, and event objectives. You can share your brief during a pre-event call or through our planner intake form.</p> 
//     },
//     { 
//         title: "Where can I download speaker materials like brochures and images?", 
//         content: <p>All downloadable resources—speaker introduction, brochures, high-res photos, and videos—are available right here on the <span className="text-[#44A8FF]">Meeting Planners</span> page under "Downloadable Resources".</p> 
//     },
//     { 
//         title: "What are the technical requirements for Dr. Jerome's presentations?", 
//         content: <p>We provide detailed AV and stage setup guidelines for both in-person and virtual events. These include microphone preferences, lighting, projection, and internet needs. Check the "Technical Requirements" section on this page.</p> 
//     },
//     { 
//         title: "Does Dr. Jerome Joseph offer hybrid or virtual presentations?", 
//         content: <p>Yes. Dr. Jerome is fully equipped for hybrid and virtual delivery across platforms like Zoom, Teams, and Google Meet. His sessions remain high-energy and interactive regardless of format.</p> 
//     },
//     { 
//         title: "Can we request a pre-event call or welcome video?", 
//         content: <p>Of course. A pre-event strategy call is included with most bookings. Welcome videos can also be arranged to build audience engagement before your event.</p> 
//     },
//     { 
//         title: "How soon should we secure a booking for our event?", 
//         content: <p>We recommend booking 2–3 months in advance, especially for international engagements or peak event seasons.</p> 
//     },
//     { 
//         title: "Is onsite tech support required during the event?", 
//         content: <p>While not mandatory, having a dedicated AV or technical contact is strongly encouraged to ensure a seamless experience. We also provide a tech run-through checklist prior to the event.</p> 
//     },
//     { 
//         title: "Are follow-up sessions or custom post-event packages available?", 
//         content: <p>Yes. We offer tailored follow-up options including coaching, internal workshops, and brand strategy sessions to extend the impact beyond the event.</p> 
//     }
// ];
	
	const [openIndices, setOpenIndices] = useState([]);
	
	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};
	
	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[20px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
							text="Frequently Asked Questions (FAQs)"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					/>
					<AnimatedTitle
						title="Answers to Your Most Common Queries"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Explore quick answers to common questions about booking and preparing for your event:
					</div>
				</div>
				<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto mt-6 md:mt-12 mb-12" id="faqs">
					{faqs.map((item, index) => (
						<div key={`mfaq_${index}`} className="bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl">
						<button
							onClick={() => toggleAccordion(index)}
							className={`w-full px-5 md:px-8 pt-4 md:pt-6 ${openIndices.includes(index) ? "" : "pb-4 md:pb-6"} transition-[padding] duration-300 text-left text-sm md:text-md flex justify-between items-start gap-4`}
						>
							{item?.question}
							<div className="min-w-5">
								<IconChevronDown size={20} className={`transition-transform duration-300 ${
									openIndices.includes(index) ? "rotate-180" : "rotate-0"
								}`}/>
							</div>
						</button>
						<div
							className={`grid transition-[grid-template-rows,padding] duration-300 ease-in-out px-5 md:px-8 ${
								openIndices.includes(index) ? "grid-rows-[1fr] pb-4 md:pb-6" : "grid-rows-[0fr]"
							}`}
						>
							<div className="overflow-hidden">
								<div className="pt-2 md:pt-4 text-white/60 text-xs md:text-[14px]" dangerouslySetInnerHTML={{ __html: unwrapSelfLinks(stripNofollowFromHtml(item?.answer), "/meeting-planners") }}>
								</div>
							</div>
						</div>
					</div>
				))}
				</div>
				{/* <div className="flex flex-col justify-center items-center">
					<Button text="View All FAQs" size="large"/>
				</div> */}
			</div>
		</div>
	)
}

export default Meetingfaq