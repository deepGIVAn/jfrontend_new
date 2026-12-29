import clsx from "clsx";
import Photo from "./Photo";

/* Fades: towards the text on large screens, downwards into the text on phones and tablets, and softly at the top and bottom. */
const FADE = {
	left: "lg:[mask-image:linear-gradient(to_right,black_42%,rgba(0,0,0,0.72)_58%,rgba(0,0,0,0.3)_74%,transparent_90%),linear-gradient(to_bottom,transparent,black_18%,black_78%,transparent)]",
	right: "lg:[mask-image:linear-gradient(to_left,black_42%,rgba(0,0,0,0.72)_58%,rgba(0,0,0,0.3)_74%,transparent_90%),linear-gradient(to_bottom,transparent,black_18%,black_78%,transparent)]",
};

/**
 * A stage photo that is part of the section's background, as on the Keynotes and Strategic Advisory pages:
 * it runs to the edge of the screen on one side and melts into the section towards the text.
 */
export default function BlendedPhoto({ photo, side, className }) {
	return (
		<div
			className={clsx(
				"relative w-full aspect-[5/4] sm:aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-y-0 lg:w-[62%] overflow-hidden",
				"[mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:[mask-composite:intersect] lg:[-webkit-mask-composite:source-in]",
				side === "left" ? "lg:left-0" : "lg:right-0",
				FADE[side],
			)}
		>
			<Photo
				{...photo}
				sizes="(min-width: 1024px) 62vw, 100vw"
				className={clsx("absolute inset-0 w-full h-full object-cover", className)}
			/>
		</div>
	);
}
