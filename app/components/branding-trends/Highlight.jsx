import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

/** The light on the trend cards, from the middle of the marker's gradient. */
export const HIGHLIGHT = "#6A7BFF";

/**
 * Key words on a bright marker. It is drawn from left to right when the words scroll into view, then a light
 * passes over it now and then. Without JavaScript the marker is simply there.
 */
export default function Highlight({ className, children }) {
	const ref = useRef(null);
	const [isDrawn, setIsDrawn] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setIsDrawn(true);
			observer.disconnect();
		});
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	return (
		<mark ref={ref} className={clsx("brand-marker", isDrawn && "is-drawn", className)}>
			{children}
		</mark>
	);
}
