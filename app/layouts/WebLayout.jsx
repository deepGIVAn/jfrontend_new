import { useLocation } from "@remix-run/react";
import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LazyBot from "../components/bot/LazyBot";
import { useLenis, restartLenis } from "../components/LenisProvider";

export default function WebLayout({children, footer = true, user = null, bot = true, header=true, profile, setProfile}) {
	const location = useLocation();
	const lenis = useLenis();

	// Reset scroll position immediately on page change
	useEffect(() => {
		if (lenis?.current) {
			lenis.current.scrollTo(0, { immediate: true });
		}
		
		const timer = setTimeout(() => {
			if (lenis?.current) {
				restartLenis(lenis);
			}
		}, 100);

		return () => clearTimeout(timer);
	}, [location.pathname, lenis]);

	return (
		<div className="bg-dark-100 min-h-screen w-full max-w-full overflow-x-hidden">
			{header && <Header user={user} profile={profile} setProfile={setProfile} />}
			<div className="min-h-screen w-full max-w-full overflow-x-hidden">
				<main id="main-content" className="w-full max-w-full overflow-x-hidden">
					{children}
				</main>
				{footer && <Footer />}
				{bot && <LazyBot />}
			</div>
		</div>
	);
}
