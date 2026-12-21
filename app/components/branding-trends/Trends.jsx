import { useState } from "react";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import PopupOverlay from "../common/PopupOverlay";
import Button from "../Button";
import SectionTitle from "../SectionTitle";
import Highlight, { HIGHLIGHT } from "./Highlight";
import Photo from "./Photo";
import { Rays } from "./Section";
import { FORM_ID, IMAGE_DIR, TRENDS, TRENDS_ID } from "./trendsData";
import { useScrollTo } from "./useScrollTo";

/** The bottom of a photo fading into the dark box below it. */
function PhotoFade() {
	return <div className="absolute inset-x-0 top-1/2 -bottom-px bg-gradient-to-b from-transparent to-dark-100" />;
}

/** One trend as a card, like the template's keynote cards: photo, title, subtitle and a button that opens the popup. */
function TrendCard({ trend, onOpen }) {
	return (
		<div id={trend.id} className="group scroll-mt-28 w-full md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
			<AnimatedBorderWrapper rayColor={HIGHLIGHT} fillHeight>
				<div className="flex h-full flex-col overflow-hidden rounded-2xl bg-dark-100">
					<div className="relative aspect-[16/10] overflow-hidden">
						<Photo
							{...trend.photo}
							sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
							className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
						/>
						<PhotoFade />
					</div>
					<div className="flex flex-1 flex-col p-6 md:p-7">
						<div className="text-sm md:text-base font-bold uppercase mb-4">
							<Highlight>Trend {trend.number}</Highlight>
						</div>
						<h3 className="text-lg xl:text-xl font-bold mb-3 text-white leading-tight">{trend.title}</h3>
						<p className="text-sm xl:text-base text-white/75 font-normal leading-relaxed mb-7">{trend.subtitle}</p>
						<div className="mt-auto">
							<Button size="small" onClick={() => onOpen(trend)}>
								Know More<span className="sr-only"> about {trend.title}</span>
							</Button>
						</div>
						{/* The popup only exists once opened, so search engines read the full text here */}
						<div className="sr-only">
							<TrendText trend={trend} />
						</div>
					</div>
				</div>
			</AnimatedBorderWrapper>
		</div>
	);
}

/** The full text of a trend: its paragraphs, the opportunity and the big question. */
function TrendText({ trend }) {
	return (
		<>
			<div className="text-sm xl:text-base text-white/70 mb-5 xl:mb-6 leading-relaxed space-y-3">
				{trend.body.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>
			<div className="grid md:grid-cols-2 gap-4">
				<div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
					<div className="text-base xl:text-lg font-semibold mb-2 text-white">The opportunity</div>
					<p className="text-sm xl:text-base text-white/75 leading-relaxed">{trend.opportunity}</p>
				</div>
				<div className="rounded-2xl border border-[#6A7BFF]/40 bg-[#6A7BFF]/10 p-5">
					<div className="text-base xl:text-lg font-semibold mb-2 text-white">The big question</div>
					<p className="text-sm xl:text-base text-white/85 leading-relaxed">{trend.question}</p>
				</div>
			</div>
		</>
	);
}

/** The full text of one trend, with its photo across the top. */
function TrendPopup({ trend, onClose }) {
	return (
		<PopupOverlay
			isOpen={Boolean(trend)}
			onClose={onClose}
			contentClassName="relative w-full max-w-[960px] my-16 overflow-hidden rounded-2xl md:rounded-3xl border border-white/15 bg-dark-100"
		>
			{trend && (
				<div role="dialog" aria-modal="true" aria-label={trend.title}>
					<div className="relative h-[200px] md:h-[340px] overflow-hidden">
						<Photo
							{...trend.photo}
							sizes="(min-width: 960px) 960px, 100vw"
							className="w-full h-full object-cover object-[50%_6%]"
						/>
						<PhotoFade />
					</div>
					<div className="p-5 md:p-10 md:pt-4">
						<div className="text-sm md:text-base font-bold uppercase mb-4">
							<Highlight>Trend {trend.number}</Highlight>
						</div>
						<div className="text-xl md:text-3xl font-bold mb-2 text-white leading-tight">{trend.title}</div>
						<div className="text-base md:text-lg font-normal mb-5 text-white/80">{trend.subtitle}</div>
						<TrendText trend={trend} />
					</div>
				</div>
			)}
		</PopupOverlay>
	);
}

/** The five trends as cards, three in the first row and two in the second. Each opens its full text in a popup. */
export default function Trends() {
	const scrollTo = useScrollTo();
	const [openTrend, setOpenTrend] = useState(null);

	return (
		<div id={TRENDS_ID} className="w-full bg-dark-100 text-white relative overflow-x-clip scroll-mt-20">
			<Rays side="left" />
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[80px] md:pt-[130px] pb-[60px] md:pb-[90px] relative z-[18]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
					<SectionTitle
						text="The Five Branding Trends You Cannot Afford to Ignore"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-[32px] lg:text-4xl font-bold text-balance mb-4"
					/>
				</div>

				<div className="pt-10 md:pt-16 px-4 xl:px-0 flex flex-wrap justify-center gap-5 md:gap-y-8">
					{TRENDS.map((trend) => (
						<TrendCard key={trend.id} trend={trend} onOpen={setOpenTrend} />
					))}
				</div>

				<div className="flex flex-col items-center pt-10 md:pt-16 px-4 xl:px-0">
					<Button text="Get Your Free 5 Branding Trends Report" size="large" onClick={() => scrollTo(FORM_ID)} />
				</div>
			</div>
			<img loading="lazy" decoding="async" src={`${IMAGE_DIR}/decor/ellipse-trends.avif`} alt="" className="absolute right-0 top-[-10rem] z-[15] pointer-events-none" />
			<TrendPopup trend={openTrend} onClose={() => setOpenTrend(null)} />
		</div>
	);
}
