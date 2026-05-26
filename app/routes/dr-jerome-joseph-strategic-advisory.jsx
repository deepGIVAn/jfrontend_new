// import { redirect, useLoaderData } from "@remix-run/react";
import { redirect } from "@remix-run/react";
// import { API_URL } from "../env";
// import Strategicadvisory from "../pages/Strategicadvisory";

export const meta = () => {
	return [
		{ title: "Strategic Advisory Services | Dr. Jerome Joseph Expertise" },
		{ name: "description", content: "Unlock growth with Dr. Jerome Joseph’s strategic advisory services. Get expert guidance in branding, leadership, and business strategy today." },
	];
};

export async function loader() {
	return redirect("/strategic-advisory", { status: 301 });
	// let testimonials = [];

	// try {
	//   const response2 = await fetch(`${API_URL}/courses/get-testis/strategicadvisory`, {
	//     method: "GET",
	//     headers: {
	//       "Content-Type": "application/json",
	//     },
	//   });
	//   const data2 = await response2.json();
	//   testimonials = data2?.data || [];
	// } catch (error) {
	//   console.log("Error fetching testimonials:", error);
	// }

	// return Response.json({ testimonials: testimonials });
}

export default function StrategicadvisoryPage() {
	// const { testimonials } = useLoaderData();

	return (
		<>Loading...</>
	)

	// return (
	//   <>
	//     <Strategicadvisory testimonials={testimonials} />
	//   </>
	// )
}
