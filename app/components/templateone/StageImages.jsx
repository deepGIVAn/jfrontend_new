import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion"

export default function StageImages() {
	return (
		<div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[80px] pb-[20px] md:py-[40px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						<SectionTitle
							text="In the moment. On stage. Impact."
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							Experience branding power that inspires action
						</div>
				</div>
			</div>
			<img src="/images/about_brand.png" alt="" className="absolute right-0 -top-52" />
			<div className="py-0 pb-[60px] md:py-[1rem] overflow-x-hidden md:pb-[90px]">
				<Marquee />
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
	
  return (
    <div>
      <div className="flex">
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:30, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image} className="h-72 w-64 object-cover mx-2 rounded-xl" alt="" key={index} />
          ))}
        </motion.div>
        <motion.div initial={{x:0}} animate={{x:"-100%"}} transition={{duration:30, repeat:Infinity, ease:"linear"}} className="flex flex-shrink-0">
          {upperMarquee.map((image, index) => (
            <img src={image} className="h-72 w-64 object-cover mx-2 rounded-xl" alt="" key={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
