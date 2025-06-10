import CourseDetailHeroSection from "../components/coursedetail/CourseDetailHeroSection";
import OtherCourses from "../components/coursedetail/OtherCourses";
import WebLayout from "../layouts/WebLayout";

export default function CourseDetailPage() {
	return (
		<WebLayout>
			<div className="bg-dark-100">
				<CourseDetailHeroSection />
				<OtherCourses />
			</div>
		</WebLayout>
	)
}
