import AllCourse from "../components/courselisting/AllCourse";
import CourseListingHeroSection from "../components/courselisting/CourseListingHeroSection";
import OnlineAcademy from "../components/courselisting/OnlineAcademy";
import OurCourses from "../components/courselisting/OurCourses";
// import OurProductBundles from "../components/courselisting/OurProductBundles";
import TakeNextSteps from "../components/courselisting/TakeNextSteps";
import WhyChooseOnline from "../components/courselisting/WhyChooseOnline";
import WebLayout from "../layouts/WebLayout";

export default function CourseListingPage({user}) {
	return (
		<WebLayout user={user}>
			<div className='bg-dark-100'>
				<CourseListingHeroSection />
				<OnlineAcademy />
				<WhyChooseOnline />
				<OurCourses />
				<AllCourse />
				{/* <OurProductBundles />
				<AllCourse /> */}
				<TakeNextSteps />
			</div>
		</WebLayout>
	)
}
