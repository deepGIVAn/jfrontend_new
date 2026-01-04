import { useLoaderData } from "@remix-run/react";
import { Routespath } from "../lib/routes";
import CourseDetailPage from "../pages/CourseDetailPage";
import { redirect } from "@remix-run/node";

const COURSE_META = {
	"brand-playbook-course": {
		title: "Brand Playbook Course by Jerome Joseph",
		description:
			"Learn how to build, position, and scale a powerful personal or business brand with Jerome Joseph's Brand Playbook Course.",
	},
	"the-linkedin-personal-branding-masterclass": {
		title: "LinkedIn Personal Branding Masterclass by Jerome Joseph",
		description:
			"Master LinkedIn personal branding to grow visibility, authority, and leads with Jerome Joseph's expert-led masterclass.",
	},
	"sales-mastery-e-learning-module": {
		title: "Sales Mastery E-Learning Module by Jerome Joseph",
		description:
			"Improve sales performance, persuasion, and closing skills with Jerome Joseph's proven sales mastery e-learning module.",
	},
	"global-brand-trends-mini-course": {
		title: "Global Brand Trends Mini Course by Jerome Joseph",
		description:
			"Stay future-ready by learning the latest global brand trends and strategies with this expert-led mini course.",
	},
};

const VALID_COURSES = Object.keys(COURSE_META);

export function meta({ data, params }) {
	const slug = data?.course_slug ?? params?.course_slug;
	const metaFor = COURSE_META[slug];
	if (metaFor) {
		return [
			{ title: metaFor.title },
			{ name: "description", content: metaFor.description },
		];
	}

	return [
		{ title: "Online Academy — Jerome Joseph" },
		{ name: "description", content: "Explore Jerome Joseph's courses on branding, sales, and personal growth." },
	];
}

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
