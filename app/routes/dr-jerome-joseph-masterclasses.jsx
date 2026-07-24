import { redirect } from "@remix-run/react";
import Masterclasspage from "../pages/Masterclasspage";

export const meta = () => {
	return [
		{ title: "Masterclass by Dr. Jerome Joseph | Branding & Leadership Coach" },
		{ name: "description", content: "Join Dr. Jerome Joseph’s masterclass to learn leadership, branding, and business growth strategies from Singapore’s top keynote speaker." },
		{ name: "keywords", content: "Digital marketing masterclass, Business growth masterclass, Social media masterclass, SEO masterclass" }
	];
}

export async function loader() {
	return redirect("/corporate-training", { status: 301 });
}

export default function Masterclasses() {
	return (
		<>
			<Masterclasspage />
		</>
	)
}
