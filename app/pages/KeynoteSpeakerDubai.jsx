import WebLayout from "../layouts/WebLayout";
import HeroSection from "../components/keynote-speaker-dubai/HeroSection";
import Brands from "../components/keynote-speaker-dubai/Brands";
import TalkThemes from "../components/keynote-speaker-dubai/TalkThemes";
import WhoThisIsFor from "../components/keynote-speaker-dubai/WhoThisIsFor";
import TwoWaysSeries from "../components/keynote-speaker-dubai/TwoWaysSeries";
import CustomiseKeynote from "../components/keynote-speaker-dubai/CustomiseKeynote";
import WhyChoose from "../components/keynote-speaker-dubai/WhyChoose";
import AboutJerome from "../components/keynote-speaker-dubai/AboutJerome";
import CaseStudies from "../components/keynote-speaker-dubai/CaseStudies";
import Enquiryform from "../components/meeting/Enquiryform";
import JeromeInAction from "../components/keynote-speaker-dubai/JeromeInAction";
import Testimonials from "../components/keynote-speaker-dubai/Testimonials";
import Faqs from "../components/keynote-speaker-dubai/Faqs";

export default function KeynoteSpeakerDubai({ testimonials = [] }) {
	return (
		<WebLayout animate={true} bot={true}>
			<div className="w-full">
				<HeroSection />
				<Brands />
				<TalkThemes />
				<WhoThisIsFor />
				<TwoWaysSeries />
				<CustomiseKeynote />
				<WhyChoose />
				<AboutJerome />
				<CaseStudies />
				<Enquiryform title="Let's Plan Your Keynote With Dr. Jerome" />
				<JeromeInAction />
				<Testimonials testimonials={testimonials} />
				<Faqs />
			</div>
		</WebLayout>
	);
}
