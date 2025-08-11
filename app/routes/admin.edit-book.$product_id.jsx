import { useLoaderData } from "@remix-run/react";
import AdminBookPage from "../pages/admin/AdminBookPage";
// import { API_URL } from "../env";

export async function loader({ params }) {
	const { product_id } = params;

	let book = null;

	// try {
	// 	const response = await fetch(`${API_URL}/books/getbyid/${product_id}`, {
	// 		method: "GET",
	// 		headers: {
	// 			"Content-Type": "application/json",
	// 		},
	// 	});
	// 	const data = await response.json();
	// 	book = data?.data || null;
	// } catch (error) {
	// 	console.log("Error fetching book:", error);
	// }

	// if (!book) {
	// 	throw new Response("Book not found", { status: 404 });
	// }

	return Response.json({ book });
}


export default function AdminEditBookPage() {
	const { book } = useLoaderData();

	return <AdminBookPage book={book} />;
}
