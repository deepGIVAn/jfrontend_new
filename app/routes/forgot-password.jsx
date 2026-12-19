import { redirect } from "react-router";
import { getSession } from "../utils/clientSession";
import { useRedirectIfSignedIn } from "../hooks/useRedirectIfSignedIn";
import { Routespath } from "../lib/routes";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

export const meta = () => {
  return [
    { title: "Forgot Password - AI Keynote Speaker & Innovation Workshop" },
    { name: "description", content: "Recover your account for access to AI innovation speaker programs, professional branding coaching, and corporate training programs worldwide." },
  ];
};


// Pre-rendered at build with no session; the signed-in check runs in the browser.
export async function loader() {
	return null;
}

export async function clientLoader() {
	const session = getSession();
	if (session && session.has("user")) {
		return redirect(Routespath.dashboard);
	}
	return null;
}

export default function ForgotPassword() {
	useRedirectIfSignedIn();
	return (
		<>
			<ForgotPasswordPage />
		</>
	)
}
