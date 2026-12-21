import { Link } from "@remix-run/react";
import Button from "../Button";
import { useLenis } from "../LenisProvider";

export const ENQUIRY_ID = "plan-your-event";

/** Wraps the site's <Button> only to give it somewhere to go: a section, a page or an outside link. */
export default function Cta({ to, children, size = "large", onBeforeScroll, className }) {
	const lenis = useLenis();
	const button = (onClick) => (
		<Button size={size} onClick={onClick} customclassName={className}>
			{children}
		</Button>
	);

	if (to.startsWith("#")) {
		return button(() => {
			onBeforeScroll?.();
			const target = document.getElementById(to.slice(1));
			if (!target) return;
			if (lenis?.current) lenis.current.scrollTo(target, { offset: -90, duration: 1.6 });
			else target.scrollIntoView({ behavior: "smooth" });
		});
	}

	if (to.startsWith("/")) {
		return (
			<Link to={to} prefetch="intent">
				{button()}
			</Link>
		);
	}

	return (
		<a href={to} target="_blank" rel="noreferrer">
			{button()}
		</a>
	);
}
