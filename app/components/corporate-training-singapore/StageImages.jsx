import Button from "../Button";
import { useLenis } from "../LenisProvider";
import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion"

export default function StageImages() {
	const heroTitle = "Corporate Training Singapore";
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
			<img loading="lazy" decoding="async" src="/images/about_brand.png" alt="" className="absolute right-0 -top-52" />
			<div className="py-0 md:py-[1rem] overflow-x-hidden">
				<Marquee />
			</div>
			<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-10 md:mt-16 items-center pb-[50px] md:pb-[70px]">
				<a href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(heroTitle)}`} target='_blank' rel="noreferrer">
					<Button
						size="largein"
					>
						<div className="flex gap-2 items-center">
							<img loading="lazy" decoding="async" src="/svg/mail.svg" alt="Contact for Corporate Trainer Singapore" title="Contact for Corporate Trainer Singapore" className="h-5"/>
							Email Us
						</div>
					</Button>
				</a>
				<Button
					size="largein"
					onClick={gotoContact}
				>
					<div className="flex gap-2 items-center">
						<img loading="lazy" decoding="async" src="/svg/call.svg" alt="Schedule Keynote Speaker Singapore" title="Schedule Keynote Speaker Singapore" className="h-5"/>
						Schedule a Call
					</div>
				</Button>
				<a href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(heroTitle)}`} target="_blank" rel="noreferrer">
					<Button
						size="largein"
					>
						<div className="flex gap-2 items-center">
							<img loading="lazy" decoding="async" src="/svg/whatsapp.svg" alt="WhatsApp Inquiry for AI courses for beginners" title="WhatsApp Inquiry for AI courses for beginners" className="h-5"/>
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
		{
			src: "/images/stage/ai-keynote-speaker-branding-leadership-singapore.avif",
			alt: "Dr. Jerome Joseph delivering branding and leadership training in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-corporate-event-singapore.avif",
			alt: "Dr. Jerome Joseph speaking at a corporate training event in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-engaging-session-singapore.webp",
			alt: "Dr. Jerome Joseph leading an engaging corporate training session in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-global-corporate-conference.avif",
			alt: "Dr. Jerome Joseph presenting at a global corporate conference",
		},
		{
			src: "/images/stage/ai-keynote-speaker-jeromejoseph-innovation-singapore.webp",
			alt: "Dr. Jerome Joseph speaking on innovation at a Singapore corporate event",
		},
		{
			src: "/images/stage/ai-keynote-speaker-jeromejoseph-leadership-singapore.webp",
			alt: "Dr. Jerome Joseph delivering leadership training in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-jeromejoseph-singapore.webp",
			alt: "Dr. Jerome Joseph on stage as a corporate trainer in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-packed-audience-singapore.avif",
			alt: "Dr. Jerome Joseph presenting corporate training to a packed audience in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-singapore.avif",
			alt: "Dr. Jerome Joseph corporate training keynote in Singapore",
		},
		{
			src: "/images/stage/ai-keynote-speaker-trust-branding-leadership-singapore.avif",
			alt: "Dr. Jerome Joseph speaking on trust, branding and leadership in Singapore",
		},
	]
	
  return (
    <div>
      <div className="flex">
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:30, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image.src} className="h-72 w-64 object-cover mx-2 rounded-xl" alt={image.alt} loading="lazy" decoding="async" key={index} />
          ))}
        </motion.div>
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:30, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image.src} className="h-72 w-64 object-cover mx-2 rounded-xl" alt={image.alt} loading="lazy" decoding="async" key={`dup-${index}`} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
