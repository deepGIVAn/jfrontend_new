import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import About from "../components/keynote-speaker-malaysia/About";
import Brands from "../components/keynote-speaker-malaysia/Brands";
import Engagements from "../components/keynote-speaker-malaysia/Engagements";
import Enquiry from "../components/keynote-speaker-malaysia/Enquiry";
import Faqs from "../components/keynote-speaker-malaysia/Faqs";
import Gallery from "../components/keynote-speaker-malaysia/Gallery";
import Hero from "../components/keynote-speaker-malaysia/Hero";
import RecentWork from "../components/keynote-speaker-malaysia/RecentWork";
import { INLINE_LINK } from "../components/keynote-speaker-malaysia/Section";
import Series from "../components/keynote-speaker-malaysia/Series";
import Testimonials from "../components/keynote-speaker-malaysia/Testimonials";
import Watch from "../components/keynote-speaker-malaysia/Watch";
import WhyChoose from "../components/keynote-speaker-malaysia/WhyChoose";
import WhyItMatters from "../components/keynote-speaker-malaysia/WhyItMatters";
import { KEYNOTES, MASTERCLASSES } from "../components/keynote-speaker-malaysia/malaysiaData";

export default function KeynoteSpeakerMalaysia({ testimonials = [] }) {
	return (
		<WebLayout>
			<Hero />
			<Brands />
			<RecentWork />
			<WhyItMatters />
			<Series
				id="keynote-series"
				className="pt-10 md:pt-20"
				kind="keynote"
				items={KEYNOTES}
				title="Keynote Series"
				intro={
					<>
						Choose the{" "}
						<Link to="/keynotes" prefetch="intent" className={INLINE_LINK}>
							keynote
						</Link>{" "}
						closest to your event theme. Each one can be shaped around your industry and audience.
					</>
				}
			/>
			<Series
				id="masterclass-series"
				kind="masterclass"
				items={MASTERCLASSES}
				title="Masterclasses for Teams That Need More Than a Keynote"
				intro={
					<>
						A keynote starts the conversation. A masterclass gives your team time to work on it. See how our{" "}
						<Link to="/corporate-training" prefetch="intent" className={INLINE_LINK}>
							corporate training
						</Link>{" "}
						works.
					</>
				}
			/>
			<About />
			<WhyChoose />
			<Engagements />
			<Gallery />
			<Watch />
			<Enquiry />
			<Faqs />
			<Testimonials testimonials={testimonials} />
		</WebLayout>
	);
}
