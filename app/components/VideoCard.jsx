import React from 'react';

export default function VideoCard({ mutedOnHover = true, thumbUrl=null, videoUrl=null, alt="Video Thumbnail", title="" }) {
	const playerRef = React.useRef(null);
	const [isHovered, setIsHovered] = React.useState(false);
	const [videoLoaded, setVideoLoaded] = React.useState(false);
	const [isLoading, setIsLoading] = React.useState(false);

	const loadVideo = () => {
		if (!videoLoaded && !isLoading && videoUrl) {
			setIsLoading(true);
			
			// Create video element to preload
			const video = document.createElement('video');
			video.src = videoUrl;
			video.preload = 'auto';
			video.muted = true;
			video.playsInline = true;
			
			// Wait for enough data to play
			video.addEventListener('canplay', () => {
				setVideoLoaded(true);
				setIsLoading(false);
			});
			
			video.addEventListener('error', () => {
				setIsLoading(false);
				console.error('Video failed to load:', videoUrl);
			});
		}
	};

	const onMouseOver = () => {
		setIsHovered(true);
		
		// Start loading video on first hover
		if (!videoLoaded) {
			loadVideo();
		}
		
		// Play video if already loaded
		if (videoLoaded && playerRef.current) {
			const video = playerRef.current;
		
			// Try to play with sound first
			if (!mutedOnHover) {
				video.muted = false;
			}
			video.load();
			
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

	// Play video when it becomes loaded and user is still hovering
	React.useEffect(() => {
		if (videoLoaded && isHovered && playerRef.current) {
			const video = playerRef.current;
			video.muted = mutedOnHover;
			video.play().catch(() => {
				video.muted = true;
				video.play();
			});
		}
	}, [videoLoaded, isHovered, mutedOnHover]);

	if (!thumbUrl || !videoUrl) {
		return null;
	}

	return (
		<button
			className={`card-item-inspiration h-full object-cover aspect-[268/378] group relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#A6B2EB03] to-[#A6B2EB08] overflow-hidden transition-all duration-500 hover:border-white/20 hover:shadow-[0_0_30px_-15px_rgba(255,255,255,0.15)]`}
			onMouseOver={onMouseOver}
			onMouseOut={onMouseOut}
			onFocus={onMouseOver}
			onBlur={onMouseOut}
		>
			{/* Thumbnail Image */}
			<img
				src={thumbUrl}
				alt={alt}
				title={title || alt}
				className={`w-full h-full z-20 relative rounded-xl object-cover transition-opacity duration-300 ${
					isHovered && videoLoaded ? 'opacity-0' : 'opacity-100'
				}`}
				loading="lazy"
				decoding="async"
			/>

			{/* Loading Indicator */}
			{isLoading && isHovered && (
				<div className="absolute inset-0 z-30 flex items-center justify-center bg-black/20">
					<div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
				</div>
			)}

			{/* Video - Only render when loaded */}
			{videoLoaded && (
				<video
					ref={playerRef}
					src={videoUrl}
					className={`absolute inset-0 z-10 w-full h-full rounded-xl object-cover transition-opacity duration-300 ${
						isHovered ? 'opacity-100' : 'opacity-0'
					}`}
					loop
					playsInline
					muted
					preload="none"
					onClick={(e) => {
						e.stopPropagation();
						if (playerRef.current) {
							playerRef.current.muted = !playerRef.current.muted;
						}
					}}
				/>
			)}
		</button>
	)
}
