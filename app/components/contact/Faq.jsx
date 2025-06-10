// import React from 'react'

import { useState } from "react";
import SectionTitle from "../SectionTitle"
import { IconChevronDown } from "@tabler/icons-react";

const Faq = () => {
	const items = [
	{ title: "How do I book Dr. Jerome Joseph for an event?", content: <p>Visit our <span className="text-[#44A8FF]">Meeting Planners</span> Page for resources like brochures and videos, or fill out the Contact Form to inquire about availability and topics.</p> },
	{ title: "What topics does Dr. Jerome Joseph cover?", content: <p>Visit our Meeting Planners Page for resources like brochures and videos, or fill out the Contact Form to inquire about availability and topics.</p> },
	{ title: "Can I request a custom presentation?", content: <p>Visit our Meeting Planners Page for resources like brochures and videos, or fill out the Contact Form to inquire about availability and topics.</p> },
	{ title: "How far in advance should I book?", content: <p>Visit our Meeting Planners Page for resources like brochures and videos, or fill out the Contact Form to inquire about availability and topics.</p> },
	{ title: "Who does Dr. Jerome Joseph provide Personal Brand Coaching for?", content: <p>Visit our Meeting Planners Page for resources like brochures and videos, or fill out the Contact Form to inquire about availability and topics.</p> },
	{ title: "What types of companies need Dr. Jerome Joseph's Strategic Advisory services?", content: <p>Visit our Meeting Planners Page for resources like brochures and videos, or fill out the Contact Form to inquire about availability and topics.</p> },
  ];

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
				  {items.map((item, index) => (
					<div key={`faq_${index}`} className="px-5 md:px-8 py-4 md:py-6 bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl">
					  <button
						onClick={() => toggleAccordion(index)}
						className="w-full text-left text-sm flex justify-between items-start gap-4"
					  >
						{item.title}
						<div className="min-w-5">
										<IconChevronDown size={20} className={`transition-transform duration-300 ${
																				openIndices.includes(index) ? "rotate-180" : "rotate-0"
																			}`}  />
									</div>
					  </button>
					  <div
								  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
									openIndices.includes(index) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
								  }`}
								>
								  <div className="overflow-hidden"><div className="pt-2 md:pt-4 text-white/60 text-xs md:text-[14px]">{item.content}</div></div>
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