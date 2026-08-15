import { useLocation } from "@remix-run/react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LazyBot from "../components/bot/LazyBot";
import { useLenis, restartLenis } from "../components/LenisProvider";

export default function WebLayout({children, footer = true, user = null, animate = true, bot = true, header=true, profile, setProfile}) {
	const location = useLocation();
	const lenis = useLenis();
	const isHomepage = location.pathname === "/";
	const shouldAnimate = animate && !isHomepage;

	// Reset scroll position immediately on page change
	useEffect(() => {
		// Reset scroll position immediately
		if (lenis?.current) {
			lenis.current.scrollTo(0, { immediate: true });
		}
		
		// Then ensure proper scrolling after animations complete
		const timer = setTimeout(() => {
			if (lenis?.current) {
				// Force recalculation of scroll dimensions
				restartLenis(lenis);
			}
		}, shouldAnimate ? 1300 : 100);

		return () => clearTimeout(timer);
	}, [location.pathname, lenis, shouldAnimate]);

	return (
		<div className="bg-dark-100 h-screen w-screen">
			{header && <Header user={user} profile={profile} setProfile={setProfile} />}
			{shouldAnimate ? (
				<AnimatePresence
					mode="sync"
					key={location.pathname}
				>
					<motion.div className="bg-dark-100 fixed top-0 left-0 w-screen h-screen z-[50]"
						initial={{ y: '0vh' }}
						animate={{ y: '-100vh' }}
						exit={{ y: '0vh' }}
						transition={{
							duration: 1.2,
							ease: [0.43, 0.13, 0.23, 0.96],
						}}
					>
					</motion.div>
					<motion.div
						initial={{ y: '30vh', opacity: 0.5 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: '30vh', opacity: 0.5 }}
						transition={{
							duration: 1.2,
							ease: [0.43, 0.13, 0.23, 0.96],
							opacity: { duration: 0.3 }
						}}
						className="min-h-screen"
					>
						<main id="main-content">
							{children}
						</main>
						{footer && <Footer />}
					</motion.div>
					{bot && <LazyBot />}
				</AnimatePresence>
			) : (
				<div className="min-h-screen">
					<main id="main-content">
						{children}
					</main>
					{footer && <Footer />}
					{bot && <LazyBot />}
				</div>
			)}
		</div>
	)
}
