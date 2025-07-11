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

	return Response.json({ user: user });
}

export default function Admin() {
	const { user } = useLoaderData();

	return <AdminLayout user={user} />;
}
