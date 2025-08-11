import { redirect, useLoaderData } from "@remix-run/react";
import { Routespath } from "../lib/routes";
import AdminLayout from "../pages/admin/AdminLayout";
import { getSession } from "../sessions.server";

export async function loader({ request }) {
	const session = await getSession(request.headers.get("Cookie"));

	if (!session.has("user")) {
		return redirect(Routespath.signin);
	}

	let user = session.get("user");

	const url = new URL(request.url);
	const pathname = url.pathname;
	if (user && user?.role == "seo" && (pathname.includes("admin/seo"))) {
		console.log("SEO User");
	} else if (user && user?.role != "admin") {
		return redirect(Routespath.dashboard);
	}

	return Response.json({ user: user });
}

export default function Admin() {
	const { user } = useLoaderData();

	return <AdminLayout user={user} />;
}
