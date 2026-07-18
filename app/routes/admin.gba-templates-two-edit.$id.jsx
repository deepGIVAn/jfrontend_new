import { useLoaderData } from "@remix-run/react";
import { API_URL } from "../env";
import AdminGBATemplatesTwoPostPage from "../pages/admin/AdminGBATemplatesTwoPostPage";

export async function loader({ params }) {
	const { id } = params;

	if (!id) {
		throw new Response("Template ID is required", { status: 400 });
	}

	try {
		const response = await fetch(`${API_URL}/blogs/gba-page-two/${id}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});

		if (!response.ok) {
			if (response.status === 404) {
				throw new Response("Template not found", { status: 404 });
			}
			throw new Response("Failed to fetch template", { status: response.status });
		}

		const data = await response.json();

		if (!data.success || !data.data) {
			throw new Response("Template not found", { status: 404 });
		}

		return Response.json({ template: data.data });
	} catch (error) {
		console.error("Error fetching GBA template:", error);
		throw new Response("Failed to load template", { status: 500 });
	}
}

export default function AdminGBATemplatesTwoEditId() {
	const { template } = useLoaderData();
	return <AdminGBATemplatesTwoPostPage template={template} />;
}
