import PopupOverlay from "../common/PopupOverlay";

const SALES_TRAINING_URL = "https://jeromejoseph.com/sales-training-singapore";
const LINK_PHRASE = "sales training in Singapore";

function renderSynopsisWithLink(synopsis) {
	if (!synopsis) return null;

	const index = synopsis.indexOf(LINK_PHRASE);
	if (index === -1) return synopsis;

	const before = synopsis.slice(0, index);
	const after = synopsis.slice(index + LINK_PHRASE.length);

	return (
		<>
			{before}
			<a
				href={SALES_TRAINING_URL}
				className="text-[#8DC8FF] hover:underline underline-offset-2"
			>
				{LINK_PHRASE}
			</a>
			{after}
		</>
	);
}

export default function ProgrammeDetailPopup({ isOpen, onClose, data }) {
	if (!data) return null;

	const title = data.title || "";
	const subtitle =
		data.subtitle ||
		(data.popupTitle?.includes(":")
			? data.popupTitle.split(/:\s*/).slice(1).join(": ").trim()
			: "");
	const outcomes = data.outcomes || [];
	const idealFor = data.idealFor || [];

	return (
		<PopupOverlay
			isOpen={isOpen}
			onClose={onClose}
			contentClassName="bg-[#0A0B11] h-auto w-full max-w-3xl rounded-2xl my-24 py-10 md:py-12 px-6 md:px-10 relative border border-white/15"
		>
			<div className="text-left pr-8">
				<div className="mb-8 md:mb-10">
					{title && (
						<h2 className="text-xl md:text-2xl font-bold text-white leading-snug">
							{title}
						</h2>
					)}
					{subtitle && (
						<p className="mt-2 text-base md:text-lg font-semibold text-white leading-snug">
							{subtitle}
						</p>
					)}
				</div>

				{data.synopsis && (
					<section className="mb-8 md:mb-10">
						<h3 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">
							Synopsis
						</h3>
						<p className="text-sm md:text-base text-white/70 leading-relaxed">
							{renderSynopsisWithLink(data.synopsis)}
						</p>
					</section>
				)}

				{outcomes.length > 0 && (
					<section className="mb-8 md:mb-10">
						<h3 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">
							Key Learning Outcomes
						</h3>
						<ul className="space-y-2.5 md:space-y-3">
							{outcomes.map((point, index) => (
								<li
									key={`outcome_${index}`}
									className="text-sm md:text-base text-white/70 leading-relaxed flex gap-x-3"
								>
									<span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/80 shrink-0" />
									<span>{point}</span>
								</li>
							))}
						</ul>
					</section>
				)}

				{idealFor.length > 0 && (
					<section>
						<h3 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">
							Ideal For
						</h3>
						<ul className="space-y-2.5 md:space-y-3">
							{idealFor.map((item, index) => (
								<li
									key={`ideal_${index}`}
									className="text-sm md:text-base text-white/70 leading-relaxed flex gap-x-3"
								>
									<span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/80 shrink-0" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</section>
				)}
			</div>
		</PopupOverlay>
	);
}
