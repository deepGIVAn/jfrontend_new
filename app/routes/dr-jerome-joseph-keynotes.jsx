import { redirect } from "@remix-run/react";
import Keynotespage from "../pages/Keynotespage";

export const meta = () => {
	return [
		{ title: "Global Keynote Speaker | Dr. Jerome Joseph" },
		{ name: "description", content: "Book Dr. Jerome Joseph, a top global keynote speaker in Singapore. Expert in branding, leadership, and business success to inspire your next event." },
		{
			name: "keywords",
			content: "Motivational keynotes, Business keynote sessions, Digital keynote presentations, Marketing keynote speaker, Top keynote speaker in Singapore, Business speaker Singapore, Singapore event speaker, Professional keynote speaker Singapore, Leadership training workshops, Entrepreneur speaker sessions, Personal branding masterclass, Corporate speaking engagements, Digital strategy workshops, Branding and storytelling keynotes, Business transformation talks, Growth marketing keynote"
		},
	];
};

export async function loader() {
	return redirect("/keynotes", { status: 301 });
}

export default function Keynotes() {
	return (
		<>
			<Keynotespage />
		</>
	)
}
