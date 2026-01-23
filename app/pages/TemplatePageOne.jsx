import Enquiryform from "../components/meeting/Enquiryform";
import AboutJerome from "../components/templateone/AboutJerome";
import AboutKeyword from "../components/templateone/AboutKeyword";
import Brands from "../components/templateone/Brands";
import Faqs from "../components/templateone/Faqs";
import HeroSection from "../components/templateone/HeroSection";
import JeromeInAction from "../components/templateone/JeromeInAction";
import Keynotes from "../components/templateone/Keynotes";
import MasterClasses from "../components/templateone/MasterClasses";
import MeetAi from "../components/templateone/MeetAi";
import StageImages from "../components/templateone/StageImages";
import Testimonials from "../components/templateone/Testimonials";
import WhyChoose from "../components/templateone/WhyChoose";
import FloatingCTA from "../components/templateone/FloatingCTA";
import WebLayout from "../layouts/WebLayout";

export default function TemplatePageOne({ testimonials, pageData, faqs }) {
	return (
		<WebLayout animate={true} bot={true}>
			<div>
				<FloatingCTA />
				<HeroSection page={pageData} />
				<Brands page={pageData} />
				<Keynotes page={pageData} />
				<MasterClasses page={pageData} />
				<AboutJerome page={pageData} />
				<WhyChoose />
				{/* rectangular boxes */}
				<AboutKeyword page={pageData} />
				<StageImages page={pageData} /> 
				<MeetAi />
				<JeromeInAction />
				<Enquiryform title="Contact dr. jerome joseph" />
				<Faqs faqs={faqs} page={pageData} />
				<Testimonials testimonials={testimonials} />
			</div>
		</WebLayout>
	)
}
