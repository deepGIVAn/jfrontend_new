import clsx from "clsx";
import { Link } from "@remix-run/react";
import Cta, { ENQUIRY_ID } from "./Cta";
import Photo from "./Photo";
import Section, { INLINE_LINK } from "./Section";
import usePhotoCycle from "./usePhotoCycle";
import { ENGAGEMENT_PHOTOS } from "./engagementPhotos";
import { ENGAGEMENTS, IMAGE_DIR } from "./malaysiaData";

const COUNTRIES = Object.keys(ENGAGEMENT_PHOTOS);
const PHOTOS_PER_BOX = COUNTRIES.length * 2;
const CHANGE_MS = 1600; // one box changes at a time

/* Four boxes set like a pinwheel: tall, wide / wide, tall. `turn` is the order in which they change. */
const BOXES = [
	{ className: "col-start-1 row-start-1 row-span-6", turn: 0 },
	{ className: "col-start-2 row-start-1 row-span-4", turn: 2 },
	{ className: "col-start-1 row-start-7 row-span-4", turn: 3 },
	{ className: "col-start-2 row-start-5 row-span-6", turn: 1 },
];

/** Each box starts with a different country and moves on to the next, so the four always show a mix. */
function PhotoBox({ box, number, tick, visible }) {
	const isTall = number === 1 || number === 4;
	const changes = Math.floor((tick - box.turn + 3) / BOXES.length);
	const shown = changes % PHOTOS_PER_BOX;
	// Load the photo on show and the next one, and keep those already seen
	const loaded = Math.min(changes + (visible ? 2 : 1), PHOTOS_PER_BOX);

	return (
		<div className={clsx("relative overflow-hidden rounded-2xl md:rounded-3xl bg-[#11131D]", box.className)}>
			{Array.from({ length: loaded }, (_, index) => {
				const country = COUNTRIES[(number - 1 + index) % COUNTRIES.length];
				const photo = Math.floor(index / COUNTRIES.length) + 1;
				const isShown = index === shown;
				return (
					<Photo
						key={index}
						name={`keynote-speaker-${country}-${number}-${photo}`}
						widths={[480, 900]}
						ratio={isTall ? [900, 1020] : [900, 660]}
						alt={ENGAGEMENT_PHOTOS[country][`${number}-${photo}`]}
						aria-hidden={!isShown}
						sizes="(min-width: 1920px) 430px, (min-width: 1024px) 340px, 50vw"
						className={clsx(
							"absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
							isShown ? "opacity-100 scale-100" : "opacity-0 scale-110",
						)}
					/>
				);
			})}
		</div>
	);
}

export default function Engagements() {
	const { ref, tick, visible } = usePhotoCycle(CHANGE_MS);

	return (
		<Section
			id="engagements"
			rays="right"
			title="Speaking and Training Across Asia Pacific"
			intro={
				<>
					Malaysian companies often work across borders. So does Dr. Jerome, as a{" "}
					<Link to="/best-keynote-speaker-asia" prefetch="intent" className={INLINE_LINK}>
						keynote speaker across Asia
					</Link>
					.
				</>
			}
		>
			<div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-start">
				{/* The photos stay in view while the list scrolls */}
				<div
					ref={ref}
					className="lg:sticky lg:top-28 grid grid-cols-2 grid-rows-[repeat(10,minmax(0,1fr))] gap-2.5 md:gap-4 h-[96vw] sm:h-[84vw] lg:h-[620px] 2xl:h-[720px]"
				>
					{BOXES.map((box, index) => (
						<PhotoBox key={box.className} box={box} number={index + 1} tick={tick} visible={visible} />
					))}
				</div>

				<ol>
					{ENGAGEMENTS.map((item, index) => (
						<li key={item.name} className="flex items-baseline gap-4 md:gap-6 border-b border-white/10 py-5 md:py-6 first:pt-0 last:border-b-0 last:pb-0">
							<span aria-hidden="true" className="w-7 md:w-8 shrink-0 sf-inter-heading text-base md:text-lg font-bold tabular-nums text-[#71A3EE]">
								{String(index + 1).padStart(2, "0")}
							</span>
							<div>
								<h3 className="flex items-center gap-3 sf-inter-heading text-2xl md:text-[32px] font-bold leading-tight text-white">
									{item.name}
									<img
										src={`${IMAGE_DIR}/flags/${item.flag}.svg`}
										alt={`Flag for ${item.name}`}
										loading="lazy"
										decoding="async"
										className="w-5 md:w-6 aspect-[3/2] rounded-[3px] object-cover"
									/>
								</h3>
								<p className="mt-2 text-sm md:text-base leading-relaxed font-medium text-white/70 text-pretty">{item.overview}</p>
							</div>
						</li>
					))}
				</ol>
			</div>
			<div className="mt-10 md:mt-14 flex justify-center">
				<Cta to={`#${ENQUIRY_ID}`}>Discuss Your Event</Cta>
			</div>
		</Section>
	);
}
