import {
	Links,
	Meta,
	Outlet,
	Scripts,
	useLocation,
	// Remove ScrollRestoration as we're handling it with Lenis
} from "@remix-run/react";
import LenisProvider from "./components/LenisProvider";
import ReduxProvider from "./components/ReduxProvider";
import APIInitializer from "./components/APIInitializer";
import { generatePersonSchema, generateOrganizationSchema, generateWebsiteSchema } from "./utils/schema";
import { Toaster } from "sonner";
import DeferredAnalytics from "./components/common/DeferredAnalytics";

import "./tailwind.css";

export const links = () => [
	{ rel: "icon", href: "/favicon.ico", sizes: "any" },
	{ rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "48x48" },
	{ rel: "shortcut icon", href: "/favicon.ico" },
	{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
	{ rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
	{ rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
	{ rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
	{ rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
	{ rel: "manifest", href: "/site.webmanifest" },
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
	},
];


import 'swiper/css';
import "swiper/css/effect-coverflow";
import 'swiper/css/autoplay';

export function Layout({ children }) {
	const location = useLocation();
	const personSchema = generatePersonSchema();
	const organizationSchema = generateOrganizationSchema();
	const websiteSchema = generateWebsiteSchema();

	// Get the current host dynamically
	const getCanonicalUrl = () => {
		if (typeof window !== 'undefined') {
			// Client-side: use window.location
			return `${window.location.protocol}//${window.location.host}${location.pathname}`;
		} else {
			// Server-side: fallback to your domain
			return `https://jeromejoseph.com${location.pathname}`;
		}
	};

	const canonicalUrl = getCanonicalUrl();
	const searchParams = new URLSearchParams(location.search);
	const isSalesTraining = location.pathname.includes('/sales-training') || searchParams.get('path') === 'sales-training';
	const isAiTraining = location.pathname.includes('/ai-training') || searchParams.get('path') === 'ai-training';

	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="apple-mobile-web-app-title" content="Dr. Jerome Joseph" />
				<meta name="google-site-verification" content="Ztn6sEYpVVBbLDzrSbEXBnnetAWnxL2HFsM-tZahVRM" />
				
				<link rel="canonical" href={canonicalUrl} />

				{location.pathname.startsWith('/admin') ||
				location.pathname.startsWith('/dashboard') ||
				['/signin', '/signup', '/forgot-password', '/reset-password', '/thank-you', '/logout'].includes(location.pathname) ||
				location.pathname.startsWith('/order/') ||
				location.pathname.startsWith('/payment-') ||
				location.pathname.startsWith('/read-book/') ||
				location.pathname.startsWith('/learning/') ? (
					<meta name="robots" content="noindex, nofollow" />
				) : (
					<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
				)}
				<meta name="author" content="Dr. Jerome Joseph" />
				<meta name="publisher" content="Dr. Jerome Joseph" />

				{/* Schema.org JSON-LD markup */}
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(personSchema),
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(organizationSchema),
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(websiteSchema),
					}}
				/>
				<Meta />
				<Links />
			</head>
			<body>
				<ReduxProvider>
					<APIInitializer>
						<LenisProvider>{children}</LenisProvider>
					</APIInitializer>
					<DeferredAnalytics />
					<Toaster
						closeButton
						expand={false}
						position="top-center"
						richColors
						duration={4000}
					/>
					<Scripts />
				</ReduxProvider>
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}
