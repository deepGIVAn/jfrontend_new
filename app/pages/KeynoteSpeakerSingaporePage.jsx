import { lazy, Suspense, useState } from "react";
import Button from "../components/Button";
import Brands from "../components/templateone/Brands";
import Faqs from "../components/templateone/Faqs";
import FloatingCTA from "../components/templateone/FloatingCTA";
import Testimonials from "../components/templateone/Testimonials";
import Enquiryform from "../components/meeting/Enquiryform";
import WebLayout from "../layouts/WebLayout";
import { headingShadowSecondStyle } from "../lib/utils";
import {
	KEYNOTE_SPEAKER_SINGAPORE_H1,
	KEYNOTE_SPEAKER_SINGAPORE_INTRO,
	KEYNOTE_SPEAKER_SINGAPORE_SECTIONS,
	KEYNOTE_SPEAKER_SINGAPORE_FAQS,
} from "../data/keynoteSpeakerSingapore";

const ContactPopup = lazy(() => import("../components/ContactPopup"));

export default function KeynoteSpeakerSingaporePage({ testimonials = [] }) {
	const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
	const faqPage = {
		faqs: KEYNOTE_SPEAKER_SINGAPORE_FAQS.map((item) => ({
			question: item.question,
			answer: item.answer,
		})),
		brandsTitle: "Trusted by brands and leaders worldwide",
		brandsSubtitle: "Organisations that have engaged Dr Jerome Joseph for keynotes, training and advisory.",
	};

	return (
		<WebLayout animate={true} bot={true}>
			<FloatingCTA />
			<div className="bg-dark-100">
				<div className="bg-dark-100 h-screen relative">
					<div className="absolute !z-0 !top-0 !right-0 max-h-[90vh] w-auto">
						<div className="relative">
							<img
								src="/images/keynotes_hero_section_11zon_bd57kk.avif"
								alt="Dr Jerome Joseph speaking at a corporate event"
								title="Dr Jerome Joseph speaking at a corporate event"
								className="min-h-[90vh] max-h-[100vh] relative w-full object-cover hidden md:block"
							/>
							<img
								src="/images/keynotes_hero_mobile_hmghus.avif"
								alt="Dr Jerome Joseph speaking at a corporate event"
								title="Dr Jerome Joseph speaking at a corporate event"
								className="min-h-[90vh] max-h-[100vh] relative w-full object-cover md:hidden"
							/>
							<div className="absolute inset-0 bg-gradient-to-t z-10 from-dark-100 via-transparent to-transparent block md:hidden" />
						</div>
					</div>
					<img
						src="/images/keyheroleft.svg"
						className="absolute right-0 bottom-0 z-10 translate-y-[44%]"
						alt=""
					/>
					<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white h-screen">
						<div className="flex justify-between items-end md:items-center h-screen px-4 xl:px-0">
							<div className="flex flex-col gap-[16px] md:gap-8 mb-12 md:mb-0">
								<h1
									className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold md:leading-[42px] max-w-3xl"
									style={headingShadowSecondStyle}
								>
									{KEYNOTE_SPEAKER_SINGAPORE_H1}
								</h1>
								<p className="text-sm md:text-lg text-white/80 font-medium max-w-[42rem] leading-7">
									{KEYNOTE_SPEAKER_SINGAPORE_INTRO}
								</p>
								<div className="flex flex-wrap items-center gap-4">
									<Button
										text="Check availability"
										size="large"
										onClick={() => {
											const el = document.getElementById("enquiry-form");
											if (el) el.scrollIntoView({ behavior: "smooth" });
										}}
									/>
									<Button
										text="Schedule a consultation"
										size="large"
										onClick={() => setIsContactPopupOpen(true)}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>

				<Brands page={faqPage} />

				<section className="bg-dark-100 text-white">
					<div className="max-w-4xl 2xl:max-w-5xl m-auto py-[40px] md:py-[80px] px-4 xl:px-0 flex flex-col gap-10 md:gap-14">
						{KEYNOTE_SPEAKER_SINGAPORE_SECTIONS.map((section) => (
							<div key={section.heading}>
								<h2 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl font-bold mb-4">
									{section.heading}
								</h2>
								{section.paragraphs.map((paragraph) => (
									<p
										key={paragraph.slice(0, 48)}
										className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8 mb-4 last:mb-0"
									>
										{paragraph}
									</p>
								))}
							</div>
						))}
					</div>
				</section>

				<Faqs page={faqPage} />
				<Enquiryform title="Contact Dr. Jerome Joseph" />
				<Testimonials testimonials={testimonials} />
			</div>

			{isContactPopupOpen && (
				<Suspense fallback={null}>
					<ContactPopup isOpen={isContactPopupOpen} onClose={() => setIsContactPopupOpen(false)} />
				</Suspense>
			)}
		</WebLayout>
	);
}
