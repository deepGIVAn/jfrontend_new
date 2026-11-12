import { useState } from "react";
import SectionTitle from "../SectionTitle";
import { IconChevronDown } from "@tabler/icons-react";
import { sanitizeHttpLinks } from "../../utils/sanitizeHttpLinks";

const LINK_CLASS =
	"text-[#8DC8FF] hover:underline underline-offset-2 font-medium";

const faqs = [
	{
		question: "Has Dr. Jerome spoken at keynote events in Dubai?",
		answer:
			"Yes. Dr. Jerome has travelled to Dubai to speak at keynote events. He is based in Singapore and travels for conferences, leadership events and company events.",
	},
	{
		question: "What do the keynotes cover?",
		answer: `Four themes: brand, sales, leadership and AI. The eight keynotes are listed above, each with its own synopsis. You can also <a class="${LINK_CLASS}" href="/keynotes">browse all of his keynotes</a>.`,
	},
	{
		question: "Who is this keynote right for?",
		answer:
			"Event organisers, CEOs and senior leaders, sales teams, marketing and brand teams, and HR and learning heads.",
	},
	{
		question: "Should we choose a keynote or a masterclass?",
		answer:
			"A keynote is a focused talk for your whole event audience. A masterclass gives a team more time and interactive learning on one topic. Many events use both.",
	},
	{
		question: "Can the talk be tailored to our company or industry?",
		answer:
			"Yes. It is customised to your audience, industry and goals. Most bookings include a pre-event strategy call.",
	},
	{
		question: "How do we choose the right keynote?",
		answer: `Tell us your audience, theme and goal. We will suggest the talk that fits. If your event is about AI, see his <a class="${LINK_CLASS}" href="/ai-keynote-speaker-dubai">AI keynote speaker Dubai</a> page. For teams that want to build AI skills, you can also read about his <a class="${LINK_CLASS}" href="/ai-training-for-corporates-dubai">AI training for corporates Dubai</a>.`,
	},
	{
		question: "How do we book, and what does it cost?",
		answer:
			"Send your date, venue and audience size. Fees depend on the format, session length, audience and travel, so we advise once we know your event.",
	},
	{
		question: "How far ahead should we book?",
		answer:
			"Two to three months ahead is recommended. If your date is closer, send your enquiry and we will check.",
	},
	{
		question: "How long is a session?",
		answer:
			"It depends on the programme and is agreed with you before the event.",
	},
	{
		question: "Can he speak in other Gulf countries?",
		answer: `Yes. Read about his work as a <a class="${LINK_CLASS}" href="/best-keynote-speaker-qatar">keynote speaker Qatar</a> and as an <a class="${LINK_CLASS}" href="/ai-keynote-speaker-in-saudi-arabia">AI keynote speaker Saudi Arabia</a>.`,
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
						text="Questions Event Planners Ask Before Booking"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-5xl font-bold mb-8 md:mb-12"
					/>
				</div>
				<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto" id="faqs">
					{faqs.map((item, index) => (
						<div
							key={`dubai_faq_${index}`}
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
