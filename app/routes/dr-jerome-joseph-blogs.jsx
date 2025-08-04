import { useLoaderData } from "@remix-run/react";
import BlogPage from "../pages/BlogPage";
import { API_URL } from "../env";

export const meta = () => {
  return [
    { title: "Blogs | Insights from Dr. Jerome Joseph on Branding & Success" },
    { name: "description", content: "Explore blogs by Dr. Jerome Joseph. Learn expert tips on branding, leadership, and business growth from Singapore’s top keynote speaker." },
  ];
};

export async function loader() {
  let blogs = [];

  try {
    const response = await fetch(`${API_URL}/blogs/getall`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    blogs = data?.data || [];
  } catch (error) {
    console.log("Error fetching blogs:", error);
  }

  return { blogs };
}

export default function Blogspage() {
  const { blogs } = useLoaderData();

  return <BlogPage blogs={blogs} />;
}
