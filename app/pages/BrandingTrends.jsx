import WebLayout from "../layouts/WebLayout";
import JeromeInAction from "../components/templateone/JeromeInAction";
import About from "../components/branding-trends/About";
import Brands from "../components/branding-trends/Brands";
import Evolve from "../components/branding-trends/Evolve";
import Faqs from "../components/branding-trends/Faqs";
import Gallery from "../components/branding-trends/Gallery";
import Hero from "../components/branding-trends/Hero";
import Intro from "../components/branding-trends/Intro";
import LoadNearby from "../components/branding-trends/LoadNearby";
import ReportForm from "../components/branding-trends/ReportForm";
import Trends from "../components/branding-trends/Trends";
import WhyChoose from "../components/branding-trends/WhyChoose";

/*
 * Landing page for the 5 Branding Trends report. The template's video section
 * is imported as it is; the rest are this page's own copies in components/branding-trends.
 */
export default function BrandingTrends() {
	return (
		<WebLayout>
			<div className="bg-dark-100">
				<Hero />
				<Brands />
				<Intro />
				<Trends />
				<Evolve />
				<About />
				<WhyChoose />
				<LoadNearby>
					<Gallery />
				</LoadNearby>
				{/* Reserves the 16:9 thumbnails before they load, so scrolling to the form lands in the right place */}
				<div className="[&_img.object-cover]:aspect-video">
					<JeromeInAction />
				</div>
				<ReportForm />
				<Faqs />
			</div>
		</WebLayout>
	);
}
