import { useEffect } from "react";
import { BooksData } from "../data/books";
import { CourseListData } from "../data/courses";
import CheckoutPage from "../pages/CheckoutPage";
import { useLoaderData, useNavigate } from "@remix-run/react";
import { API_URL } from "../env";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import { redirect } from "@remix-run/node";
import { toast } from "sonner";

export async function loader({params, request}) {
	// first check if user is logined or not
	const session = await getSession(request.headers.get("Cookie"));

	if (!session.has("user")) {
		const returnTo = encodeURIComponent(request.url);
		return redirect(`${Routespath.signin}?return_path=${returnTo}`);
		// return redirect(`${Routespath.signin}`);
	}

	const { order_id } = params;

	let order = null;
	let type = null;
	let user = session.get("user");
	let productexists = false;
	// Check if order_id exists in either BooksData or CourseListData
	const bookExists = BooksData.some(book => book.id === order_id);
	const courseExists = CourseListData.some(course => course.id === order_id);

	if (!bookExists && !courseExists) {
		return Response.json({ order_id:null, order: null, user: null, productexists: false });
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
				"Authorization": user?.token ? `Bearer ${user.token}` : ''
			},
		});
		const data = await res.json();
		if (data?.success) {
			order = data?.data?.product;
			if (data?.productexists) {
				productexists = true;
			}
		} else {
			return Response.json({ order_id:null, order: null, user: null, productexists: false });
		}
	} catch (error) {
		return Response.json({ order_id:null, order: null, user: null, productexists: false });
	}

	return Response.json({ order_id: order_id, order: order, user: user, productexists: productexists });
}

export default function Checkout() {
	const { order_id, order, user, productexists } = useLoaderData();
	console.log("Checkout Page Loaded", productexists);
	const navigate = useNavigate();

	useEffect(() => {
		if (!order_id) {
			toast.error("Invalid order ID. Redirecting back...");
			
			const timer = setTimeout(() => {
				navigate(-1);
			}, 3000);

			return () => clearTimeout(timer);
		}
	}, [order_id]);

	useEffect(() => {
		if (productexists) {
			navigate("/dashboard");
		}
	}, [productexists]);

	if (!order_id || productexists) {
		return <div>Loading..</div>;
	}
	
	return <CheckoutPage order_id={order_id} order={order} user={user} />;
}
