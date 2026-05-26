import { redirect } from "@remix-run/react";
import Aipage from "../pages/Aipage";

export const meta = () => {
	return [
		{ title: "Meet Dr. Jerome Joseph AI | Branding & Leadership Expert" },
		{ name: "description", content: "Meet Dr. Jerome Joseph AI - your guide to leadership, branding, and business success. Discover expert insights from Singapore’s top speaker." },
	];
};

export async function loader() {
	return redirect("/ai", { status: 301 });
}

export default function Ai() {
	return (
		<>
			<Aipage />
		</>
	)
}
