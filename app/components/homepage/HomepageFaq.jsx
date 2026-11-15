import { useState } from "react";
import SectionTitle from "../SectionTitle";
import { IconChevronDown } from "@tabler/icons-react";

const FAQS = [
	{
		q: "What should I include when I enquire?",
		a: "Your event date, venue or format, audience size and profile, the theme, and the outcome you want from the session. Your date is checked first, then the keynote is shaped around your audience and goals.",
	},
	{
		q: "What does a keynote speaker in Singapore cost?",
		a: "Fees depend on the date, the length of the session, the audience and whether it is in person or virtual. Share your event details and you will receive a clear quote.",
	},
	{
		q: "What topics does Dr Jerome speak on?",
		a: "Seven keynote series cover Brand Transformation, Personal Branding, Culture and Leadership Transformation, Customer Experience, Sales, AI and Digital, and Motivation. The most requested sessions in Singapore right now cover how AI is reshaping leadership, selling and brand strategy.",
	},
	{
		q: "How long is a keynote, and can it be tailored to our industry?",
		a: "Keynotes run from 45 to 90 minutes. Every session is built around your audience, your industry and the outcome you want, rather than delivered from a fixed script.",
	},
	{
		q: "Which events does Dr Jerome speak at?",
		a: "Corporate conferences, leadership summits, sales kick-offs and annual company events across Singapore, Asia and the Middle East, in person, virtually or in a hybrid format.",
	},
	{
		q: "How far ahead should we book?",
		a: "We recommend two to three months ahead to secure your preferred date, especially for large events. Shorter notice is sometimes possible, so it is worth asking.",
	},
];

const faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: FAQS.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: { "@type": "Answer", text: f.a },
	})),
};

export default function HomepageFaq() {
	const [openIndices, setOpenIndices] = useState([]);

	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
		);
	};

	return (
		<section id="faq" aria-labelledby="homepage-faq-heading" className="text-white bg-dark-100 relative">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[60px] px-4 xl:px-0 relative z-10">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
						id="homepage-faq-heading"
						text="Planning an event starts here"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-8 md:mb-12"
					/>
				</div>
				<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto" id="faqs">
					{FAQS.map((item, index) => (
						<div
							key={item.q}
							className="bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl"
						>
							<button
								type="button"
								onClick={() => toggleAccordion(index)}
								aria-expanded={openIndices.includes(index)}
								className={`w-full px-5 md:px-8 pt-4 md:pt-6 ${openIndices.includes(index) ? "" : "pb-4 md:pb-6"} transition-[padding] duration-300 text-left text-sm md:text-md flex justify-between items-start gap-4`}
							>
								{item.q}
								<div className="min-w-5">
									<IconChevronDown
										size={20}
										aria-hidden="true"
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
									<p className="pt-2 md:pt-4 text-white/60 text-xs md:text-[14px] leading-relaxed">
										{item.a}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
