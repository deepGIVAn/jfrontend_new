export default function LogoMarquee({ items, getAlt, reverse = false, duration = "120s" }) {
	// Two copies only (seamless CSS loop). Do not add srcset ?w= query params — the origin ignores them.
	const track = [...items, ...items];
	return (
		<div className={`logo-marquee ${reverse ? "logo-marquee-reverse" : ""}`}>
			<div className="logo-marquee-track" style={{ animationDuration: duration }}>
				{track.map((image, index) => {
					const alt = getAlt(index % items.length);
					return (
						<img
							key={`${image}-${index}`}
							src={image}
							className="h-10 md:h-16 w-auto mx-4 md:mx-16"
							alt={alt}
							title={alt}
							loading="lazy"
							decoding="async"
						/>
					);
				})}
			</div>
		</div>
	);
}
