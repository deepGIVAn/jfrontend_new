import Button from "../Button";
import SectionTitle from "../SectionTitle";
import BlendedPhoto from "./BlendedPhoto";
import { Rays } from "./Section";
import { EVOLVE_PHOTO, FORM_ID } from "./trendsData";
import { useScrollTo } from "./useScrollTo";

const TITLE = "uppercase text-white sf-inter-heading text-2xl md:text-[32px] lg:text-4xl font-bold text-balance";

/** The text with the photo blending into the section on the right, then the report call to action in the site's bordered box. */
export default function Evolve() {
	const scrollTo = useScrollTo();

	return (
		<section className="w-full bg-dark-100 text-white relative overflow-x-clip">
			<Rays side="right" />
			<div className="relative">
				<BlendedPhoto photo={EVOLVE_PHOTO} side="right" className="object-[72%_10%] xl:max-2xl:object-[52%_10%]" />
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 mt-6 lg:mt-0 lg:py-20 lg:min-h-[720px] relative z-10 flex items-center">
					<div className="w-full lg:w-[50%] xl:w-[53%] 2xl:w-[48%] max-lg:text-center">
						<SectionTitle text="The Future Belongs to Brands That Evolve" className={`${TITLE} xl:w-max xl:max-w-[640px] xl:[text-wrap:wrap] pb-4`} />
						<div className="space-y-4 text-pretty text-base md:text-lg xl:text-[1.3rem] leading-7 xl:leading-8 text-white font-medium">
							<p>
								These five trends point towards one important reality:
							</p>
							<p>
								Branding is no longer just about being seen. It is about being discovered, differentiated, trusted, influential and relevant.
							</p>
							<p>
								Whether you are a business owner, entrepreneur, CEO, corporate leader, professional speaker or ambitious professional, understanding these shifts can help you make smarter decisions about your brand.
							</p>
							<p>
								The brands that succeed in the future will be those that combine strategic thinking, innovation, authentic leadership and meaningful human connection.
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pb-[40px] md:pb-[80px] relative z-10 px-4 xl:px-0">
				<div className="mt-12 lg:mt-6 p-0.5 pb-0 rounded-2xl md:rounded-3xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
					<div className="rounded-2xl md:rounded-3xl p-6 md:p-10 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 text-center lg:text-left">
						<div className="max-w-3xl mx-auto lg:mx-0">
							<SectionTitle text="Your Brand's Future Starts Today." className={`${TITLE} pb-3`} />
							<div className="space-y-3 text-sm md:text-lg text-white/70 font-medium">
								<p>
									Get exclusive access to the complete Five Branding Trends Report.
								</p>
								<p>
									Discover the insights and practical opportunities that will help you strengthen your brand positioning, elevate your influence and prepare for the future.
								</p>
								<p>
									Enter your details below to receive your complimentary report.
								</p>
							</div>
						</div>
						<div className="shrink-0 flex justify-center">
							<Button size="large" text="Get Your Free 5 Branding Trends Report" onClick={() => scrollTo(FORM_ID)} />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
