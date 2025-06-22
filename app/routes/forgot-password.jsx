import { redirect } from "@remix-run/react";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

export async function loader({ request }) {
	const session = await getSession(request.headers.get("Cookie"));
	if (session && session.has("user")) {
		return redirect(Routespath.dashboard);
	}
	return null;
}

export default function ForgotPassword() {
	return (
		<>
			<ForgotPasswordPage />
		</>
	)
}
