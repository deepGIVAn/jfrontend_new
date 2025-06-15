import CourseDetailHeroSection from "../components/coursedetail/CourseDetailHeroSection";
import OtherCourses from "../components/coursedetail/OtherCourses";
import WebLayout from "../layouts/WebLayout";

export default function CourseDetailPage({course_slug}) {
	return (
		<WebLayout>
			<div className="bg-dark-100">
				<CourseDetailHeroSection course_slug={course_slug} />
				<OtherCourses />
			</div>
		</WebLayout>
	)
}
