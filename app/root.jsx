import {
	Links,
	Meta,
	Outlet,
	Scripts,
	useLocation,
	// Remove ScrollRestoration as we're handling it with Lenis
	// ScrollRestoration,
} from "@remix-run/react";
import LenisProvider from "./components/LenisProvider";
import ReduxProvider from "./components/ReduxProvider";
import APIInitializer from "./components/APIInitializer";
import { generateFAQSchema, generateLocalBusinessSchema, generateReviewSchema } from "./utils/schema";
import { Toaster } from "sonner";

import "./tailwind.css";

export const links = () => [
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
	const personSchema = generateFAQSchema();
	const organizationSchema = generateReviewSchema();
	const websiteSchema = generateLocalBusinessSchema();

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

	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="google-site-verification" content="Ztn6sEYpVVBbLDzrSbEXBnnetAWnxL2HFsM-tZahVRM" />

				<link rel="canonical" href={canonicalUrl} />

				<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
				<meta name="author" content="Dr. Jerome Joseph" />
				<meta name="publisher" content="Dr. Jerome Joseph" />
				
				<script async src="https://www.googletagmanager.com/gtag/js?id=G-03NDM73CMX"></script>
				<script
					dangerouslySetInnerHTML={{
						__html: `
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', 'G-03NDM73CMX');
						`,
					}}
				/>
				<script async src="https://www.googletagmanager.com/gtag/js?id=AW-1064080135"></script>
				<script
					dangerouslySetInnerHTML={{
						__html: `
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', 'AW-1064080135');
						`,
					}}
				/>
				<script
					dangerouslySetInnerHTML={{
						__html: `
							(function(c,l,a,r,i,t,y){
								c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
								t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
								y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
							})(window, document, "clarity", "script", "tfw6g7fw8c");
						`,
					}}
				/>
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
					{/* Remove ScrollRestoration as we're handling it with Lenis */}
					{/* <ScrollRestoration /> */}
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
