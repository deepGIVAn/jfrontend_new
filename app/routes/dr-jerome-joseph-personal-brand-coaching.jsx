// import React from 'react'
import { redirect, useLoaderData } from "@remix-run/react";
import Personalbrandcoaching from "../pages/Personalbrandcoaching";
// import { API_URL } from "../env";

export const meta = () => {
	return [
		{ title: "Personal Branding Coaching | Dr. Jerome Joseph Academy" },
		{ name: "description", content: "Transform your brand with Dr. Jerome Joseph’s personal branding coaching. Learn expert strategies to grow your personal and business identity." },
	];
};

export async function loader() {
	return redirect("/personal-brand-coaching", { status: 301 });
	// let testimonials = [];

	// try {
	//   const response2 = await fetch(`${API_URL}/courses/get-testis/personalbrandpage`, {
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

export default function PersonalbrandcoachingPage() {
	const { testimonials } = useLoaderData();

	return (
		<>
			<Personalbrandcoaching testimonials={testimonials} />
		</>
	)
}
