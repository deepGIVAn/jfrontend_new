import { redirect } from "react-router";
import SignUp from "../pages/SignUp";
import { Routespath } from "../lib/routes";
import { getSession } from "../utils/clientSession";
import { useRedirectIfSignedIn } from "../hooks/useRedirectIfSignedIn";

export const meta = () => {
  return [
    { title: "Sign Up - AI Marketing Course & Leadership Training Singapore" },
    { name: "description", content: "Register for AI marketing training, WSQ AI courses, and leadership workshops. Join the top corporate training platform in Singapore and Asia." },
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

export default function SignUpRoute() {
	useRedirectIfSignedIn();

  return <SignUp />;
}
