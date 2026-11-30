import { useState, lazy, Suspense } from "react";
import { Link } from "@remix-run/react";
import AnimatedTitle from "../AnimatedTitle";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { Routespath } from "../../lib/routes";

const ContactPopup = lazy(() => import("../ContactPopup"));

const linkClass =
	"text-white font-semibold underline underline-offset-[3px] decoration-white/70 hover:decoration-white";
const highlightClass = "text-white font-semibold";

export default function AboutJerome() {
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

	const aboutTitle = "Who Delivers the Training";
	const aboutSubtitle =
		"Dr. Jerome Joseph, Singapore-based corporate trainer, brand strategist, author and Certified Speaking Professional";
	const aboutImageAlt = "Dr. Jerome Joseph - Corporate Trainer Singapore";

	return (
		<>
			<div className="w-full min-h-[110vh] md:min-h-[80vh] xl:min-h-[110vh] relative">
				<img loading="lazy" decoding="async"
					src="/images/global_background_t3bmkk.avif"
					alt={aboutImageAlt}
					title={aboutImageAlt}
					className="w-full h-full object-cover absolute inset-0"
				/>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[120px] pb-[50px] md:pb-[120px] relative z-20 px-4 xl:px-0">
					<div className="max-w-5xl m-auto">
						<SectionTitle
							text={aboutTitle}
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold pb-2"
						/>
						<AnimatedTitle
							title={aboutSubtitle}
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-6 !leading-snug"
						/>
					</div>

					<div className="max-w-6xl m-auto space-y-5 md:space-y-6 text-sm md:text-lg text-white/70 font-medium text-center mb-10">
						<p>
							Every programme here is designed and personally delivered by{" "}
							<Link to={Routespath.about} prefetch="intent" className={linkClass}>
								Dr. Jerome Joseph
							</Link>
							. He has worked with more than{" "}
							<span className={highlightClass}>1,000 brands</span> and previously
							served as CEO of a publicly listed brand agency. His training
							connects the skills people use at work with the organisation&apos;s{" "}
							<Link
								to={Routespath.personalbrandcoaching}
								prefetch="intent"
								className={linkClass}
							>
								brand promise
							</Link>{" "}
							and business goals.
						</p>
						<p>
							He brings more than 30 years of experience, with programmes
							delivered in 41 countries. He is a Certified Speaking Professional, a
							Global Speaking Fellow and a 2022 inductee into the Asia Professional
							Speakers Singapore Hall of Fame, the author of 14 books including The
							Brand Playbook and Internal Branding, and the founder of{" "}
							<a
								href="https://www.theglobalbrandacademy.com"
								target="_blank"
								rel="noreferrer"
								className={linkClass}
							>
								Global Brand Academy
							</a>
							{" "}and{" "}
							<a href="https://theglobalsalesacademy.com/" className={linkClass}>
								Global Sales Academy
							</a>
							. Selected GBA programmes can also be licensed so your own
							facilitators deliver them internally, with certification and licence
							terms agreed separately from a booking with{" "}
							<Link to={Routespath.about} prefetch="intent" className={linkClass}>
								Dr. Jerome
							</Link>
							.
						</p>
					</div>

					<div className="flex justify-center pt-3">
						<Button
							text="Discuss Your Training Needs"
							size="large"
							onClick={() => setIsContactPopupOpen(true)}
						/>
					</div>
				</div>
				<img loading="lazy" decoding="async"
					src="/images/global_ranked_btm.svg"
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
