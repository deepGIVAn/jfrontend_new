import { redirect } from "@remix-run/react";
import SignIn from "../pages/SignIn";
import { Routespath } from "../lib/routes";
import { getSession } from "../sessions.server";

export const meta = () => {
  return [
    { title: "Sign In - Corporate Trainer & AI Training Singapore" },
    { name: "description", content: "Sign in to your account for AI courses, corporate training, and world-class keynote speakers in Singapore. Learn from the best AI trainer in Singapore." },
  ];
};


export async function loader({ request }) {
	const session = await getSession(request.headers.get("Cookie"));

	if (session && session.has("user")) {
		return redirect(Routespath.dashboard);
	}

	return null;
}

export default function SignInRoute() {
  return <SignIn />;
}
