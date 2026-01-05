import { redirect } from "@remix-run/react";
import SignUp from "../pages/SignUp";
import { Routespath } from "../lib/routes";
import { getSession } from "../sessions.server";

export const meta = () => {
  return [
    { title: "Sign Up - AI Marketing Course & Leadership Training Singapore" },
    { name: "description", content: "Register for AI marketing training, WSQ AI courses, and leadership workshops. Join the top corporate training platform in Singapore and Asia." },
  ];
};



export async function loader({ request }) {
  const session = await getSession(request.headers.get("Cookie"));

  if (session && session.has("user")) {
    return redirect(Routespath.dashboard);
  }

  return null;
}

export default function SignUpRoute() {

  return <SignUp />;
}
