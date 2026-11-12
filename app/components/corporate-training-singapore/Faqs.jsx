import { useState } from "react";
import SectionTitle from "../SectionTitle";
import { IconChevronDown } from "@tabler/icons-react";
import { sanitizeHttpLinks } from "../../utils/sanitizeHttpLinks";

const faqs = [
	{
		question: "Who is this corporate training for?",
		answer:
			"Programmes are designed for leadership teams, sales and client-facing teams, marketing professionals and organisations working on brand, culture or customer experience. HR and L&D teams can discuss a programme for a particular department or several teams.",
	},
	{
		question: "Can training be run in-house or online?",
		answer:
			"Yes. Programmes can be delivered for your organisation in person or online. The activities and timing are adapted to the delivery format and agreed learning goals.",
	},
	{
		question: "What is the difference between a keynote and a workshop?",
		answer:
			"A keynote introduces ideas and sets direction. A workshop gives participants time to practise skills, discuss real situations and receive feedback. The right choice depends on your goal, rather than audience size alone.",
	},
	{
		question: "How long does a programme take?",
		answer:
			"Keynotes typically run for 45–90 minutes. Workshops can run for half a day, one day or two days. A longer programme can combine sessions, coaching and application over time.",
	},
	{
		question: "How many people can attend?",
		answer:
			"The recommended group size depends on the topic and the amount of practice and feedback required. Share your expected attendance so the team can recommend a suitable format and facilitation plan.",
	},
	{
		question: "How much does corporate training cost?",
		answer:
			"Fees depend on the programme, duration, level of customisation, delivery format and any coaching or licensing included. Share your requirements for a proposal setting out the fee and scope.",
	},
	{
		question: "How can we assess whether the training has worked?",
		answer:
			"Start with clear learning goals. Practical exercises, participant feedback and agreed actions can help assess learning. For longer programmes, discuss follow-up reviews and relevant workplace measures when agreeing the scope.",
	},
	{
		question: "Are any programmes WSQ-accredited?",
		answer:
			'Selected programmes are offered separately through Global Brand Academy. Examples include Brand Mastery and the AI-Driven Digital Marketing Masterclass. Accreditation, course availability and funding eligibility depend on the specific course and current requirements. View <a href="https://theglobalbrandacademy.com/branding-course-singapore" target="_blank" rel="noreferrer" class="text-[#8DC8FF] hover:underline underline-offset-2 font-semibold">Brand Mastery</a>, <a href="https://theglobalbrandacademy.com/ai-digital-marketing-course-singapore" target="_blank" rel="noreferrer" class="text-[#8DC8FF] hover:underline underline-offset-2 font-semibold">AI-Driven Digital Marketing</a> and funding information.',
	},
	{
		question: "Do you work with teams outside Singapore?",
		answer:
			"Yes. Dr. Jerome is based in Singapore and has delivered programmes in 41 countries. Regional programmes can be adapted for different markets and delivered in person or online.",
	},
];

const Faqs = () => {
	const [openIndices, setOpenIndices] = useState([]);

	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};

	return (
		<div className="text-white bg-dark-100 relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[60px] px-4 xl:px-0 relative z-10">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
						text="Frequently Asked Questions"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-8 md:mb-12"
					/>
				</div>
				<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto" id="faqs">
					{faqs.map((item, index) => (
						<div
							key={`mfaq_${index}`}
							className="bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl"
						>
							<button
								type="button"
								onClick={() => toggleAccordion(index)}
								className={`w-full px-5 md:px-8 pt-4 md:pt-6 ${openIndices.includes(index) ? "" : "pb-4 md:pb-6"} transition-[padding] duration-300 text-left text-sm md:text-md flex justify-between items-start gap-4`}
							>
								{item.question}
								<div className="min-w-5">
									<IconChevronDown
										size={20}
										className={`transition-transform duration-300 ${
											openIndices.includes(index) ? "rotate-180" : "rotate-0"
										}`}
									/>
								</div>
							</button>
							<div
								className={`grid transition-[grid-template-rows,padding] duration-300 ease-in-out px-5 md:px-8 ${
									openIndices.includes(index)
										? "grid-rows-[1fr] pb-4 md:pb-6"
										: "grid-rows-[0fr]"
								}`}
							>
								<div className="overflow-hidden">
									<div
										className="pt-2 md:pt-4 text-white/60 text-xs md:text-[14px] leading-relaxed"
										dangerouslySetInnerHTML={{
											__html: sanitizeHttpLinks(item.answer),
										}}
									/>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Faqs;
