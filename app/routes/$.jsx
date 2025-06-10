import { Link, useLoaderData } from "@remix-run/react";

export async function loader({ request }) {
		return Response.json(
			{ url: request.url },
			{ status: 404, statusText: "Not Found" }
		);
}

export default function NotFound() {
	const { url } = useLoaderData();

	return (
		<div className="flex flex-col items-center justify-center min-h-screen text-center">
			<h1 className="text-6xl font-bold text-gray-800">404</h1>
			<p className="text-xl text-gray-600 mt-4 font-extralight">Page Not Found</p>
			<p className="text-gray-500 mt-2">
				The requested URL <span className="font-mono">{url}</span> was not found
				on this server.
			</p>
			<Link
				to="/"
				prefetch="intent"
				className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
			>
				Go Back Home
			</Link>
		</div>
	)
}

export function meta() {
	return [
		{ title: "404 - Page Not Found" },
		{ name: "description", content: "The page you were looking for was not found." },
	];
}