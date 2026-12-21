import { Link } from "@remix-run/react";
import { SubTitle } from "./Section";
import Button from "../Button";
import SectionTitle from "../SectionTitle";

const KEY_WORDS = "font-bold text-white";

/**
 * The landing template's "About Dr. Jerome Joseph" section (templateone/AboutJerome): centred copy over the
 * stage photo.
 */
export default function About() {
	return (
		<section id="about" className="w-full min-h-[110vh] md:min-h-[80vh] xl:min-h-[110vh] relative text-white">
			<img
				loading="lazy"
				decoding="async"
				src="/images/global_background_t3bmkkk.avif"
				alt="Dr. Jerome Joseph on stage in front of a full auditorium"
				title="Dr. Jerome Joseph, global branding expert and international keynote speaker"
				className="w-full h-full object-cover absolute bottom-0"
			/>
			{/* Darkens the stage behind the text and clears towards the speaker and the audience */}
			<div
				aria-hidden="true"
				className="absolute inset-0 z-[5] bg-[linear-gradient(to_bottom,#0A0B11_0%,rgba(10,11,17,0.78)_18%,rgba(10,11,17,0.72)_52%,rgba(10,11,17,0.15)_76%,rgba(10,11,17,0)_100%)]"
			/>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[100px] md:pt-[150px] pb-[300px] md:pb-[320px] xl:pb-[400px] relative z-20 px-4 xl:px-0">
				<div className="max-w-5xl m-auto text-center">
					<SectionTitle
						text="Your Guide to the Future of Branding"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-[32px] lg:text-4xl font-bold text-balance pb-2"
					/>
					<div className="mb-3">
						<SubTitle>Dr. Jerome Joseph</SubTitle>
					</div>
					<p className="text-sm md:text-lg font-semibold text-white mb-6">
						Global Branding Expert | International Keynote Speaker | Author | Strategic Brand Advisor
					</p>
					<div className="space-y-4 text-sm md:text-lg text-white/70 font-medium leading-relaxed">
						<p>
							<Link
								to="/about"
								prefetch="intent"
								className="text-white font-bold underline underline-offset-[3px] decoration-white/60 hover:decoration-white"
							>
								Dr. Jerome Joseph
							</Link>{" "}
							is an <strong className={KEY_WORDS}>internationally recognised branding expert</strong>,{" "}
							<strong className={KEY_WORDS}>global keynote speaker</strong> and{" "}
							<strong className={KEY_WORDS}>strategic advisor</strong> who helps individuals and organisations build powerful
							brands that create <strong className={KEY_WORDS}>influence, differentiation and business impact</strong>. With expertise in personal branding, corporate branding, brand strategy and business transformation,
							he empowers leaders, entrepreneurs and organisations to build brands that stand out, stay relevant and create
							lasting value.
						</p>
					</div>
					<blockquote className="mt-6 md:mt-8 text-lg md:text-2xl font-semibold text-white leading-snug text-balance">
						Your brand is not just what people see. It is what people believe, remember and experience about you.
					</blockquote>
				</div>

				<div className="flex justify-center mt-6 md:mt-8">
					<Link to="/about" prefetch="intent" tabIndex={-1}>
						<Button text="Discover More About Dr. Jerome Joseph" size="large" />
					</Link>
				</div>
			</div>
			<img loading="lazy" decoding="async" src="/images/global_ranked_btm.svg" alt="" className="absolute bottom-0 left-0 w-full !h-[160px]" />
			<div className="absolute top-[-5%] rounded-t-[100%] w-full h-[135px] bg-dark-200 shadow-[0_0_100px_100px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg" />
			<div className="absolute bottom-[-1%] w-full h-[60px] bg-dark-200 shadow-[0_0_25px_2px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg" />
		</section>
	);
}
