import { useState, useRef, useEffect } from "react";
import SectionTitle from "../SectionTitle";
import { IconPlayerSkipBack, IconPlayerSkipForward, IconVolume, IconX, IconPlayerTrackNext, IconPlayerTrackPrev, IconPlayerPlayFilled, IconPlayerPauseFilled, IconVolumeOff } from "@tabler/icons-react";

export default function PodCastPlayList({ playFirstPodcast, setPlayFirstPodcast }) {
	return (
		<div className="bg-dark-100">
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0">
				<SectionTitle
					text="Episodes"
					className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
				/>
				<div className="grid grid-cols-1 gap-x-6 gap-y-8 mt-4 relative z-[20]">
					<PodcastPage playFirstPodcast={playFirstPodcast} setPlayFirstPodcast={setPlayFirstPodcast} />
				</div>
			</div>
		</div>
	)
}

const episodes = [
	{
		id: 1,
		title: "Have you considered these changes today?",
		duration: "3 min 28 sec",
		date: "October 2022",
		src: "/assets/audio.mp3"
	},
	{
		id: 2,
		title: "5 Strategies in Building Your Personal Brand Today",
		duration: "3 min 42 sec",
		date: "October 2022",
		src: "/assets/audio.mp3"
	},
	{
		id: 3,
		title: "Three Industry-Proven Tips to Improve Your Culture Now",
		duration: "3 min 20 sec",
		date: "October 2022",
		src: "/assets/audio.mp3"
	},
	{
		id: 4,
		title: "Getting Employees to Live the Brand",
		duration: "1 min 29 sec",
		date: "October 2022",
		src: "/assets/audio.mp3"
	},
	{
		id: 5,
		title: "Building Personal Brand Online",
		duration: "3 min 26 sec",
		date: "October 2022",
		src: "/assets/audio.mp3"
	},
	{
		id: 6,
		title: "Inside an Internal Brand Workshop",
		duration: "2 min 18 sec",
		date: "October 2022",
		src: "/assets/audio.mp3"
	},
];

