import { useLocation } from "@remix-run/react";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LazyBot from "../components/bot/LazyBot";
import { useLenis, restartLenis } from "../components/LenisProvider";

export default function WebLayout({
	children,
	footer = true,
	user = null,
	bot = true,
	header = true,
	profile,
	setProfile,
	animate = true,
}) {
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

	const content = (
		<div className="bg-dark-100 min-h-screen w-full">
			{header && (
				<Header user={user} profile={profile} setProfile={setProfile} />
			)}
			<div className="min-h-screen">
				<main id="main-content">{children}</main>
				{footer && <Footer />}
				{bot && <LazyBot />}
			</div>
		</div>
	);

	if (animate) {
		return content;
	}

	return (
		<MotionConfig reducedMotion="always">{content}</MotionConfig>
	);
}
