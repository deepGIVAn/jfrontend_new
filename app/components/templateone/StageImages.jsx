import Button from "../Button";
import { useLenis } from "../LenisProvider";
import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion"

export default function StageImages({ page }) {
	const lenis = useLenis();

	const gotoContact = () => {
		const element = document.getElementById(`contact-form`);
		if (element && lenis.current) {
			lenis.current.scrollTo(element, { offset: -360, duration: 5.5 });
		}
	}
	
	return (
		<div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] md:pt-[80px] pb-[20px] md:py-[24px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						<SectionTitle
							text="In the moment. On stage. Impact."
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							Experience branding power that inspires action
						</div>
				</div>
			</div>
			<img src="/images/about_brand.png" alt="Inspirational AI Keynote Speakers Singapore" title="Inspirational AI Keynote Speakers Singapore" className="absolute right-0 -top-52" />
			<div className="py-0 md:py-[1rem] overflow-x-hidden">
				<Marquee />
			</div>
			<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-10 md:mt-16 items-center pb-[50px] md:pb-[70px]">
				<a href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(page?.heroTitle || '')}`} target='_blank' rel="noreferrer">
					<Button
						size="largein"
					>
						<div className="flex gap-2 items-center">
							<img src="/svg/mail.svg" alt="Contact for Corporate Trainer Singapore" title="Contact for Corporate Trainer Singapore" className="h-5"/>
							Email Us
						</div>
					</Button>
				</a>
				<Button
					size="largein"
					onClick={gotoContact}
				>
					<div className="flex gap-2 items-center">
						<img src="/svg/call.svg" alt="Schedule Keynote Speaker Singapore" title="Schedule Keynote Speaker Singapore" className="h-5"/>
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
							<img src="/svg/whatsapp.svg" alt="WhatsApp Inquiry for AI courses for beginners" title="WhatsApp Inquiry for AI courses for beginners" className="h-5"/>
							WhatsApp Inquiry
						</div>
					</Button>
				</a>
			</div>
		</div>
	)
}

const Marquee = () => {
	const upperMarquee = [
		"/images/stage/ai-keynote-speaker-branding-leadership-singapore.avif",
		"/images/stage/ai-keynote-speaker-corporate-event-singapore.avif",
		"/images/stage/ai-keynote-speaker-engaging-session-singapore.webp",
		"/images/stage/ai-keynote-speaker-global-corporate-conference.avif",
		"/images/stage/ai-keynote-speaker-jeromejoseph-innovation-singapore.webp",
		"/images/stage/ai-keynote-speaker-jeromejoseph-leadership-singapore.webp",
		"/images/stage/ai-keynote-speaker-jeromejoseph-singapore.webp",
		"/images/stage/ai-keynote-speaker-packed-audience-singapore.avif",
		"/images/stage/ai-keynote-speaker-singapore.avif",
		"/images/stage/ai-keynote-speaker-trust-branding-leadership-singapore.avif",
	]
	
  const regionalKeywords = [
    "Corporate Trainer Malaysia",
    "AI Keynote speaker in Dubai",
    "Leadership speaker Vietnam",
    "Global keynote speaker India",
    "AI Innovation Speaker Middle East",
    "AI Trainer in Asia",
    "Best AI Keynote Speaker for Events in Singapore",
    "Famous Keynote Speaker Malaysia",
    "Personal branding speaker Dubai",
    "Top corporate trainers in Asia"
  ];
  return (
    <div>
      <div className="flex">
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:30, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image} className="h-72 w-64 object-cover mx-2 rounded-xl" alt={regionalKeywords[index % regionalKeywords.length]} title={regionalKeywords[index % regionalKeywords.length]} loading="lazy" decoding="async" key={index} />
          ))}
        </motion.div>
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:30, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image} className="h-72 w-64 object-cover mx-2 rounded-xl" alt={regionalKeywords[index % regionalKeywords.length]} title={regionalKeywords[index % regionalKeywords.length]} loading="lazy" decoding="async" key={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
