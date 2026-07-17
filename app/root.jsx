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
import { generatePersonSchema, generateOrganizationSchema, generateWebsiteSchema } from "./utils/schema";
import { Toaster } from "sonner";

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
				
				{/* Google Tag Manager */}
				<script
					dangerouslySetInnerHTML={{
						__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PRWQ29MN');`,
					}}
				/>
				{/* End Google Tag Manager */}
				{/* Google Tag Manager for Sales Training */}
				{isSalesTraining && (
					<script
						dangerouslySetInnerHTML={{
							__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K25F8XCS');`,
						}}
					/>
				)}
				{/* End Google Tag Manager for Sales Training */}

				{/* Google tag (gtag.js) for Sales Training */}
				{isSalesTraining && (
					<>
						<script async src="https://www.googletagmanager.com/gtag/js?id=G-65J5EZ7BNH"></script>
						<script
							dangerouslySetInnerHTML={{
								__html: `
									window.dataLayer = window.dataLayer || [];
									function gtag(){dataLayer.push(arguments);}
									gtag('js', new Date());
									gtag('config', 'G-65J5EZ7BNH');
								`,
							}}
						/>
					</>
				)}
				{/* End Google tag (gtag.js) for Sales Training */}
				
				{/* Google Tag Manager for AI Training */}
				{isAiTraining && (
					<script
						dangerouslySetInnerHTML={{
							__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5LW3GV8S');`,
						}}
					/>
				)}
				{/* End Google Tag Manager for AI Training */}

				{/* Google tag (gtag.js) for AI Training */}
				{isAiTraining && (
					<>
						<script async src="https://www.googletagmanager.com/gtag/js?id=G-L2MMETXY7B"></script>
						<script
							dangerouslySetInnerHTML={{
								__html: `
									window.dataLayer = window.dataLayer || [];
									function gtag(){dataLayer.push(arguments);}
									gtag('js', new Date());
									gtag('config', 'G-L2MMETXY7B');
								`,
							}}
						/>
					</>
				)}
				{/* End Google tag (gtag.js) for AI Training */}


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
				{/* Google Tag Manager (noscript) */}
				<noscript>
					<iframe 
						src="https://www.googletagmanager.com/ns.html?id=GTM-PRWQ29MN"
						height="0" 
						width="0" 
						style={{ display: 'none', visibility: 'hidden' }}
						title="gtm-prwq29mn"
					/>
				</noscript>
				{/* End Google Tag Manager (noscript) */}

				{/* Google Tag Manager (noscript) for Sales Training */}
				{isSalesTraining && (
					<noscript>
						<iframe 
							src="https://www.googletagmanager.com/ns.html?id=GTM-K25F8XCS"
							height="0" 
							width="0" 
							style={{ display: 'none', visibility: 'hidden' }}
							title="gtm-k25f8xcs"
						/>
					</noscript>
				)}
				{/* End Google Tag Manager (noscript) for Sales Training */}
				
				{/* Google Tag Manager (noscript) for AI Training */}
				{isAiTraining && (
					<noscript>
						<iframe 
							src="https://www.googletagmanager.com/ns.html?id=GTM-5LW3GV8S"
							height="0" 
							width="0" 
							style={{ display: 'none', visibility: 'hidden' }}
							title="gtm-5lw3gv8s"
						/>
					</noscript>
				)}
				{/* End Google Tag Manager (noscript) for AI Training */}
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
