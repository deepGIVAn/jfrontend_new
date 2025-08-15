import { API_URL } from "../env";
import { useLoaderData } from "@remix-run/react";
import AdminAddTestiPage from "../pages/admin/AdminAddTestiPage";

export async function loader({ params }) {
	const { id } = params;
	let testimonial = null;
	
	try {
		const response = await fetch(`${API_URL}/courses/get-testi/${id}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json();
		testimonial = data?.data || null;
	} catch (error) {
		console.log("Error fetching testimonial:", error);
	}
	
	if (!testimonial) {
		throw new Response("Testimonial not found", { status: 404 });
	}
	
	return Response.json({ testimonial });
}

export default function AdminEditTestimonialId() {
	const { testimonial } = useLoaderData();
	return <AdminAddTestiPage testimonial={testimonial} />;
}
