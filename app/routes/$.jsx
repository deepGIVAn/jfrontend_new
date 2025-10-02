import { Link, useLoaderData } from "@remix-run/react";
import NotFoundPage from "../pages/NotFoundPage";

export async function loader({ request }) {
	return Response.json(
		{ url: request.url },
		{ status: 404, statusText: "Not Found" }
	);
}

export default function NotFound() {
	const { url } = useLoaderData();

	return <NotFoundPage url={url} />;
}

export function meta() {
	return [
		{ title: "404 - Page Not Found" },
		{ name: "description", content: "The page you were looking for was not found." },
	];
}