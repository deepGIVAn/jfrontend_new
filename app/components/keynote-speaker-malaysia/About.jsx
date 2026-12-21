import { Link } from "@remix-run/react";
import SectionTitle from "../SectionTitle";
import Cta from "./Cta";
import { CONTAINER, HIGHLIGHT, INLINE_LINK, SECTION_TITLE } from "./Section";

/**
 * The stage image fills the section from the bottom up. The copy sits in the dark upper
 * half and the bottom padding keeps the speaker and the crowd clear of the text.
 */
export default function About() {
	return (
		<section className="w-full relative overflow-hidden bg-dark-100 text-white md:min-h-[110vh]">
			<img
				src="/images/ai-training/global_background_t3bmkk.avif"
				alt="Dr. Jerome Joseph on stage in front of a full auditorium"
				width={1920}
				height={1195}
				loading="lazy"
				decoding="async"
				className="absolute inset-0 h-full w-full object-cover object-bottom"
			/>
			<div
				aria-hidden="true"
				className="absolute inset-x-0 top-0 h-[62%] bg-[linear-gradient(to_bottom,rgba(10,11,17,0.35)_0%,rgba(10,11,17,0.35)_70%,rgba(10,11,17,0)_100%)]"
			/>
			<div className={`${CONTAINER} !z-20 pt-24 md:pt-[130px] pb-[300px] md:pb-[360px]`}>
				<div className="text-center">
					<SectionTitle text="About Dr. Jerome Joseph" className={`${SECTION_TITLE} mb-5 md:mb-6`} />
					<p className="mx-auto max-w-4xl text-sm md:text-lg leading-relaxed text-white/80 font-medium text-pretty">
						<Link to="/about" prefetch="intent" className={INLINE_LINK}>
							Dr. Jerome Joseph
						</Link>{" "}
						is a Hall of Fame keynote speaker, corporate trainer and author based in Singapore. A former CEO of a publicly
						listed brand agency, he has worked with{" "}
						<span className={HIGHLIGHT}>more than 1,000 brands in 41 countries</span> and was ranked{" "}
						<span className={HIGHLIGHT}>#2 Global Brand Guru in 2020 and 2022</span>.
					</p>
					<div className="flex justify-center pt-7 md:pt-9">
						<Cta to="#watch">Experience His Energy</Cta>
					</div>
				</div>
			</div>
			<img
				src="/images/ai-training/global_ranked_btm.svg"
				alt=""
				loading="lazy"
				decoding="async"
				className="absolute bottom-0 left-0 z-10 w-full !h-[160px]"
			/>
			<div
				aria-hidden="true"
				className="absolute top-[-5%] rounded-t-[100%] w-full h-[135px] bg-dark-200 shadow-[0_0_100px_100px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg"
			/>
			<div
				aria-hidden="true"
				className="absolute bottom-[-1%] w-full h-[60px] bg-dark-200 shadow-[0_0_25px_2px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg"
			/>
		</section>
	);
}
