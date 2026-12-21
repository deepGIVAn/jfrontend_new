import { useState } from "react";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import BorderWrapper from "../common/BorderWrapper";
import Photo from "./Photo";
import Section from "./Section";
import { VIDEOS } from "./malaysiaData";

/** Shows only a poster until it is clicked, so no video or YouTube code loads with the page. */
function VideoCard({ label, poster, large = false, children }) {
	const [playing, setPlaying] = useState(false);

	return (
		<BorderWrapper>
			<div
				className={`relative aspect-video overflow-hidden rounded-lg md:rounded-xl bg-black ${large ? "md:aspect-auto md:h-full" : ""}`}
			>
				{playing ? (
					children
				) : (
					<button
						type="button"
						onClick={() => setPlaying(true)}
						aria-label={`Play video: ${label}`}
						className="group absolute inset-0 h-full w-full"
					>
						{poster}
						<span className="absolute inset-0 flex items-center justify-center">
							<span
								className={`rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-110 ${large ? "p-4 md:p-5" : "p-2 md:p-3"}`}
							>
								<IconPlayerPlayFilled size={large ? 24 : 18} />
							</span>
						</span>
					</button>
				)}
			</div>
		</BorderWrapper>
	);
}

export default function Watch() {
	return (
			<Section
				id="watch"
				rays="left"
				title="Watch Dr. Jerome Joseph in Action"
				intro="Watch the showreel to see his pace, stories and stage style before you shortlist him."
			>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch">
					<VideoCard
						large
						label="Dr. Jerome Joseph showreel"
						poster={
							<Photo
								name="video-showreel"
								widths={[480, 800, 1280]}
								ratio={[16, 9]}
								alt="Keynote speaker Dr. Jerome Joseph showreel: branding, AI and sales"
								sizes="(min-width: 768px) 560px, 100vw"
								className="h-full w-full object-cover"
							/>
						}
					>
						<iframe
							src="https://www.youtube-nocookie.com/embed/xB7gQ0tNQEo?autoplay=1"
							title="Dr. Jerome Joseph showreel"
							className="h-full w-full"
							allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
							allowFullScreen
						/>
					</VideoCard>
					<div className="grid grid-cols-2 gap-4 md:gap-8">
						{VIDEOS.map((video) => (
							<VideoCard
								key={video.name}
								label={video.label}
								poster={
									<Photo
										name={video.name}
										widths={[320, 640]}
										ratio={[16, 9]}
										alt={`${video.label} keynote clip by Dr. Jerome Joseph`}
										sizes="(min-width: 768px) 260px, 46vw"
										className="h-full w-full object-cover"
									/>
								}
							>
								{/* eslint-disable-next-line jsx-a11y/media-has-caption */}
								<video src={video.src} controls autoPlay playsInline className="h-full w-full object-contain" />
							</VideoCard>
						))}
					</div>
				</div>
			</Section>
	);
}
