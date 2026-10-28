export default function LogoMarquee({
	items,
	getAlt,
	reverse = false,
	duration = "120s",
	imgClassName = "h-10 md:h-16 w-auto mx-4 md:mx-16",
}) {
	return (
		<div className={`logo-marquee ${reverse ? "logo-marquee-reverse" : ""}`}>
			<div className="logo-marquee-track" style={{ animationDuration: duration }}>
				<div className="logo-marquee-set">
					{items.map((image, index) => {
						const alt = getAlt(index);
						return (
							<img
								key={`${image}-${index}`}
								src={image}
								className={imgClassName}
								alt={alt}
								title={alt}
								loading="lazy"
								decoding="async"
							/>
						);
					})}
				</div>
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
			</div>
		</div>
	);
}
