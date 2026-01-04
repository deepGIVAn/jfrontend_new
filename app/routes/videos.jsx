import VlogPage from "../pages/VlogPage";

export const meta = () => {
  return [
    { title: "Jerome Joseph Videos - Keynote Talks, Branding & Leadership Insights" },
    { name: "description", content: "Watch keynote talks, brand insights, and leadership videos by Jerome Joseph to learn branding, sales, and influence strategies." },
  ];
};

export default function Vlogs() {
  return (
    <>
      <VlogPage />
    </>
  )
}
