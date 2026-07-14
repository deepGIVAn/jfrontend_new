import { redirect } from "@remix-run/node";
import { commitSession, getSession } from "../sessions.server";
import { API_URL } from "../env";
import { Routespath } from "../lib/routes";

export const meta = () => {
	return [
		{ title: "Dr. Jerome Joseph - Global Keynote Speaker in Singapore" },
		{ name: "description", content: "Dr. Jerome Joseph is a known corporate trainer and a professional global keynote speaker in Singapore, who has helped Brands to deliver outstanding performance." },
	];
};

export async function loader({ request }) {
		const session = await getSession(request.headers.get("Cookie"));

		if (session.has("user")) {
			return redirect(Routespath.dashboard);
		}

		const url = new URL(request.url);
		const token = url.searchParams.get("token");

		if (!token) {
			return redirect(`${Routespath.signin}?error=missing_token`);
		}

		try {
				const response = await fetch(`${API_URL}/auth/google/verify`, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ token:token })
				});

				if (!response.ok) {
					throw new Error('Token verification failed');
				}
		
				const user = await response.json();
				const session = await getSession();
				session.set("user", user);
				
				return redirect(Routespath.dashboard, {
					headers: {
						"Set-Cookie": await commitSession(session),
					},
				});
				
			} catch (error) {
				console.error("Authentication failed:", error);
				return redirect(`${Routespath.signin}?error=auth_failed`);
				
			}
}

export default function AuthCallback() {
	return (
		<div className="flex justify-center items-center h-screen">
			<div className="text-center">
				<h1 className="text-2xl font-bold mb-4">Processing login...</h1>
				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
			</div>
		</div>
	)
}
