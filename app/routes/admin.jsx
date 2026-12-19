import { redirect, useLoaderData } from "react-router";
import { Routespath } from "../lib/routes";
import AdminLayout from "../pages/admin/AdminLayout";
import { getSession } from "../utils/clientSession";

export async function clientLoader({ request }) {
	const session = getSession();

	if (!session.has("user")) {
		return redirect(Routespath.signin);
	}

	let user = session.get("user");

	const url = new URL(request.url);
	const pathname = url.pathname;
	const isSeoArea = user?.role == "seo" && pathname.includes("admin/seo");
	if (!isSeoArea && user?.role != "admin") {
		return redirect(Routespath.dashboard);
	}

	return ({ user: user });
}

// The guard must run again when moving between admin pages, not only on first load.
export const shouldRevalidate = () => true;

export default function Admin() {
	const { user } = useLoaderData();

	return <AdminLayout user={user} />;
}
