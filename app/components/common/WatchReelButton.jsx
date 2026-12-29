import { IconPlayerPlayFilled } from "@tabler/icons-react";

/** Phones only: opens the "in action" reel in the popup, in place of the video card shown on larger screens. */
export default function WatchReelButton({ onClick, className = "" }) {
	return (
		<button type="button" onClick={onClick} className={`md:hidden flex items-center gap-3 text-left text-white ${className}`}>
			<span className="rounded-full p-3 bg-white shrink-0">
				<IconPlayerPlayFilled className="text-black" size={16} />
			</span>
			<span className="uppercase text-sm font-semibold">Watch Dr. Jerome in action</span>
		</button>
	);
}
