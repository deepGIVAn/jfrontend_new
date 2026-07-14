import { redirect, useLoaderData } from "@remix-run/react";
import Contactpage from "../pages/Contactpage";
// import { API_URL } from "../env";

export const meta = () => {
	return [
		{ title: "Dr. Jerome Joseph - Contact Us - Best Keynote Speakers" },
		{ name: "description", content: "Book Dr. Jerome Joseph as one of the best keynote Speakers and Motivational Speakers about branding. Contact us at jerome@jeromejoseph.com or +65 9271 6973." },
	];
};

export async function loader() {
	return redirect("/contact-us", { status: 301 });
	// let faqs = [];

	// try {
	// 	const response = await fetch(`${API_URL}/courses/get-faqs/contact`, {
	// 		method: "GET",
	// 		headers: {
	// 			"Content-Type": "application/json",
	// 		},
	// 	});
	// 	const data = await response.json();
	// 	faqs = data?.data || [];
	// } catch (error) {
    // console.log("Error fetching faqs:", error);
	// }

	// return Response.json({ faqs: faqs });
}

export default function Contactus() {
	const { faqs } = useLoaderData();
	return (
		<>
			<Contactpage faqs={faqs} />
		</>
	)
}