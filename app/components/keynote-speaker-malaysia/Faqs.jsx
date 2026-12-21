import { IconChevronDown } from "@tabler/icons-react";
import Section from "./Section";
import { FAQS } from "./malaysiaData";

export default function Faqs() {
	return (
		<Section id="faqs" rays="right" title="Questions Event Organisers Ask">
			{FAQS.map((faq) => (
				<details
					key={faq.question}
					className="group bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 last:mb-0 rounded-xl md:rounded-2xl"
				>
					<summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 md:px-8 py-4 md:py-6 [&::-webkit-details-marker]:hidden">
						<h3 className="text-sm md:text-base font-medium text-white">{faq.question}</h3>
						<IconChevronDown size={20} className="shrink-0 transition-transform duration-300 group-open:rotate-180" />
					</summary>
					<p className="px-5 md:px-8 pb-5 md:pb-6 text-[13px] md:text-[15px] leading-relaxed text-white/60">{faq.answer}</p>
				</details>
			))}
		</Section>
	);
}
