import { redirect } from "@remix-run/node";
import Dashboard from "../pages/Dashboard";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import { useLoaderData } from "@remix-run/react";
import { useState } from "react";

export async function loader({ request }) {
    const session = await getSession(request.headers.get("Cookie"));

    if (!session.has("user")) {
      return redirect(Routespath.signin);
    }

    return Response.json({ user: session.get("user") });
}

export default function DashboardPage() {
  const { user } = useLoaderData();

  const [profile, setProfile] = useState(false);

  return <Dashboard user={user} profile={profile} setProfile={setProfile} />;
}
