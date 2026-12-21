import clsx from "clsx";
import Keynotes from "./Keynotes";
import { IMAGE_DIR } from "./malaysiaData";

const toCard = (kind) => (item) => ({
	title: item.title,
	summary: item.summary,
	subtitle: item.subtitle,
	imageUrl: `${IMAGE_DIR}/${item.image.name}.webp`,
	avifUrl: `${IMAGE_DIR}/${item.image.name}-${item.image.widths.at(-1)}.avif`,
	imageAlt: `${item.title} ${kind} in Malaysia by Dr. Jerome Joseph`,
	color: "#71A3EE",
	description: item.synopsis.map((paragraph) => (
		<p key={paragraph.slice(0, 40)} className="mb-3 last:mb-0">
			{paragraph}
		</p>
	)),
	keyPoints: item.outcomes,
	audience: (
		<ul className="space-y-2">
			{item.idealFor.map((line) => (
				<li key={line}>{line}</li>
			))}
		</ul>
	),
});

/** Fills the keynote cards with this page's programmes. */
export default function Series({ id, title, intro, items, kind, className }) {
	return (
		<div id={id} className={clsx("bg-dark-100 overflow-x-clip scroll-mt-20", className)}>
			<Keynotes page={{ keynotesTitle: <span className="block text-balance">{title}</span>, keynotesSubtitle: intro, keynotes: items.map(toCard(kind)) }} />
		</div>
	);
}
