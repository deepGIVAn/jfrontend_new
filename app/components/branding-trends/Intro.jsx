import SectionTitle from "../SectionTitle";
import BlendedPhoto from "./BlendedPhoto";
import { INTRO_PHOTO } from "./trendsData";

/** The introduction after the logos: the photo blends into the section on the left, the text is on the right. */
export default function Intro() {
	return (
		<section className="w-full bg-dark-100 text-white relative overflow-hidden">
			<BlendedPhoto photo={INTRO_PHOTO} side="left" className="object-[40%_0%]" />
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pb-12 mt-6 lg:mt-0 lg:py-20 lg:min-h-[660px] relative z-10 flex items-center">
				<div className="w-full lg:w-[55%] 2xl:w-[48%] lg:ml-auto relative max-lg:text-center">
					{/* Darkens the photo between his face and the text. It fades out again on the right, so the light rays there stay whole */}
					<div
						aria-hidden="true"
						className="hidden lg:block absolute -z-10 -inset-y-[300px] [--fade:50px] xl:[--fade:80px] min-[1400px]:[--fade:130px] 2xl:[--fade:300px] left-[calc(var(--fade)*-1)] w-[calc(var(--fade)+220px)] bg-[linear-gradient(to_right,transparent,rgba(10,11,17,0.8)_calc(var(--fade)*0.65),#0A0B11_var(--fade),#0A0B11_calc(var(--fade)+60px),transparent)]"
					/>
					<SectionTitle
						text="Is Your Brand Ready for the Future?"
						className="uppercase text-white sf-inter-heading text-2xl md:text-[32px] lg:text-4xl font-bold text-balance xl:max-w-[520px] xl:[text-wrap:wrap] pb-4"
					/>
					<div className="space-y-4 text-base md:text-lg xl:text-[1.3rem] leading-7 xl:leading-8 text-white font-medium">
						<p>
							The world of branding is undergoing a fundamental transformation.
						</p>
						<p>
							Artificial intelligence is changing how brands are discovered. Human connection is becoming a powerful differentiator. Trust is increasingly determining purchasing decisions. Personal brands are influencing markets, while communities are becoming more valuable than audiences.
						</p>
						<p>
							The question is no longer whether your brand needs to evolve. The question is whether you are ready for what comes next.
						</p>
						<p>
							As an internationally recognised branding expert, Dr. Jerome Joseph has identified five significant trends that will shape how individuals, businesses and organisations build brands, establish influence and create competitive advantage in 2027 and beyond.
						</p>
						<p>
							These are not simply marketing trends. They represent fundamental shifts in how brands create value, build relationships and remain relevant.
						</p>
						<p>
							Discover the five trends. Understand the opportunities. Prepare your brand for the future.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
