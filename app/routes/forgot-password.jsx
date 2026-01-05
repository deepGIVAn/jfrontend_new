import { redirect } from "@remix-run/react";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

export const meta = () => {
  return [
    { title: "Forgot Password - AI Keynote Speaker & Innovation Workshop" },
    { name: "description", content: "Recover your account for access to AI innovation speaker programs, professional branding coaching, and corporate training programs worldwide." },
  ];
};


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
