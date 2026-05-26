import { useLoaderData } from "@remix-run/react";
import CourseListingPage from "../pages/CourseListingPage";
import { getSession } from "../sessions.server";

export const meta = () => {
  const title = "Online Academy by Dr. Jerome Joseph | Learn Leadership & Branding";
  const description = "Join Dr. Jerome Joseph’s online academy to master leadership, branding, and business skills with expert guidance from Singapore’s top speaker.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
    { property: "og:url", content: "https://jeromejoseph.com/online-academy" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/1a_obl8fe.avif" },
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
