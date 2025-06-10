import { useLoaderData } from "@remix-run/react";
import CourseListingPage from "../pages/CourseListingPage";
import { getSession } from "../sessions.server";

export async function loader({ request }) {
    const session = await getSession(request.headers.get("Cookie"));

    if (!session.has("user")) {
      return Response.json({ user: null });
    }

    return Response.json({ user: session.get("user") });
}

export default function Onlineacademy() {
  const { user } = useLoaderData();

  return (
    <>
      <CourseListingPage user={user} />
    </>
  )
}
