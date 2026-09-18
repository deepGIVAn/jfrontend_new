import Enquiryform from "../components/meeting/Enquiryform";
import AboutJerome from "../components/corporate-training-singapore/AboutJerome";
import Program from "../components/corporate-training-singapore/Program";
import Training from "../components/corporate-training-singapore/Training";
import CaseStudies from "../components/corporate-training-singapore/CaseStudies";
import AboutKeyword from "../components/corporate-training-singapore/AboutKeyword";
import Brands from "../components/corporate-training-singapore/Brands";
import Faqs from "../components/corporate-training-singapore/Faqs";
import HeroSection from "../components/corporate-training-singapore/HeroSection";
import JeromeInAction from "../components/corporate-training-singapore/JeromeInAction";
import NeedHelp from "../components/corporate-training-singapore/NeedHelp";
import TrainingAreas from "../components/corporate-training-singapore/TrainingAreas";
import MeetAi from "../components/corporate-training-singapore/MeetAi";
import Testimonials from "../components/corporate-training-singapore/Testimonials";
import WhyChoose from "../components/corporate-training-singapore/WhyChoose";
import FloatingCTA from "../components/corporate-training-singapore/FloatingCTA";
import WebLayout from "../layouts/WebLayout";

export default function CorporateTrainingSingapore({ testimonials = [] }) {
	return (
		<WebLayout animate={true} bot={true}>
			<div>
				<FloatingCTA />
				<HeroSection />
				<Brands />
				<NeedHelp />
				<TrainingAreas />
				<AboutJerome />
				<Program />
				<Training />
				<CaseStudies />
				<WhyChoose />
				<Enquiryform title="Contact Dr. Jerome Joseph" />
				<AboutKeyword />
				<MeetAi />
				<JeromeInAction />
				<Testimonials testimonials={testimonials} />
				<Faqs />
			</div>
		</WebLayout>
	);
}
