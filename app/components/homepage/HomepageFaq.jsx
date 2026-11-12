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
	return (
		<section id="faq" aria-labelledby="homepage-faq-heading" className="bg-dark-100 text-white relative">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[60px] md:pt-[90px] px-4 xl:px-0">
				<div className="max-w-4xl m-auto">
					<h2
						id="homepage-faq-heading"
						className="heading-class sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-8 md:mb-12"
					>
						Planning an event starts here
					</h2>

					<div className="flex flex-col gap-3 md:gap-4">
						{FAQS.map((f, i) => (
							<details
								key={f.q}
								open={i === 0}
								className="group bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 rounded-xl md:rounded-2xl transition-colors duration-300 hover:border-white/25 open:border-white/25"
							>
								<summary className="cursor-pointer list-none flex justify-between items-center gap-4 px-5 md:px-7 py-4 md:py-5 text-sm md:text-base font-semibold [&::-webkit-details-marker]:hidden">
									<h3 className="font-semibold">{f.q}</h3>
									<span
										aria-hidden="true"
										className="shrink-0 grid place-items-center w-7 h-7 rounded-full border border-white/20 text-white/70 text-lg leading-none transition-transform duration-300 group-open:rotate-45"
									>
										+
									</span>
								</summary>
								<p className="-mt-1 md:-mt-2 px-5 md:px-7 pb-4 md:pb-5 text-sm md:text-base text-white/70 font-medium leading-7">{f.a}</p>
							</details>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
