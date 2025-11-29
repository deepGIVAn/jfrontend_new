import { useLoaderData } from "@remix-run/react";
import { Routespath } from "../lib/routes";
import CourseDetailPage from "../pages/CourseDetailPage";
import { redirect } from "@remix-run/node";

const VALID_COURSES = [
	"the-linkedin-personal-branding-masterclass",
	"global-brand-trends-mini-course",
	"brand-playbook-course",
	// "sales-mastery-e-learning-module",
];

export async function loader({ params }) {
	const { course_slug } = params;
	
	if (!VALID_COURSES.includes(course_slug)) {
		return redirect(Routespath.onlineacademy);
	}

	return Response.json({ course_slug });
}

export default function CoursesPage() {
	const { course_slug } = useLoaderData();

	return (
		<>
			<CourseDetailPage course_slug={course_slug} />
		</>
	)
}
