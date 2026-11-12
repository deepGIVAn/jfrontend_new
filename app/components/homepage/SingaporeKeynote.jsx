import { Link } from "@remix-run/react";

const FAQS = [
	{
		q: "How do I book Dr Jerome Joseph as a keynote speaker in Singapore?",
		a: "Send your event date, audience size and theme through the contact form or book a call. You receive a reply within one business day, together with the speaker brochure, the showreel and recent keynote footage.",
	},
	{
		q: "What does a keynote speaker in Singapore cost?",
		a: "Fees depend on the date, the length of the session, the audience and whether it is in person or virtual. Share your event details and you will receive a clear quote.",
	},
	{
		q: "What topics does Dr Jerome speak on at Singapore corporate events?",
		a: "Seven keynote series cover Brand Transformation, Personal Branding, Culture and Leadership Transformation, Customer Experience, Sales, AI and Digital, and Motivation. The most requested sessions in Singapore right now cover how AI is reshaping leadership, selling and brand strategy.",
	},
	{
		q: "How long is a keynote, and can it be tailored to our industry?",
		a: "Keynotes run from 45 to 90 minutes. Every session is built around your audience, your industry and the outcome you want from the event, rather than delivered from a fixed script.",
	},
	{
		q: "Is Dr Jerome available for conferences, sales kick-offs and leadership summits?",
		a: "Yes. He speaks at corporate conferences, leadership summits, sales kick-offs and annual company events across Singapore, Asia and the Middle East, in person, virtually or in a hybrid format.",
	},
	{
		q: "How far ahead should we book a keynote speaker in Singapore?",
		a: "We recommend contacting us two to three months ahead to secure your preferred date, especially for large events. Shorter notice is sometimes possible, so it is worth asking.",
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

const PROOF = [
	{ value: "30+", label: "years in brand and leadership" },
	{ value: "1,000+", label: "brands worked with" },
	{ value: "41", label: "countries" },
	{ value: "1.2M+", label: "people influenced" },
];

export default function SingaporeKeynote() {
	return (
		<section
			id="keynote-speaker-singapore"
			aria-labelledby="keynote-speaker-singapore-heading"
			className="bg-dark-100 text-white relative"
		>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[60px] md:py-[90px] px-4 xl:px-0">
				<div className="max-w-4xl m-auto">
					<h2
						id="keynote-speaker-singapore-heading"
						className="uppercase heading-class sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					>
						Keynote Speaker Singapore
					</h2>
					<p className="text-center text-white/80 sf-inter-heading text-lg md:text-2xl font-semibold mb-6">
						Dr Jerome Joseph, global keynote speaker based in Singapore
					</p>
					<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8 mb-6">
						Looking for a keynote speaker in Singapore? Dr Jerome Joseph speaks at corporate conferences,
						leadership summits, sales kick-offs and annual company events. He is the youngest-ever inductee into
						the Asia Speaker Hall of Fame, was ranked the No. 2 Global Brand Thought Leader in 2020 and 2022, and
						is the author of 14 best-selling books.
					</p>
					<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8 mb-8">
						Organisations including Dell, SAP, Prudential, AIA, TikTok, Pfizer, HSBC, Lexus, PropNex, Great Eastern
						and OCBC have engaged him. Every keynote is built around the commercial problem your organisation is
						trying to solve. For event organisers who want a session on artificial intelligence, see{" "}
						<Link to="/ai-keynote-speaker-singapore" className="underline underline-offset-4 hover:text-white">
							AI keynote speaker in Singapore
						</Link>
						.
					</p>
				</div>

				<div className="max-w-5xl m-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-14">
					{PROOF.map((p) => (
						<div
							key={p.label}
							className="px-4 py-5 md:py-7 text-center bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 rounded-xl md:rounded-2xl"
						>
							<div className="sf-inter-heading text-2xl md:text-4xl font-bold">{p.value}</div>
							<div className="text-xs md:text-sm text-white/60 font-medium mt-1">{p.label}</div>
						</div>
					))}
				</div>

				<div className="flex flex-wrap justify-center gap-4 mb-12 md:mb-16">
					<Link
						to="/keynotes"
						className="px-6 py-3 rounded-full bg-white text-black text-sm md:text-base font-semibold hover:bg-white/90 transition-colors"
					>
						Check availability
					</Link>
					<Link
						to="/contact-us"
						className="px-6 py-3 rounded-full border-[1.5px] border-white/30 text-white text-sm md:text-base font-semibold hover:border-white transition-colors"
					>
						Request a quote
					</Link>
				</div>

				<div className="max-w-4xl m-auto">
					<h3 className="uppercase heading-class sf-inter-heading text-xl md:text-3xl font-bold mb-6 text-center">
						Keynote speaker Singapore: your questions answered
					</h3>
					<div className="flex flex-col gap-3 md:gap-4">
						{FAQS.map((f) => (
							<details
								key={f.q}
								className="group px-5 md:px-8 py-4 md:py-6 bg-gradient-to-r to-[#7985CA]/[0.04] from-[#7985CA]/[0.03] border-[1.5px] border-white/10 rounded-xl md:rounded-2xl"
							>
								<summary className="cursor-pointer list-none flex justify-between items-start gap-4 text-sm md:text-base font-semibold">
									{f.q}
									<span className="text-white/60 transition-transform duration-300 group-open:rotate-45 text-xl leading-none">+</span>
								</summary>
								<p className="mt-3 text-sm md:text-base text-white/70 font-medium leading-7">{f.a}</p>
							</details>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
