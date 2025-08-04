import { useLoaderData } from "@remix-run/react";
import CourseListingPage from "../pages/CourseListingPage";
import { getSession } from "../sessions.server";

export const meta = () => {
  return [
    { title: "Online Academy by Dr. Jerome Joseph | Learn Leadership & Branding" },
    { name: "description", content: "Join Dr. Jerome Joseph’s online academy to master leadership, branding, and business skills with expert guidance from Singapore’s top speaker." },
  ];
};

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
