import { redirect } from "@remix-run/react";
import Aboutpage from "../pages/Aboutpage";

export const meta = () => {
	return [
		{ title: "About Best Keynote Speaker Singapore  | Dr. Jerome Joseph" },
		{ name: "description", content: "Discover Dr. Jerome Joseph – Singapore's top keynote speaker specializing in branding, leadership, and business growth. Learn more about him today." },
	];
};

export async function loader() {
	return redirect("/about", { status: 301 });
}

export default function AboutUs() {
	return (
		<>
			<Aboutpage />
			{/* ABout Us */}
		</>
	)
}
