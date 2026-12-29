import { useLenis } from "../LenisProvider";

const OFFSET = -110;
const WAIT_MS = 700;

/**
 * Lazy photos above the target can load during the scroll and push the target lower (the site's
 * video and Why Choose sections grow once their images arrive). Load those photos first, wait a
 * moment for them, then scroll once.
 */
function loadImagesAbove(target) {
	const pending = [...document.querySelectorAll('img[loading="lazy"]')]
		.filter((img) => target.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_PRECEDING)
		.filter((img) => !img.complete)
		.map((img) => {
			img.loading = "eager";
			return img.decode().catch(() => {});
		});
	if (!pending.length) return Promise.resolve();
	return Promise.race([Promise.all(pending), new Promise((resolve) => setTimeout(resolve, WAIT_MS))]);
}

/** Smooth scroll to a section on this page, through Lenis when it is running. */
export function useScrollTo() {
	const lenis = useLenis();
	return async (id) => {
		const target = document.getElementById(id);
		if (!target) return;
		await loadImagesAbove(target);
		if (lenis?.current) lenis.current.scrollTo(target, { offset: OFFSET, duration: 1.5 });
		else target.scrollIntoView({ behavior: "smooth" });
	};
}
