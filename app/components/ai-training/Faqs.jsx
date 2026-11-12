import { useState } from "react";
import SectionTitle from "../SectionTitle";
import { IconChevronDown } from "@tabler/icons-react";
import { sanitizeHttpLinks } from "../../utils/sanitizeHttpLinks";

const faqs = [
	{
		question: "What is AI training for corporates in Singapore?",
		answer:
			"AI training for corporates in Singapore helps organisations and teams understand the business impact of artificial intelligence and apply it responsibly across functions.",
	},
	{
		question: "Who should attend corporate AI training?",
		answer:
			"This training is suitable for corporate leaders, managers, teams, and decision-makers across industries.",
	},
	{
		question:
			"How is corporate AI training different from technical AI courses?",
		answer:
			"Corporate AI training focuses on business understanding and practical application, while technical courses focus on tools, coding, or development.",
	},
	{
		question: "Is this AI training suitable for non-technical corporate teams?",
		answer:
			"Yes. The training is designed for non-technical professionals and focuses on clarity and real-world business relevance.",
	},
	{
		question: "What business areas does AI training for companies cover?",
		answer:
			"The training covers decision-making, productivity, customer experience, leadership alignment, and organisational readiness.",
	},
	{
		question: "Why is AI training important for companies in Singapore?",
		answer:
			"AI is reshaping how businesses operate in Singapore. Organisations need AI understanding to remain competitive and future-ready.",
	},
	{
		question: "Does this AI training help with organisational transformation?",
		answer:
			"Yes. The training supports responsible AI adoption and helps teams align technology with business strategy.",
	},
	{
		question:
			"Is this AI training relevant for multinational companies based in Singapore?",
		answer:
			"Yes. The training is designed for organisations operating in Singapore as well as across regional and global markets.",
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
						text="Frequently Asked Questions (FAQs)"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-3 md:mb-4"
					/>
					<p className="uppercase text-white/80 text-center text-sm md:text-base font-semibold tracking-wide mb-4 md:mb-6">
						Answers to Your Most Common Queries
					</p>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						See what drives his passion for branding and customer
						experience, and his core values that guides his work that
						helps organizations and individuals elevate their brand
						presence and give a human touch.
					</div>
				</div>
				<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto" id="faqs">
					{faqs.map((item, index) => (
						<div
							key={`ai_faq_${index}`}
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
											openIndices.includes(index)
												? "rotate-180"
												: "rotate-0"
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
