import { redirect } from "@remix-run/node";
import { Routespath } from "../lib/routes";

export const meta = () => {
  return [
    { title: "Blogs | Insights from Dr. Jerome Joseph on Branding & Success" },
    { name: "description", content: "Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore’s top keynote speaker." },
  ];
};

export async function loader() {
  return redirect(Routespath.blogs, { status: 301 });
}

export default function Blogspage() {
  return null;
}