function formatTime(time) {
	const minutes = Math.floor(time / 60);
	const seconds = Math.floor(time % 60);
	return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function PodcastPage({ playFirstPodcast, setPlayFirstPodcast }) {
	const [nowPlaying, setNowPlaying] = useState(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [isLoading, setIsLoading] = useState(false);
	const [pendingPlayId, setPendingPlayId] = useState(null);
	const [isMuted, setIsMuted] = useState(false);
	const audioRef = useRef(null);

	const currentIndex = episodes.findIndex((ep) => ep.id === nowPlaying);

	const playEpisodeByIndex = (index) => {
		if (index >= 0 && index < episodes.length) {
			const episodeId = episodes[index].id;
			if (audioRef.current) {
				audioRef.current.pause();
			}
			setNowPlaying(episodeId);
			setIsLoading(true);
			setIsPlaying(false);
			setPendingPlayId(episodeId);
			setCurrentTime(0);
			if (audioRef.current) {
				audioRef.current.currentTime = 0;
			}
		}
	};

	const handlePrev = () => {
		if (currentIndex > 0) {
			playEpisodeByIndex(currentIndex - 1);
		}
	};

	const handleNext = () => {
		if (currentIndex < episodes.length - 1) {
			playEpisodeByIndex(currentIndex + 1);
		}
	};

	useEffect(() => {
		if (audioRef.current) {
			const audio = audioRef.current;

			const updateTime = () => setCurrentTime(audio.currentTime);
			const updateDuration = () => setDuration(audio.duration);
			const onEnded = () => {
				setIsPlaying(false);
				setCurrentTime(0);
			};
			const onCanPlay = () => {
				setIsLoading(false);
				if (pendingPlayId !== null) {
					audio.play().catch(() => setIsPlaying(false));
					setIsPlaying(true);
					setPendingPlayId(null);
				}
			};
			const onWaiting = () => setIsLoading(true);
			const onPlaying = () => setIsLoading(false);

			audio.addEventListener('timeupdate', updateTime);
			audio.addEventListener('loadedmetadata', updateDuration);
			audio.addEventListener('ended', onEnded);
			audio.addEventListener('canplay', onCanPlay);
			audio.addEventListener('waiting', onWaiting);
			audio.addEventListener('playing', onPlaying);

			return () => {
				audio.removeEventListener('timeupdate', updateTime);
				audio.removeEventListener('loadedmetadata', updateDuration);
				audio.removeEventListener('ended', onEnded);
				audio.removeEventListener('canplay', onCanPlay);
				audio.removeEventListener('waiting', onWaiting);
				audio.removeEventListener('playing', onPlaying);
			};
		}
	}, [nowPlaying, isPlaying, pendingPlayId]);

	// Effect to play the first podcast when the playFirstPodcast prop becomes true
	useEffect(() => {
		if (playFirstPodcast && episodes.length > 0) {
			// Play the first podcast
			playEpisodeByIndex(0);
			// Reset the flag
			setPlayFirstPodcast(false);
		}
	}, [playFirstPodcast, setPlayFirstPodcast]);
	
	useEffect(() => {
		if (audioRef.current) {
			audioRef.current.muted = isMuted;
		}
	}, [isMuted]);

	const togglePlay = async (id) => {
		try {
			if (nowPlaying === id) {
				if (isPlaying) {
					audioRef.current.pause();
					setIsPlaying(false);
				} else {
					setIsLoading(true);
					audioRef.current.play();
					setIsPlaying(true);
				}
			} else {
				if (audioRef.current) {
					audioRef.current.pause();
				}
				setNowPlaying(id);
				setIsLoading(true);
				setIsPlaying(false);
				setPendingPlayId(id);
				setCurrentTime(0);
				if (audioRef.current) {
					audioRef.current.currentTime = 0;
				}
			}
		} catch (error) {
			console.error('Playback error:', error);
			setIsPlaying(false);
			setIsLoading(false);
		}
	};

	const handleProgressClick = (e) => {
		const progressBar = e.currentTarget;
		const clickPosition = (e.clientX - progressBar.getBoundingClientRect().left) / progressBar.offsetWidth;
		const newTime = clickPosition * duration;
		audioRef.current.currentTime = newTime;
		setCurrentTime(newTime);
	};

	const handleMuteToggle = () => {
		setIsMuted((prev) => !prev);
	};

	const currentEpisode = episodes.find((ep) => ep.id === nowPlaying);

	return (
		<div>
			<div>
				{/* Now Playing Card
				{nowPlaying && (
					<div className="bg-[#1A1B1E] rounded-xl p-4 mb-6">
						<div className="flex gap-4">
							<div className="relative w-24 h-24 flex-shrink-0">
								<img loading="lazy" decoding="async" 
									src="/images/brand_playbook.jpg" 
									alt={currentEpisode.title}
									className="w-full h-full object-cover rounded-lg" 
								/>
								<div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
									<div className="text-xs font-semibold text-white bg-white/20 px-3 py-1 rounded-full">
										{isLoading ? 'Loading...' : 'Now playing'}
									</div>
								</div>
							</div>
							<div className="flex flex-col justify-between flex-grow">
								<div>
									<div className="text-xs text-gray-400 mb-1">
										BRAND PLAY · {currentEpisode.date}
									</div>
									<h3 className="text-white font-medium line-clamp-2">
										{currentEpisode.title}
									</h3>
								</div>
							</div>
						</div>
					</div>
				)} */}

				<section>
					<div className="space-y-4">
						{episodes.map((episode) => (
							<EpisodeCard 
								key={episode.id} 
								{...episode} 
								isPlaying={nowPlaying === episode.id && isPlaying}
								isLoading={nowPlaying === episode.id && isLoading}
								onPlay={() => togglePlay(episode.id)} 
							/>
						))}
					</div>
				</section>

				{/* Audio Player */}
				{nowPlaying && (
					<footer className="fixed !z-[150] bottom-0 left-0 right-0 bg-[#18181B] text-white shadow-lg border-t border-white/10">
						{/* Progress Bar */}						<div 
							className="h-1 bg-gray-600 cursor-pointer" 
							onClick={handleProgressClick}
							onKeyDown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									handleProgressClick(e);
								}
							}}
							role="slider"
							aria-label="Audio progress"
							aria-valuemin={0}
							aria-valuemax={100}
							aria-valuenow={(currentTime / duration) * 100 || 0}
							tabIndex={0}
						>
							<div 
								className="h-full bg-white"
								style={{ width: `${(currentTime / duration) * 100}%` }}
							/>
						</div>

						<div className="p-4 py-6 flex items-center justify-between">
							<div className="flex items-center gap-4 w-1/2 md:w-1/3">
								<img loading="lazy" decoding="async" 
									src="/images/brand_playbook.jpg" 
									alt={currentEpisode.title}
									title={currentEpisode.title}
									className="w-12 h-12 rounded object-cover" 
								/>
								<div className="truncate">
									<h4 className="font-medium text-sm">{currentEpisode.title}</h4>
									<p className="text-xs text-gray-400">BRAND PLAY</p>
								</div>
							</div>

							<div className="flex items-center gap-6 w-1/2 md:w-1/3 justify-center relative">
								<div className="flex items-center gap-4">
									<IconPlayerTrackPrev size={20} className={`hidden md:block text-gray-400 hover:text-white cursor-pointer ${currentIndex === 0 ? 'opacity-40 cursor-not-allowed' : ''}`} onClick={handlePrev} />
									<IconPlayerSkipBack size={20} className="text-gray-400 hover:text-white cursor-pointer" onClick={() => audioRef.current.currentTime -= 10} />
									<button 
										onClick={() => togglePlay(nowPlaying)}
										className="bg-white text-black rounded-full p-3 hover:bg-gray-200 transition-colors"
										disabled={isLoading}
									>
										{isLoading ? (
											<div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
										) : isPlaying ? (
											<IconPlayerPauseFilled size={20} />
										) : (
											<IconPlayerPlayFilled size={20} />
										)}
									</button>
									<IconPlayerSkipForward size={20} className="text-gray-400 hover:text-white cursor-pointer" onClick={() => audioRef.current.currentTime += 10} />
									<IconPlayerTrackNext size={20} className={`hidden md:block text-gray-400 hover:text-white cursor-pointer ${currentIndex === episodes.length - 1 ? 'opacity-40 cursor-not-allowed' : ''}`} onClick={handleNext} />
								</div>

								<div className="hidden md:flex items-center gap-2 min-w-[120px] absolute top-1/2 translate-y-[-50%] right-0">
									<span className="text-xs text-gray-400">{formatTime(currentTime)}</span>
									<span className="text-xs text-gray-400">/</span>
									<span className="text-xs text-gray-400">{formatTime(duration)}</span>
								</div>
							</div>

							<div className="hidden md:flex items-center gap-4 w-1/3 justify-end">
								<button onClick={handleMuteToggle} className="focus:outline-none">
									{isMuted ? (
										<IconVolumeOff size={20} className="text-gray-400 hover:text-white cursor-pointer" />
									) : (
										<IconVolume size={20} className="text-gray-400 hover:text-white cursor-pointer" />
									)}
								</button>
								<IconX size={20} className="text-gray-400 hover:text-white cursor-pointer" onClick={() => {
									audioRef.current.pause();
									setNowPlaying(null);
									setIsPlaying(false);
								}} />
							</div>
						</div>						<audio
							ref={audioRef}
							src={currentEpisode.src}
							className="hidden"
							controls
						>
							<track kind="captions" src="" label="English captions" />
						</audio>
					</footer>
				)}
			</div>
		</div>
	);
}

