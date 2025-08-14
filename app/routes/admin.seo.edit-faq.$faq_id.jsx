import { useLoaderData } from "@remix-run/react";
import AdminFaqPage from "../pages/admin/AdminFaqPage";
import { API_URL } from "../env";

export async function loader({ params }) {
	const { faq_id } = params;

	let faq = null;

	try {
		const response = await fetch(`${API_URL}/courses/get-faq/${faq_id}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json();
		faq = data?.data || null;
	} catch (error) {
		console.log("Error fetching faq:", error);
	}

	if (!faq) {
		throw new Response("FAQ not found", { status: 404 });
	}

	return Response.json({ faq });
}

export default function AdminFaqEdit() {
	const { faq } = useLoaderData();

	return <AdminFaqPage faq={faq} />;
}
