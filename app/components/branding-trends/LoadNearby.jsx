import { useEffect, useRef } from "react";

/**
 * Loads every photo inside it once it is about a screen away. A lazy image in a moving row only starts
 * loading when it slides into view, which leaves the row empty on a slow connection.
 */
export default function LoadNearby({ children }) {
	const ref = useRef(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				entry.target.querySelectorAll('img[loading="lazy"]').forEach((img) => {
					img.loading = "eager";
				});
				observer.disconnect();
			},
			{ rootMargin: "1000px 0px" },
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	return <div ref={ref}>{children}</div>;
}
