// import React from 'react'

import { useState } from "react";
import SectionTitle from "../SectionTitle"
import { IconChevronDown } from "@tabler/icons-react";
import { stripNofollowFromHtml } from "../../utils/stripNofollowFromHtml";
// import { Link } from "@remix-run/react";
// import { Routespath } from "../../lib/routes";

const Faq = ({ faqs }) => {
	// const items = [
    // { 
    //     title: "How can I book Dr. Jerome Joseph as a keynote speaker for my event?", 
    //     content: <p>You can fill out the contact form on this page or book a direct consultation using the calendar tool. Our team will respond within 24 hours to confirm availability and explore your event needs.</p> 
    // },
    // { 
    //     title: "What topics does Dr. Jerome Joseph speak on?", 
    //     content: <p>Dr. Jerome specializes in keynote sessions on branding, leadership, personal branding, AI transformation, customer experience, and corporate culture. Each talk is customized for your audience and event theme.</p> 
    // },
    // { 
    //     title: "Is Dr. Jerome Joseph available for events outside of Singapore?", 
    //     content: <p>Yes. Dr. Jerome regularly delivers keynotes and masterclasses across Asia, the Middle East, and globally—including cities like Dubai, Mumbai, Kuala Lumpur, Riyadh, and Doha.</p> 
    // },
    // { 
    //     title: "Does Dr. Jerome offer virtual or hybrid keynote sessions?", 
    //     content: <p>Absolutely. Dr. Jerome is equipped to deliver impactful virtual and hybrid sessions tailored for remote teams and international conferences.</p> 
    // },
    // { 
    //     title: "How far in advance should we book to secure a date?", 
    //     content: <p>We recommend reaching out at least 2-3 months in advance to secure preferred dates, especially for large-scale events or international travel.</p> 
    // },
    // { 
    //     title: "Can the keynote or masterclass be tailored to our industry or team needs?", 
    //     content: <p>Yes. Every program—whether it&apos;s on AI, branding, leadership, or sales—is tailored to align with your business goals, audience profile, and industry challenges.</p> 
    // },
    // { 
    //     title: "What types of organizations does Dr. Jerome work with?", 
    //     content: <p>He works with Fortune 500 companies, SMEs, government bodies, educational institutions, and high-growth startups across sectors like finance, healthcare, telecom, retail, and tech.</p> 
    // },
    // { 
    //     title: "Does Dr. Jerome Joseph offer corporate training or only keynote speeches?", 
    //     content: <p>In addition to keynote speaking, Dr. Jerome conducts masterclasses, workshops, personal branding coaching, and strategic advisory programs for leadership and team development.</p> 
    // },
    // { 
    //     title: "Where can I find brochures, past client testimonials, or videos?", 
    //     content: <p>Visit our <Link to={Routespath.meeting} prefetch="intent" className="text-[#44A8FF]">Meeting Planners</Link> page for downloadable brochures, videos, and speaker introductions to help plan your event.</p> 
    // },
    // { 
    //     title: "Is there a way to speak directly with Dr. Jerome before the event?", 
    //     content: <p>Yes. Once your inquiry is confirmed, a pre-event strategy call with Dr. Jerome can be scheduled to align on goals, audience, and custom messaging.</p> 
    // }
	// ];

	const [openIndices, setOpenIndices] = useState([]);

	const toggleAccordion = (index) => {
	setOpenIndices((prev) =>
		prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
	);
	};

	return (
		<div className="text-white bg-dark-100 relative">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[60px] md:py-[80px] px-4 xl:px-0">
						<div className="max-w-5xl 2xl:max-w-6xl m-auto">
								<SectionTitle
									text="Frequently Asked Questions (FAQs)"
									className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
								/>
								<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
										See what drives his passion for branding and customer experience, and his core values that guides his work that helps organizations and individuals elevate their brand presence and give a human touch.
								</div>        
						</div>
					<div>
					<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto mt-6 md:mt-12">
					{faqs.map((item, index) => (
					<div key={`faq_${index}`} className="bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl">
						<button
						onClick={() => toggleAccordion(index)}
						className={`w-full px-5 md:px-8 pt-4 md:pt-6 ${openIndices.includes(index) ? "" : "pb-4 md:pb-6"} transition-[padding] duration-300 text-left text-sm flex justify-between items-start gap-4`}
						>
						{item.question}
						<div className="min-w-5">
							<IconChevronDown size={20} className={`transition-transform duration-300 ${
								openIndices.includes(index) ? "rotate-180" : "rotate-0"
							}`}  />
							</div>
						</button>
						<div
							className={`grid transition-[grid-template-rows,padding] duration-300 ease-in-out px-5 md:px-8 ${
							openIndices.includes(index) ? "grid-rows-[1fr] pb-4 md:pb-6" : "grid-rows-[0fr]"
							}`}
						>
							<div className="overflow-hidden">
								<div className="pt-2 md:pt-4 text-white/60 text-xs md:text-[14px]" dangerouslySetInnerHTML={{ __html: stripNofollowFromHtml(item.answer) }}>
								</div>
							</div>
						</div>
					</div>
					))}
			</div>					
			</div>
				</div>
		</div>
	)
}

export default Faq