function EpisodeCard({ 
	id,	title,
	duration,
	date,
	series = "BRAND PLAY",
	thumbnailPath = "/images/brand_playbook.jpg",
	isPlaying = false,
	isLoading = false,
	onPlay,
}) {
	return (
		<div className="bg-[#1A1B1E] rounded-xl p-3 md:p-4 hover:bg-[#25262B] transition-all duration-300">
			<div className="flex gap-4">
				{/* Thumbnail */}
				<div className="relative w-16 md:w-24 h-16 md:h-24 flex-shrink-0">
					<img loading="lazy" decoding="async" 
						src={thumbnailPath} 
						alt={title} 
						title={title}
						className="w-full h-full object-cover rounded-lg"
					/>
					{(isPlaying || isLoading) && (
						<div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center px-2 h-full w-full">
							{/* <div className="text-xs font-medium text-white bg-white/20 px-2 py-1 rounded-full">
								{isLoading ? 'Loading...' : 'Now playing'}
							</div> */}
							{isPlaying && !isLoading && (
								<div className="flex items-center gap-[2px]">
									<div className="w-[3px] h-3 bg-white rounded-full animate-sound-bar-1"></div>
									<div className="w-[3px] h-4 bg-white rounded-full animate-sound-bar-2"></div>
									<div className="w-[3px] h-2 bg-white rounded-full animate-sound-bar-3"></div>
									<div className="w-[3px] h-5 bg-white rounded-full animate-sound-bar-4"></div>
								</div>
							)}
						</div>
					)}
					{(!isPlaying && !isLoading) && (
						<div className="absolute bottom-0 left-0 text-xl font-semibold text-white w-full h-full rounded-lg bg-black/70 z-[10] flex justify-center items-center">
							Ep {id}
						</div>
					)}
				</div>

				{/* Content */}
				<div className="flex flex-col justify-between flex-grow">
					<div className="flex justify-between items-center h-full gap-2">
						<div>
							<div className="text-xs text-gray-400 mb-1">
								{series} · {date}
							</div>
							<h3 className="text-white font-medium line-clamp-2">
								{title}
							</h3>
							<span className="text-xs text-gray-400">
								{duration}
							</span>
						</div>
						<div >
							<button 
								onClick={onPlay}
								disabled={isLoading}
								>
								{isLoading ? (
									<div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
								) : isPlaying ? (
									<div
										className="bg-black text-white font-semibold text-xs 2xl:!text-[14px] py-2 2xl:py-3 px-2 md:px-5 2xl:px-7 rounded-full hover:opacity-90 transition-colors"
									>
										<div className="flex items-center gap-2">
											<IconPlayerPauseFilled size={18} />
											<span className="hidden md:block">Now playing</span>
										</div>
									</div>
								) : (
									<div
										className="bg-white text-black font-semibold text-xs 2xl:!text-[14px] py-2 2xl:py-3 px-2 md:px-5 2xl:px-7 rounded-full hover:bg-gray-200 transition-colors"
									>
										<div className="flex items-center gap-2">
											<IconPlayerPlayFilled size={18} />
											<span className="hidden md:block">Listen</span>
										</div>
									</div>
								)}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}