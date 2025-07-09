import { redirect } from "@remix-run/node";
import { Routespath } from "../lib/routes";
import { getSession } from "../sessions.server";
import { useLoaderData } from "@remix-run/react";

export async function loader({ request }) {
		const session = await getSession(request.headers.get("Cookie"));

		if (!session.has("user")) {
			return redirect(Routespath.signin);
		}
		
		let user = session.get("user");
		
		if (user.role !== "admin") {
			return redirect(Routespath.dashboard);
		}

		return Response.json({ user: session.get("user") });
}

export default function VideoLibrary() {
	const { user } = useLoaderData();

	return <VideoLibrary user={user} />
}
