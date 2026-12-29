import Button from "../Button"
import { sanitizeHttpLinks } from "../../utils/sanitizeHttpLinks"
import { useLenis } from "../LenisProvider";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle";

export default function AboutKeyword({ page }) {
	const lenis = useLenis();
	const gotoContact = () => {
		const element = document.getElementById(`contact-form`);
		if (element && lenis.current) {
			lenis.current.scrollTo(element, { offset: -360, duration: 5.5 });
		}
	}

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
			transition: { duration: 0.8, ease: "easeOut" }
		},
	};
	
	return (
		<div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
			<div className="max-w-7xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[40px] pb-[20px] md:py-[40px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<div className="keywords-content" dangerouslySetInnerHTML={{ __html: sanitizeHttpLinks(page.keywordsParagraph || '') }} />
				</div>
				<div>
					{page.sections && page.sections.length > 0 && (
						<div className="mb-16 md:mb-24 space-y-28 md:space-y-24">
							{page.sections.map((section, index) => {
								const isImageLeft = index % 2 === 0;
								const hasImage = Boolean(section.imageUrl?.trim());

								if (!hasImage) {
									return (
										<motion.div
											key={index}
											variants={containerVariants}
											initial={false}
											className="max-w-5xl 2xl:max-w-6xl mx-auto"
										>
											<motion.div variants={itemVariants} className="w-full space-y-4 md:space-y-6">
												<SectionTitle
													text={section.title}
													className="uppercase text-white sf-inter-heading text-xl md:text-3xl font-bold pb-2"
												/>
												<div
													className="text-white/80 section-content section-content-text-only text-md leading-normal sf-inter-paragraph"
													dangerouslySetInnerHTML={{ __html: sanitizeHttpLinks(section.description || '') }}
												/>
											</motion.div>
										</motion.div>
									);
								}

								return (
									<motion.div
										key={index}
										variants={containerVariants}
										initial={false}
										className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${
											!isImageLeft ? 'md:flex-row-reverse' : ''
										}`}
									>
										{/* Image Column */}
										<motion.div 
											variants={itemVariants}
											className="w-full md:w-1/2 relative group"
										>
											<div className="absolute -inset-2 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-[1.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
											
											<div className="relative rounded-[1rem] md:rounded-[1.5rem] overflow-hidden border border-white/10 shadow-xl z-10">
												<motion.img loading="lazy" decoding="async"
													whileHover={{ scale: 1.05 }}
													transition={{ duration: 0.8 }}
													src={section.imageUrl || "/images/placeholder.jpg"}
													alt={section.imageAlt || section.title}
													title={section.imageAlt || section.title}
													className="w-full aspect-video object-cover"
												/>
											</div>
										</motion.div>

										{/* Content Column */}
										<motion.div 
											variants={itemVariants}
											className="w-full md:w-1/2 space-y-4 md:space-y-6"
										>
											<div>
												<SectionTitle
													text={section.title}
													className="uppercase text-white sf-inter-heading text-xl md:text-3xl font-bold pb-2"
												/>
												{/* <div className="h-0.5 w-12 bg-blue-500 rounded-full"></div> */}
											</div>

											<div 
												className="text-white/80 section-content text-md leading-normal sf-inter-paragraph"
												dangerouslySetInnerHTML={{ __html: sanitizeHttpLinks(section.description || '') }}
											/>

										</motion.div>
									</motion.div>
								);
							})}
						</div>
					)}

				</div>
				<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-6 md:mt-8 items-center mb-6">
					<a href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(page?.heroTitle || '')}`} target='_blank' rel="noreferrer">
						<Button
							size="largein"
						>
							<div className="flex gap-2 items-center">
								<img loading="lazy" decoding="async" src="/svg/mail.svg" alt="Contact Corporate trainer Singapore" title="Contact Corporate trainer Singapore" className="h-5"/>
								Email Us
							</div>
						</Button>
					</a>
					<Button
						size="largein"
						onClick={gotoContact}
					>
						<div className="flex gap-2 items-center">
							<img loading="lazy" decoding="async" src="/svg/call.svg" alt="Schedule ai training singapore" title="Schedule ai training singapore" className="h-5"/>
							Schedule a Call
						</div>
					</Button>
					{/* <a href={`tel:+6592716973`} target='_blank' rel="noreferrer">
					</a> */}
					<a href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(page?.heroTitle || '')}`} target="_blank" rel="noreferrer">
						<Button
							size="largein"
						>
							<div className="flex gap-2 items-center">
								<img loading="lazy" decoding="async" src="/svg/whatsapp.svg" alt="WhatsApp Inquiry for AI Marketing Course" title="WhatsApp Inquiry for AI Marketing Course" className="h-5"/>
								WhatsApp Inquiry
							</div>
						</Button>
					</a>
				</div>
			</div>
			<img loading="lazy" decoding="async" src="/images/about_brand.png" alt="" className="pointer-events-none absolute right-0 -top-52" />
		</div>
	)
}