import { redirect } from "@remix-run/node";
import Masterclasspage from "../pages/Masterclasspage";

export const meta = () => {
  return [
    { title: "Corporate Training in AI & Branding | Dr. Jerome Joseph" },
    { name: "description", content: "Corporate Training in AI, Branding, Sales and Culture Transformation by Dr. Jerome Joseph." },
  ];
};

export async function loader() {
  return redirect("/corporate-training", { status: 301 });
}

export default function Masterclasses() {
  return (
    <>
      <Masterclasspage />
    </>
  );
}
