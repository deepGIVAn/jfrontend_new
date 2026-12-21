import clsx from "clsx";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import Cta, { ENQUIRY_ID } from "./Cta";
import Photo from "./Photo";
import Section from "./Section";
import usePhotoCycle from "./usePhotoCycle";
import { RECENT_EVENTS } from "./malaysiaData";

/** The event's photos fade into each other. `offset` keeps the three cards from changing together. */
function EventPhotos({ event, offset, className, sizes }) {
	const { ref, tick, visible } = usePhotoCycle(3600 + offset * 500);
	// The other photos load only once the card is on screen
	const photos = visible || tick > 0 ? event.photos : event.photos.slice(0, 1);
	const shown = tick % event.photos.length;

	return (
		<div ref={ref} className={clsx("relative shrink-0 overflow-hidden", className)}>
			{photos.map((photo, index) => (
				<Photo
					key={photo.name}
					name={photo.name}
					widths={[480, 960, 1600]}
					alt={photo.alt}
					aria-hidden={index !== shown}
					sizes={sizes}
					className={clsx(
						"absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
						index === shown ? "opacity-100" : "opacity-0",
					)}
					style={{ objectPosition: photo.position }}
				/>
			))}
		</div>
	);
}

function EventCard({ event, index, large = false }) {
	return (
		<AnimatedBorderWrapper rayColor={event.ray} fillHeight>
			<article
				id={event.id}
				className={clsx(
					"flex h-full flex-col bg-gradient-to-l from-[rgba(166,178,235,0.10)] to-[rgba(166,178,235,0.02)]",
					!large && "sm:flex-row",
				)}
			>
				<EventPhotos
					event={event}
					offset={index}
					className={large ? "aspect-[3/2] lg:aspect-auto lg:min-h-[340px] lg:flex-1" : "aspect-[3/2] sm:aspect-auto sm:w-[40%]"}
					sizes={large ? "(min-width: 1920px) 710px, (min-width: 1024px) 600px, 100vw" : "(min-width: 640px) 560px, 100vw"}
				/>
				<div className={clsx("flex flex-col justify-center p-5 md:p-7", !large && "flex-1")}>
					<img src={event.logo.src} alt={event.logo.alt} loading="lazy" decoding="async" className={clsx("mb-4 w-auto self-start", event.logo.className)} />
					<h3 className="sf-inter-heading text-xl md:text-2xl font-bold !leading-tight text-white text-balance">{event.title}</h3>
					<ul className="mt-3.5 flex flex-wrap gap-2">
						{event.facts.map((fact) => (
							<li key={fact} className="rounded-full bg-white px-3.5 py-1.5 text-[13px] md:text-sm font-bold leading-snug text-black">
								{fact}
							</li>
						))}
					</ul>
					<p className="mt-4 text-sm md:text-[15px] leading-relaxed font-medium text-white/75 text-pretty">{event.text}</p>
				</div>
			</article>
		</AnimatedBorderWrapper>
	);
}

/** The event with the most to say gets the large card. The other two sit beside it. */
export default function RecentWork() {
	const [main, ...others] = RECENT_EVENTS;

	return (
		<Section
			id="recent-work"
			rays="left"
			title="Recent Keynotes and Training in Malaysia"
			intro="The best way to judge a speaker is to look at the rooms they have already worked. Here are three from Malaysia."
		>
			<div className="grid lg:grid-cols-2 gap-4 md:gap-5">
				<EventCard event={main} index={0} large />
				<div className="grid gap-4 md:gap-5">
					{others.map((event, index) => (
						<EventCard key={event.id} event={event} index={index + 1} />
					))}
				</div>
			</div>
			<div className="mt-10 md:mt-12 flex justify-center">
				<Cta to={`#${ENQUIRY_ID}`}>Plan Your Malaysia Event</Cta>
			</div>
		</Section>
	);
}
