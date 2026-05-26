import { redirect } from "@remix-run/react";
import BookPage from "../pages/BookPage";

export const meta = () => {
	return [
		{ title: "Books by Dr. Jerome Joseph | Branding & Leadership Insights" },
		{ name: "description", content: "Discover books by Dr. Jerome Joseph covering branding, leadership, and success strategies. Learn from Singapore’s top keynote speaker today." },
	];
};

export async function loader() {
	return redirect("/books", { status: 301 });
}

export default function Books() {
	return (
		<>
			<BookPage />
		</>
	)
}
