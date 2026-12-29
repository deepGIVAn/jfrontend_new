import clsx from "clsx";
import { IMAGE_DIR } from "./trendsData";

/**
 * Responsive photo. Browsers download only the AVIF width they need. The WebP in `src` is for
 * search engines, because the server sends AVIF files without an image type.
 * `ratio` is [width, height] and reserves the space, so nothing shifts while loading.
 */
export default function Photo({ name, widths, alt, sizes, ratio = [3, 2], priority = false, className, ...rest }) {
	const width = widths[Math.min(1, widths.length - 1)];

	return (
		<picture className="contents">
			<source type="image/avif" srcSet={widths.map((w) => `${IMAGE_DIR}/${name}-${w}.avif ${w}w`).join(", ")} sizes={sizes} />
			<img
				src={`${IMAGE_DIR}/${name}.webp`}
				width={width}
				height={Math.round((width * ratio[1]) / ratio[0])}
				alt={alt}
				loading={priority ? "eager" : "lazy"}
				fetchPriority={priority ? "high" : undefined}
				decoding="async"
				className={clsx("block", className)}
				{...rest}
			/>
		</picture>
	);
}
