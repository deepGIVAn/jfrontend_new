import WebLayout from "../layouts/WebLayout";
import HeroSection from "../components/ai-training/HeroSection";
import Brands from "../components/ai-training/Brands";
import BusinessPriorities from "../components/ai-training/BusinessPriorities";
import WhoThisIsFor from "../components/ai-training/WhoThisIsFor";
import TwoWaysSeries from "../components/ai-training/TwoWaysSeries";
import CustomiseAiTraining from "../components/ai-training/CustomiseAiTraining";
import WhyChoose from "../components/ai-training/WhyChoose";
import AboutJerome from "../components/ai-training/AboutJerome";
import WsqGbaCourses from "../components/ai-training/WsqGbaCourses";
import CaseStudies from "../components/ai-training/CaseStudies";
import ContentSections from "../components/ai-training/ContentSections";
import Enquiryform from "../components/meeting/Enquiryform";
import JeromeInAction from "../components/ai-training/JeromeInAction";
import Testimonials from "../components/corporate-training-singapore/Testimonials";
import Faqs from "../components/ai-training/Faqs";
import { MotionConfig } from "framer-motion";

export default function AITraining({ testimonials = [] }) {
	return (
		<MotionConfig reducedMotion="always">
			<WebLayout animate={false} bot={true}>
				<div className="w-full">
					<HeroSection />
					<Brands />
					<BusinessPriorities />
					<WhoThisIsFor />
					<TwoWaysSeries />
					<CustomiseAiTraining />
					<ContentSections />
					<WhyChoose />
					<AboutJerome />
					<WsqGbaCourses />
					<CaseStudies />
					<Enquiryform title="Contact Dr. Jerome Joseph" />
					<JeromeInAction />
					<Faqs />
					<Testimonials testimonials={testimonials} />
				</div>
			</WebLayout>
		</MotionConfig>
	);
}
