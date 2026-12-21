import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { IconArrowsMaximize, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import Photo from "./Photo";
import Section from "./Section";
import { GALLERY } from "./malaysiaData";

const PopupOverlay = lazy(() => import("../common/PopupOverlay"));
const WIDTHS = [480, 960, 1600];
const half = Math.ceil(GALLERY.length / 2);
const ROWS = [GALLERY.slice(0, half), GALLERY.slice(half)];

function Arrow({ direction, onClick }) {
	const Icon = direction < 0 ? IconChevronLeft : IconChevronRight;
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={direction < 0 ? "Previous photo" : "Next photo"}
			className={clsx(
				"absolute top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white flex items-center justify-center text-black transition-transform hover:scale-110",
				direction < 0 ? "left-3" : "right-3",
			)}
		>
			<Icon size={24} />
		</button>
	);
}

/** One moving row. The photos repeat so the row never ends; only the first set can be reached by keyboard. */
function Row({ photos, reverse, onOpen }) {
	return (
		<div className="stage-marquee group/row">
			<div
				className="stage-marquee-track group-hover/row:[animation-play-state:paused] group-focus-within/row:[animation-play-state:paused]"
				style={{ animationDuration: "55s", animationDirection: reverse ? "reverse" : "normal" }}
			>
				{[0, 1].map((set) => (
					<div key={set} className="stage-marquee-set" aria-hidden={set === 1 || undefined}>
						{[0, 1].map((copy) =>
							photos.map((photo) => (
								<button
									key={`${copy}-${photo.name}`}
									type="button"
									tabIndex={set + copy === 0 ? 0 : -1}
									aria-hidden={copy === 1 || undefined}
									aria-label={`Enlarge photo: ${photo.caption}`}
									onClick={() => onOpen(GALLERY.indexOf(photo))}
									className="group relative mx-1.5 md:mx-2.5 h-[180px] w-[270px] md:h-[270px] md:w-[405px] 2xl:h-[320px] 2xl:w-[480px] shrink-0 overflow-hidden rounded-xl md:rounded-2xl bg-[#11131D]"
								>
									<Photo
										name={photo.name}
										widths={WIDTHS}
										alt={set + copy === 0 ? photo.alt : ""}
										sizes="(min-width: 1536px) 480px, (min-width: 768px) 405px, 270px"
										className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
									/>
									<span className="absolute right-3 top-3 rounded-full bg-white p-2.5 text-black opacity-0 scale-75 transition duration-300 group-hover:opacity-100 group-hover:scale-100">
										<IconArrowsMaximize size={16} />
									</span>
								</button>
							)),
						)}
					</div>
				))}
			</div>
		</div>
	);
}

/** Two rows of event photos moving in opposite directions. They stop under the pointer, and a click enlarges a photo. */
export default function Gallery() {
	const [zoomed, setZoomed] = useState(null);
	const isZoomed = zoomed !== null;
	const step = useCallback((by) => setZoomed((current) => (current + by + GALLERY.length) % GALLERY.length), []);

	useEffect(() => {
		if (!isZoomed) return undefined;
		const onKey = (event) => {
			if (event.key === "ArrowRight") step(1);
			if (event.key === "ArrowLeft") step(-1);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [isZoomed, step]);

	const photo = isZoomed ? GALLERY[zoomed] : null;

	return (
		<Section
			id="gallery"
			rays="right"
			title="In the Room: Penang and Kuala Lumpur"
			intro="See the stage, the screens and the people from recent sessions in Malaysia."
			after={
				<>
					<div className="relative z-10 flex flex-col gap-3 md:gap-5">
						<Row photos={ROWS[0]} onOpen={setZoomed} />
						<Row photos={ROWS[1]} onOpen={setZoomed} reverse />
					</div>
					{photo && (
						<Suspense fallback={null}>
							<PopupOverlay
								isOpen
								onClose={() => setZoomed(null)}
								contentClassName="relative w-[min(94vw,1100px)] rounded-2xl bg-[#0A0B11] border border-white/15 p-2 md:p-3"
							>
								<div className="relative">
									<Photo
										key={photo.name}
										name={photo.name}
										widths={WIDTHS}
										alt={photo.alt}
										sizes="(min-width: 1180px) 1076px, 92vw"
										className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
									/>
									<Arrow direction={-1} onClick={() => step(-1)} />
									<Arrow direction={1} onClick={() => step(1)} />
								</div>
								<p className="px-4 pt-4 pb-3 text-center text-sm md:text-base font-semibold text-white">{photo.caption}</p>
							</PopupOverlay>
						</Suspense>
					)}
				</>
			}
		/>
	);
}
