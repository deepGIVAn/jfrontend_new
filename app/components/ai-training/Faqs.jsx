import { useState } from "react";
import SectionTitle from "../SectionTitle";
import { IconChevronDown } from "@tabler/icons-react";
import { sanitizeHttpLinks } from "../../utils/sanitizeHttpLinks";

const GBA_LINK_CLASS =
	"text-[#8DC8FF] hover:underline underline-offset-2 font-medium";

const faqs = [
	{
		question:
			"What is the difference between the AI Keynote Series and AI Masterclass Series?",
		answer:
			"A keynote is a focused talk for an event audience. A masterclass gives a team more time for interactive learning around a selected topic. The format and programme scope are agreed before the programme is finalised.",
	},
	{
		question: "What does the AI training cover?",
		answer:
			"The topic depends on the selected programme. AI training Singapore covers AI Mastery, AI and the Future of Work, AI-Driven Marketing, AI-Driven Sales, AI-Driven Branding, AI-Driven Content Marketing, AI-Driven Personal Branding and The Future of Selling™.",
	},
	{
		question: "Who should attend?",
		answer:
			"The programmes are for business leaders, managers, teams and organisations that want to connect AI with their work and business priorities.",
	},
	{
		question: "Is this a technical AI course?",
		answer:
			"No. This is business-focused corporate AI training for leaders and teams. It is not a coding, engineering or technical certification course.",
	},
	{
		question:
			"Will participants use AI tools or complete hands-on exercises?",
		answer:
			"That depends on the selected programme. Tools, activities and participant outputs are confirmed in the agreed scope. Not every keynote or masterclass includes the same practical exercises.",
	},
	{
		question: "Do participants need prior AI experience?",
		answer:
			"Prerequisites depend on the selected programme. The expected level is confirmed when the programme is scoped.",
	},
	{
		question: "How long is the training?",
		answer:
			"Duration depends on the programme and scope. The proposed length is confirmed with the organisation; there is no single duration for every AI programme.",
	},
	{
		question: "Can the programme be tailored?",
		answer:
			"Yes. The learning focus can be shaped around your objectives, participant roles and business context. The final scope is agreed before delivery.",
	},
	{
		question: "Is this WSQ or SkillsFuture-funded?",
		answer: `Jerome Joseph’s corporate AI programmes on this page are separate from Global Brand Academy’s scheduled WSQ courses. For official course titles, references and current dates or funding eligibility, see the GBA course pages below.<br/><br/><a class="${GBA_LINK_CLASS}" href="https://theglobalbrandacademy.com/ai-digital-marketing-course-singapore" target="_blank" rel="noopener noreferrer">AI-Driven Digital Marketing: Mastering the Future</a> — TGS-2024041327 (16.25 hours, 2 days)<br/><br/><a class="${GBA_LINK_CLASS}" href="https://theglobalbrandacademy.com/ai-content-marketing-course-singapore" target="_blank" rel="noopener noreferrer">AI-Infused Content Marketing – From Concept to Execution</a> — TGS-2024051330 (16 hours, 2 days)`,
	},
	{
		question: "Is the training available in Singapore?",
		answer:
			"Yes. AI training Singapore is available for organisations. Delivery location, format and availability are confirmed for each engagement.",
	},
	{
		question: "How do we choose a programme?",
		answer:
			"Start with the business priority and the people who need to learn. Share these with the team to discuss a suitable programme and format.",
	},
];

const Faqs = () => {
	const [openIndices, setOpenIndices] = useState([]);

	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index)
				? prev.filter((i) => i !== index)
				: [...prev, index],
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
							key={`ai_faq_${index}`}
							className="px-5 md:px-8 py-4 md:py-6 bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl"
						>
							<button
								type="button"
								onClick={() => toggleAccordion(index)}
								className="w-full text-left text-sm md:text-md flex justify-between items-start gap-4"
							>
								{item.question}
								<div className="min-w-5">
									<IconChevronDown
										size={20}
										className={`transition-transform duration-300 ${
											openIndices.includes(index)
												? "rotate-180"
												: "rotate-0"
										}`}
									/>
								</div>
							</button>
							<div
								className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
									openIndices.includes(index)
										? "grid-rows-[1fr]"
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
