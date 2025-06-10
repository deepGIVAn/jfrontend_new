import { useEffect } from "react";
import { BooksData } from "../data/books";
import { CourseListData } from "../data/courses";
import CheckoutPage from "../pages/CheckoutPage";
import { useLoaderData, useNavigate } from "@remix-run/react";
import { useToast } from "../components/common/Toast";
import { API_URL } from "../env";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import { redirect } from "@remix-run/node";

export async function loader({params, request}) {
	// first check if user is logined or not
	const session = await getSession(request.headers.get("Cookie"));

	if (!session.has("user")) {
		const returnTo = encodeURIComponent(request.url);
		return redirect(`${Routespath.signin}?return_path=${returnTo}`);
	}

	const { order_id } = params;

	let order = null;
	let type = null;

	// Check if order_id exists in either BooksData or CourseListData
	const bookExists = BooksData.some(book => book.id === order_id);
	const courseExists = CourseListData.some(course => course.id === order_id);

	if (!bookExists && !courseExists) {
		return Response.json({ order_id:null, order: null, user: null });
	}

	if (bookExists) {
		// order = BooksData.find(book => book.id === order_id);
		type = "book";
	} else if (courseExists) {
		// order = CourseListData.find(course => course.id === order_id);
		type = "course";
	}

	try {
		const res = await fetch(`${API_URL}/products/product/${order_id}?type=${type}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await res.json();
		if (data?.success) {
			order = data?.data?.product;
		} else {
			return Response.json({ order_id:null, order: null, user: null });
		}
	} catch (error) {
		return Response.json({ order_id:null, order: null, user: null });
	}

	return Response.json({ order_id: order_id, order: order, user: session.get("user") });
}

export default function Checkout() {
	const { order_id, order, user } = useLoaderData();
	const { showToast } = useToast();
	const navigate = useNavigate();

	useEffect(() => {
		if (!order_id) {
			showToast({ 
				message: "Invalid order ID. Redirecting back...", 
				type: "error",
				duration: 3000 
			});
			
			const timer = setTimeout(() => {
				navigate(-1);
			}, 3000);
			
			return () => clearTimeout(timer);
		}
	}, [order_id]);
	
	if (!order_id) {
		return null;
	}
	
	return <CheckoutPage order_id={order_id} order={order} user={user} />;
}
