import React from 'react';

export default function VideoCard({ mutedOnHover = true, thumbUrl=null, videoUrl=null }) {
	const playerRef = React.useRef(null);
	const [isHovered, setIsHovered] = React.useState(false);

	const onMouseOver = () => {
		setIsHovered(true);
		if (playerRef.current) {
			// Try to play with sound first
			if (!mutedOnHover) {
				playerRef.current.muted = false;
			}
			playerRef.current.load();
			setTimeout(() => {
				playerRef.current.play();
				// After 500ms, check if video is stuck (not playing)
				setTimeout(() => {
					const v = playerRef.current;
					// If video is paused or currentTime is still 0, fallback to muted
					if (v && (v.paused)) {
						v.muted = true;
						v.play();
					}
				}, 100);
			}, 50);
		}
	};

	const onMouseOut = () => {
		setIsHovered(false);
		if (playerRef.current) {
			playerRef.current.pause();
			playerRef.current.currentTime = 0;
			playerRef.current.muted = true;
		}
	};

	if (!thumbUrl || !videoUrl) {
		return null;
	}

	return (
			<button
				className={`card-item-inpiration h-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden transition-all duration-500 hover:border-white/20 hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]`}
				style={{}}
				onMouseOver={onMouseOver}
				onMouseOut={onMouseOut}
				onFocus={onMouseOver}
				onBlur={onMouseOut}
			>
				{/* Thumbnail Image */}
				<img
					src={thumbUrl}
					alt="Thumbnail"
					className={`w-full h-full z-20 relative rounded-xl object-cover ${isHovered ? 'opacity-0' : 'opacity-100'}`}
				/>
				{/* Video */}
				<video
					ref={playerRef}
					src={videoUrl}
					className={`absolute inset-0 z-10 w-full h-full rounded-xl object-cover ${isHovered ? 'opacity-100' : 'opacity-0'}`}
					loop
					playsInline
					muted
					onClick={() => {
						playerRef.current.muted = !playerRef.current.muted;
					}}
				/>
			</button>
	)
}
