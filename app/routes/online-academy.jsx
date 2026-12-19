import { useEffect, useState } from "react";
import CourseListingPage from "../pages/CourseListingPage";
import { getSessionUser } from "../utils/clientSession";

export const meta = () => {
  const title = "Online AI, Branding & Sales Courses | Dr. Jerome Joseph";
  const description = "Join Dr Jerome Joseph's online academy for courses in AI, branding, sales and personal branding, led by a Hall of Fame speaker.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/online-academy" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export default function Onlineacademy() {
  // The page is pre-rendered signed-out; the signed-in user is picked up in the browser.
  const [user, setUser] = useState(null);
  useEffect(() => {
    setUser(getSessionUser());
  }, []);

  return (
    <>
      <CourseListingPage user={user} />
    </>
  )
}
