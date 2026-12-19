import { redirect } from "react-router";
import SignIn from "../pages/SignIn";
import { Routespath } from "../lib/routes";
import { getSession } from "../utils/clientSession";
import { useRedirectIfSignedIn } from "../hooks/useRedirectIfSignedIn";

export const meta = () => {
  return [
    { title: "Sign In - Corporate Trainer & AI Training Singapore" },
    { name: "description", content: "Sign in to your account for AI courses, corporate training, and world-class keynote speakers in Singapore. Learn from the best AI trainer in Singapore." },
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

export default function SignInRoute() {
	useRedirectIfSignedIn();
  return <SignIn />;
}
