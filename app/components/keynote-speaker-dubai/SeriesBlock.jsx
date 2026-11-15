import { useState } from "react";
import SectionTitleH3 from "../SectionTitleH3";
import ProgrammeCard from "../corporate-training-singapore/ProgrammeCard";
import ProgrammeDetailPopup from "../corporate-training-singapore/ProgrammeDetailPopup";

/**
 * Same Know More copy as the popup, always in the SSR HTML so Google can index it.
 * Visually off-screen only — no collapse UI, cards + popup stay as designed.
 */
function CrawlableProgrammeDetails({ seriesId, seriesTitle, programs }) {
	return (
		<section
			aria-label={`${seriesTitle} programme details`}
			data-seo-programmes={seriesId}
			style={{
				position: "absolute",
				width: 1,
				height: 1,
				padding: 0,
				margin: -1,
				overflow: "hidden",
				clip: "rect(0, 0, 0, 0)",
				whiteSpace: "nowrap",
				borderWidth: 0,
			}}
		>
			{programs.map((item, index) => {
				const outcomes = item.outcomes || [];
				const idealFor = item.idealFor || [];
				return (
					<article key={`${seriesId}_crawl_${index}`}>
						<h3>{item.title}</h3>
						{item.subtitle ? <p>{item.subtitle}</p> : null}
						{item.synopsis ? (
							<>
								<h4>Synopsis</h4>
								<p>{item.synopsis}</p>
							</>
						) : null}
						{outcomes.length > 0 ? (
							<>
								<h4>Key Learning Outcomes</h4>
								<ul>
									{outcomes.map((point, i) => (
										<li key={`${seriesId}_out_${index}_${i}`}>{point}</li>
									))}
								</ul>
							</>
						) : null}
						{idealFor.length > 0 ? (
							<>
								<h4>Ideal For</h4>
								<ul>
									{idealFor.map((entry, i) => (
										<li key={`${seriesId}_ideal_${index}_${i}`}>{entry}</li>
									))}
								</ul>
							</>
						) : null}
					</article>
				);
			})}
		</section>
	);
}

export default function SeriesBlock({
	id,
	title,
	subtitle,
	programs,
	areaNav = null,
	tightTop = false,
}) {
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupData, setPopupData] = useState(null);

	const closePopup = () => {
		setPopupData(null);
		setIsPopupOpen(false);
	};

	const openPopup = (programData) => {
		if (!programData) return;
		setPopupData(programData);
		setIsPopupOpen(true);
	};

	return (
		<>
			<div className="w-full bg-dark-100 text-white relative overflow-x-clip" id={id}>
				<div
					className={`max-w-6xl 2xl:max-w-[1440px] m-auto pb-[20px] md:pb-[20px] px-4 xl:px-0 relative z-[5] ${
						tightTop ? "pt-2 md:pt-3" : "pt-[10px] md:pt-[24px]"
					}`}
				>
					{areaNav}
					<div
						className={`max-w-5xl 2xl:max-w-6xl m-auto ${
							tightTop ? "pt-2 md:pt-3" : "pt-4 md:pt-6"
						}`}
					>
						<SectionTitleH3
							text={title}
							className="uppercase text-white sf-inter-heading text-center text-xl md:text-4xl font-bold mb-3"
						/>
						{subtitle ? (
							<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
								{subtitle}
							</div>
						) : null}
					</div>
				</div>
				<div className="py-0 pb-[40px] md:py-[1rem] md:pb-[50px] relative z-[5]">
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 relative">
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 items-stretch">
							{programs.map((item, index) => (
								<ProgrammeCard
									key={`${id}_card_${index}`}
									item={item}
									onKnowMore={openPopup}
								/>
							))}
						</div>

						{/* Off-screen HTML twin of Know More — Google reads; layout unchanged */}
						<CrawlableProgrammeDetails
							seriesId={id}
							seriesTitle={title}
							programs={programs}
						/>
					</div>
				</div>

				<img loading="lazy" decoding="async"
					src="/images/ai-training/key_ellipse.webp"
					alt=""
					className="absolute right-0 top-[-10rem] z-[1] max-w-[55%] lg:max-w-none pointer-events-none select-none"
				/>
				<img loading="lazy" decoding="async"
					src="/images/ai-training/choose_left.webp"
					alt=""
					className="absolute left-0 top-[-5rem] z-[1] max-w-[55%] lg:max-w-none pointer-events-none select-none"
				/>
			</div>

			<ProgrammeDetailPopup
				isOpen={isPopupOpen}
				onClose={closePopup}
				data={popupData}
			/>
		</>
	);
}
