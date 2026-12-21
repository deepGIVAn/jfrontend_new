import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { Link } from "@remix-run/react";
import Button from "../Button";
import SectionTitle from "../SectionTitle";
import { Rays, SubTitle } from "./Section";
import { FAQS, FORM_ID } from "./trendsData";
import { useScrollTo } from "./useScrollTo";

/** The site's FAQ section (as on Meeting Planners and the landing template); the first answer starts open. */
export default function Faqs() {
	const [open, setOpen] = useState([0]);
	const scrollTo = useScrollTo();
	const toggle = (index) => setOpen((current) => (current.includes(index) ? current.filter((i) => i !== index) : [...current, index]));

	return (
		<section className="text-white bg-dark-100 relative overflow-x-clip">
			<Rays side="right" />
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[80px] px-4 xl:px-0 relative z-10">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
						text="Frequently Asked Questions (FAQs)"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-[32px] lg:text-4xl font-bold text-balance mb-4"
					/>
					<div className="mb-4">
						<SubTitle>Answers Before You Download</SubTitle>
					</div>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						What&apos;s inside the report, who it&apos;s for and how to get your free copy.
					</div>
				</div>
				<div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto mt-6 md:mt-12">
					{FAQS.map((item, index) => {
						const isOpen = open.includes(index);
						return (
							<div
								key={item.question}
								className="bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 mb-4 md:mb-7 rounded-xl md:rounded-2xl"
							>
								<button
									type="button"
									onClick={() => toggle(index)}
									aria-expanded={isOpen}
									aria-controls={`faq-answer-${index}`}
									className={`w-full px-5 md:px-8 pt-4 md:pt-6 ${isOpen ? "" : "pb-4 md:pb-6"} transition-[padding] duration-300 text-left text-sm md:text-md flex justify-between items-start gap-4`}
								>
									{item.question}
									<IconChevronDown size={20} className={`min-w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
								</button>
								<div
									id={`faq-answer-${index}`}
									className={`grid transition-[grid-template-rows,padding] duration-300 ease-in-out px-5 md:px-8 ${isOpen ? "grid-rows-[1fr] pb-4 md:pb-6" : "grid-rows-[0fr]"}`}
								>
									<div className="overflow-hidden">
										<p className="pt-2 md:pt-4 text-white/60 text-xs md:text-[14px] leading-relaxed">
											{item.answer}
											{index === FAQS.length - 1 && (
												<>
													{" "}
													<Link to="/keynotes" prefetch="intent" className="text-white font-semibold underline underline-offset-[3px]">
														See his keynotes
													</Link>
													.
												</>
											)}
										</p>
									</div>
								</div>
							</div>
						);
					})}
				</div>
				<div className="flex justify-center mt-8 md:mt-10">
					<Button size="large" text="Get Your Free 5 Branding Trends Report" onClick={() => scrollTo(FORM_ID)} />
				</div>
			</div>
		</section>
	);
}
