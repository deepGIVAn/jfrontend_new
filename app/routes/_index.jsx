import { useLoaderData } from "@remix-run/react";
import Homepage from "../pages/Homepage";
import { API_URL } from "../env";

export const meta = () => {
  return [
    { title: "Jerome Joseph - Global Keynote Speaker in Singapore" },
    { name: "description", content: "Jerome Joseph is a known corporate trainer and a professional global keynote speaker in Singapore, who has helped Brands to deliver outstanding performance." },
  ];
};

export async function loader() {
  let blogs = [];
  let testimonials = [];

  try {
    const response = await fetch(`${API_URL}/blogs/getforhome`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const response2 = await fetch(`${API_URL}/courses/get-testis/homepage`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    const data2 = await response2.json();
    blogs = data?.data || [];
    testimonials = data2?.data || [];
  } catch (error) {
    console.log("Error fetching blogs:", error);
  }

  return Response.json({ blogs: blogs, testimonials: testimonials });
}

export default function Index() {
  const { blogs, testimonials } = useLoaderData();
  return (
    <>
      <Homepage blogs={blogs} testimonials={testimonials} />
      {/* Home */}
    </>
  );
}
