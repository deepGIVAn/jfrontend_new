import { useEffect, useRef, useState } from "react";

/** Counts up every `ms` while the element is on screen. Stays at 0 for visitors who prefer less motion. */
export default function usePhotoCycle(ms) {
	const ref = useRef(null);
	const [visible, setVisible] = useState(false);
	const [tick, setTick] = useState(0);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
		const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!visible) return undefined;
		const timer = setInterval(() => setTick((current) => current + 1), ms);
		return () => clearInterval(timer);
	}, [visible, ms]);

	return { ref, tick, visible };
}
