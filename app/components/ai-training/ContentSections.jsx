import Button from "../Button";
import { sanitizeHttpLinks } from "../../utils/sanitizeHttpLinks";
import { useLenis } from "../LenisProvider";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle";

const CTA_SUBJECT = "AI Training Singapore";

const sections = [
	{
		title: "Strategic and Responsible AI Adoption for Business",
		imageUrl:
			"https://www.backend.jeromejoseph.com/uploads/pages/sections/1771806210768-1-0x0.webp",
		imageAlt: "Strategic and responsible AI adoption for business",
		imageLeft: false,
		description: `
			<p>Corporate AI training focuses on building <strong>awareness, strategic clarity, and practical understanding</strong> without technical complexity. The emphasis is on how AI creates measurable business value across functions.</p>
			<ul>
				<li>Improved cross-functional alignment</li>
				<li>Responsible and ethical AI application</li>
				<li>Stronger strategic decision-making</li>
			</ul>
			<p>This ensures AI initiatives are aligned with organisational priorities rather than treated as isolated technology projects.</p>
		`,
	},
	{
		title: "Preparing Singapore Companies for an AI-Enabled Economy",
		imageUrl:
			"https://www.backend.jeromejoseph.com/uploads/pages/sections/1771806210768-2-Photo%20from%20Jeje.webp",
		imageAlt: "Dr Jerome Joseph preparing Singapore companies for an AI-enabled economy",
		imageLeft: true,
		description: `
			<p>AI training for companies in Singapore enables teams to make better decisions, align AI initiatives with business goals, and prepare employees for <strong>future-ready ways of working</strong> in an increasingly intelligent business landscape.</p>
			<p>Through structured AI programmes led by <strong>Dr Jerome Joseph</strong>, organisations gain practical clarity on how to integrate AI responsibly while strengthening leadership alignment and workforce capability.</p>
			<p>This ensures Singapore companies remain competitive, adaptable, and positioned for sustained growth in an AI-enabled economy.</p>
		`,
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.2,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.8, ease: "easeOut" },
	},
};

export default function ContentSections() {
	const lenis = useLenis();

	const gotoContact = () => {
		const element = document.getElementById("contact-form");
		if (element && lenis.current) {
			lenis.current.scrollTo(element, { offset: -360, duration: 5.5 });
		}
	};

	return (
		<div className="w-full bg-dark-100 text-white relative z-[50]">
			<div className="max-w-7xl 2xl:max-w-[1440px] m-auto pt-[60px] md:pt-[100px] pb-[20px] md:py-[40px] px-4 xl:px-0">
				<div className="mb-16 md:mb-24 space-y-28 md:space-y-24">
					{sections.map((section, index) => (
						<motion.div
							key={index}
							variants={containerVariants}
							initial={false}
							className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${
								!section.imageLeft ? "md:flex-row-reverse" : ""
							}`}
						>
							<motion.div
								variants={itemVariants}
								className="w-full md:w-1/2 relative group"
							>
								<div className="absolute -inset-2 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-[1.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

								<div className="relative rounded-[1rem] md:rounded-[1.5rem] overflow-hidden border border-white/10 shadow-xl z-10">
									<motion.img
										whileHover={{ scale: 1.05 }}
										transition={{ duration: 0.8 }}
										src={section.imageUrl}
										alt={section.imageAlt}
										title={section.imageAlt}
										className="w-full aspect-video object-cover"
										loading="lazy"
										decoding="async"
									/>
								</div>
							</motion.div>

							<motion.div
								variants={itemVariants}
								className="w-full md:w-1/2 space-y-4 md:space-y-6"
							>
								<div>
									<SectionTitle
										text={section.title}
										className="uppercase text-white sf-inter-heading text-xl md:text-3xl font-bold pb-2"
									/>
								</div>

								<div
									className="text-white/80 section-content text-md leading-normal sf-inter-paragraph"
									dangerouslySetInnerHTML={{
										__html: sanitizeHttpLinks(section.description),
									}}
								/>
							</motion.div>
						</motion.div>
					))}
				</div>

				<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-6 md:mt-8 items-center mb-6">
					<a
						href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(CTA_SUBJECT)}`}
						target="_blank"
						rel="noreferrer"
					>
						<Button size="largein">
							<div className="flex gap-2 items-center">
								<img loading="lazy" decoding="async"
									src="/svg/mail.svg"
									alt="Contact Corporate trainer Singapore"
									title="Contact Corporate trainer Singapore"
									className="h-5"
								/>
								Email Us
							</div>
						</Button>
					</a>
					<Button size="largein" onClick={gotoContact}>
						<div className="flex gap-2 items-center">
							<img loading="lazy" decoding="async"
								src="/svg/call.svg"
								alt="Schedule ai training singapore"
								title="Schedule ai training singapore"
								className="h-5"
							/>
							Schedule a Call
						</div>
					</Button>
					<a
						href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(CTA_SUBJECT)}`}
						target="_blank"
						rel="noreferrer"
					>
						<Button size="largein">
							<div className="flex gap-2 items-center">
								<img loading="lazy" decoding="async"
									src="/svg/whatsapp.svg"
									alt="WhatsApp Inquiry for AI Training Singapore"
									title="WhatsApp Inquiry for AI Training Singapore"
									className="h-5"
								/>
								WhatsApp Inquiry
							</div>
						</Button>
					</a>
				</div>
			</div>
		</div>
	);
}
