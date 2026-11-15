import { useState, lazy, Suspense } from "react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";

const ContactPopup = lazy(() => import("../ContactPopup"));

const highlightClass = "text-white font-semibold";

export default function AboutJerome() {
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

	const aboutTitle = "About Dr. Jerome Joseph";
	const aboutSubtitle =
		"Global brand strategist, keynote speaker and trainer for Dubai events";
	const aboutImageAlt = "Dr. Jerome Joseph, keynote speaker";

	return (
		<>
			<div className="w-full min-h-[110vh] md:min-h-[80vh] xl:min-h-[110vh] relative">
				<img loading="lazy" decoding="async"
					src="/images/ai-training/global_background_t3bmkk.avif"
					alt={aboutImageAlt}
					title={aboutImageAlt}
					className="w-full h-full object-cover absolute inset-0"
				/>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[120px] pb-[50px] md:pb-[120px] relative z-20 px-4 xl:px-0">
					<div className="max-w-6xl m-auto">
						<SectionTitle
							text={aboutTitle}
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-5xl font-bold pb-2"
						/>
						<p
							className="uppercase text-white sf-inter-heading heading-class text-center font-bold text-sm sm:text-base md:text-2xl mb-6 leading-none md:whitespace-nowrap"
							style={{
								textShadow: `
									0px -3.8px 33px rgba(255, 255, 255, 0.2),
									0px -0.8px 18px rgba(255, 90, 0, 0.05),
									0px 0.8px 18px rgba(0, 87, 255, 0.05)
								`,
							}}
						>
							{aboutSubtitle}
						</p>
					</div>

					<div className="max-w-6xl m-auto space-y-5 md:space-y-6 text-sm md:text-lg text-white/70 font-medium text-center mb-10">
						<p>
							Dr. Jerome Joseph is a global brand strategist, keynote speaker,
							corporate trainer and strategic advisor with more than{" "}
							<span className={highlightClass}>30 years</span> of professional
							experience. He helps leaders and teams with branding, sales,
							leadership, customer experience and AI. He is based in Singapore
							and travels for events.
						</p>
					</div>

					<div className="flex justify-center pt-3">
						<Button
							text="Discuss Your Event"
							size="large"
							onClick={() => setIsContactPopupOpen(true)}
						/>
					</div>
				</div>
				<img loading="lazy" decoding="async"
					src="/images/ai-training/global_ranked_btm.svg"
					alt=""
					className="absolute bottom-0 left-0 w-full !h-[160px]"
				/>
				<div className="absolute top-[-5%] rounded-t-[100%] w-full h-[135px] bg-dark-200 shadow-[0_0_100px_100px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg opacity-99"></div>
				<div className="absolute bottom-[-1%] w-full h-[60px] bg-dark-200 shadow-[0_0_25px_2px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg opacity-99"></div>
			</div>

			{isContactPopupOpen && (
				<Suspense fallback={null}>
					<ContactPopup
						isOpen={isContactPopupOpen}
						onClose={() => setIsContactPopupOpen(false)}
					/>
				</Suspense>
			)}
		</>
	);
}
