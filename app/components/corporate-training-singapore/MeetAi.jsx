import { AVATAR_URL } from "../../env";
// import AnimatedTitle from "../AnimatedTitle";
import Button from "../Button";
import SectionTitle from "../SectionTitle";

export default function MeetAi() {
	const handleBotNavigate = () => {
		window.location.href = AVATAR_URL;
	};
	
	return (
		<div className="w-full bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] pb-[40px] md:pb-[50px] md:!pt-[0px] px-4 xl:px-0 md:flex md:flex-row-reverse gap-8 md:gap-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
						text="MEET Dr. Jerome'S AI TWIN"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-3xl font-bold mb-3 md:mb-4"
					/>
					{/* <AnimatedTitle
						title="Ask questions. Get insights. Explore branding like never before."
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-xl !mb-4 leading-none"
					/> */}
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Ask questions. Get insights. Explore branding like never before.
					</div>
					<div className="text-center flex justify-center">
						<Button text="Ask Me Anything" size="large" onClick={()=>handleBotNavigate()} />
					</div>
				</div>
				<div className="overflow-hidden rounded-xl md:rounded-3xl p-1.5 md:p-2.5 relative max-w-xl m-auto">
					<img loading="lazy" decoding="async" src="/images/jerome_animation.avif" alt="AI Trainer - Generative AI Keynote speakers" title="AI Trainer - Generative AI Keynote speakers" className="w-full h-full object-cover m-auto rounded-lg md:rounded-2xl md:opacity-90" />
					{/* <div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
						<Button text="Ask Me Anything" size="large" onClick={()=>handleBotNavigate()} />
					</div> */}
				</div>
			</div>
		</div>
	)
}
