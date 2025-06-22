import { redirect, useLoaderData } from "@remix-run/react";
import { Routespath } from "../lib/routes";
import ResetPasswordPage from "../pages/ResetPasswordPage";
import { getSession } from "../sessions.server";
import { API_URL } from "../env";

export async function loader({params, request }) {
	const session = await getSession(request.headers.get("Cookie"));
	if (session && session.has("user")) {
		return redirect(Routespath.dashboard);
	}

	const { token } = params;
	if (!token) {
		return redirect(Routespath.signin);
	}

	try {
		const response = await fetch(`${API_URL}/auth/verify-token`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ verifyToken: token }),
		});
		const data = await response.json();
		if (!data.success) {
			return redirect(Routespath.signin);
		}
	} catch (error) {
		return redirect(Routespath.signin);
	}
	
	return Response.json({ token });
}

export default function ResetPassword() {
	const { token } = useLoaderData();

	if (!token) {
		return null;
	}

	return (
		<>
			<ResetPasswordPage token={token} />
		</>
	);
}