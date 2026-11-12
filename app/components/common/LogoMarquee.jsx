import { useEffect, useState } from "react";

// The repeated set only exists for the endless scroll, so it is added after hydration
// and never appears in the server HTML. A decorative row (a repeat of logos shown
// elsewhere on the page) is rendered entirely on the client and hidden from assistive tech.
export default function LogoMarquee({
	items,
	getAlt,
	reverse = false,
	decorative = false,
	duration = "120s",
	imgClassName = "h-10 md:h-16 w-auto mx-4 md:mx-16",
}) {
	const [hydrated, setHydrated] = useState(false);
	useEffect(() => setHydrated(true), []);

	const rowClass = `logo-marquee ${reverse ? "logo-marquee-reverse" : ""}`;

	if (decorative && !hydrated) {
		return (
			<div className={rowClass} aria-hidden="true">
				<div className="h-10 md:h-16" />
			</div>
		);
	}

	return (
		<div className={rowClass} aria-hidden={decorative ? "true" : undefined}>
			<div className="logo-marquee-track" style={{ animationDuration: duration }}>
				<div className="logo-marquee-set">
					{items.map((image, index) => {
						const alt = decorative ? "" : getAlt(index);
						return (
							<img
								key={`${image}-${index}`}
								src={image}
								className={imgClassName}
								alt={alt}
								title={alt || undefined}
								loading="lazy"
								decoding="async"
							/>
						);
					})}
				</div>
				{hydrated && (
					<div className="logo-marquee-set" aria-hidden="true">
						{items.map((image, index) => (
							<img
								key={`${image}-dup-${index}`}
								src={image}
								className={imgClassName}
								alt=""
								loading="lazy"
								decoding="async"
							/>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
