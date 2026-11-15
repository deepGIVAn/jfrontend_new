import { useEffect, useState } from "react";

/**
 * Returns true once the page has finished loading and the browser is idle.
 * Used to hold back heavy, non-critical media (hero showreel video) so it
 * does not compete with text, CSS and the hero image for bandwidth.
 */
export default function useAfterPageLoad(idleTimeout = 2000) {
	const [ready, setReady] = useState(false);

	useEffect(() => {
		let idleId;
		let timeoutId;
		let cancelled = false;

		const enable = () => {
			if (!cancelled) setReady(true);
		};

		const schedule = () => {
			if ("requestIdleCallback" in window) {
				idleId = window.requestIdleCallback(enable, { timeout: idleTimeout });
			} else {
				timeoutId = setTimeout(enable, 1500);
			}
		};

		if (document.readyState === "complete") {
			schedule();
		} else {
			window.addEventListener("load", schedule, { once: true });
		}

		return () => {
			cancelled = true;
			window.removeEventListener("load", schedule);
			if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
			if (timeoutId) clearTimeout(timeoutId);
		};
	}, [idleTimeout]);

	return ready;
}
