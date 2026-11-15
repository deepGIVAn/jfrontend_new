import { Link } from "@remix-run/react";
import SectionTitle from "../SectionTitle";

const linkClass =
	"text-white font-semibold underline underline-offset-[3px] decoration-white/70 hover:decoration-white";

const TalkThemes = () => {
	const title = "Why Dubai Events Need a Keynote That Drives Action";
	const paragraphs = [
		"Dubai has set a bold goal. Its Economic Agenda, D33, aims to double the city's economy within a decade.",
	];

	return (
		<div className="w-full bg-dark-100 relative md:min-h-[44rem] md:h-auto overflow-hidden">
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_left_top.svg"
				alt=""
				className="absolute left-0 w-[80%] h-auto top-0 translate-y-[-49%]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_left_bottom.svg"
				alt=""
				className="absolute left-0 w-[80%] h-auto bottom-0 translate-y-[45%]"
			/>
			<img loading="lazy" decoding="async"
				src="/images/ai-training/ai_right.svg"
				alt=""
				className="absolute xl:right-[2%] w-[80%] h-auto top-0 translate-y-[-20%] block md:hidden"
			/>
			{/* Desktop photo — soft edge fades only, no solid black fill */}
			<div className="absolute inset-y-0 left-0 z-[15] hidden md:block w-[48%] pointer-events-none">
				<img loading="lazy" decoding="async"
					src="/images/ai-training/aboutjerome_ktckyv.avif"
					alt="Dr. Jerome Joseph, keynote speaker Dubai, on why Dubai events need action-driven talks"
					title="Dr. Jerome Joseph, keynote speaker Dubai, on why Dubai events need action-driven talks"
					className="absolute inset-0 w-full h-full object-cover object-top"
				/>
				{/* Right edge → text: long soft dissolve */}
				<div
					aria-hidden="true"
					className="absolute inset-y-0 right-0 w-[42%] bg-[linear-gradient(270deg,#0A0B11_0%,rgba(10,11,17,0.72)_18%,rgba(10,11,17,0.28)_48%,rgba(10,11,17,0.08)_72%,transparent_100%)]"
				/>
				{/* Top / bottom: light vignette so edges meet the section */}
				<div
					aria-hidden="true"
					className="absolute inset-x-0 top-0 h-[18%] bg-[linear-gradient(180deg,#0A0B11_0%,rgba(10,11,17,0.35)_40%,transparent_100%)]"
				/>
				<div
					aria-hidden="true"
					className="absolute inset-x-0 bottom-0 h-[18%] bg-[linear-gradient(0deg,#0A0B11_0%,rgba(10,11,17,0.35)_40%,transparent_100%)]"
				/>
			</div>

			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-[20] flex justify-between flex-col md:flex-row text-white">
				<div>
					<div className="relative block md:hidden">
						<img loading="lazy" decoding="async"
							src="/images/ai-training/aboutjerome_ktckyv.avif"
							alt="Dr. Jerome Joseph, keynote speaker Dubai, on why Dubai events need action-driven talks"
							title="Dr. Jerome Joseph, keynote speaker Dubai, on why Dubai events need action-driven talks"
							className="w-full object-cover object-top max-h-[28rem]"
						/>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-dark-100 to-transparent"
						/>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-dark-100 to-transparent"
						/>
					</div>
				</div>
				<div className="w-[100%] !text-justify md:w-[50%] mt-10 mb-10 md:mb-16 md:mt-28 xl:mt-36 px-4 xl:px-0 flex flex-col gap-5 md:gap-6">
					<SectionTitle
						text={title}
						className="uppercase text-white sf-inter-heading text-start text-2xl md:text-4xl font-bold !text-left leading-tight"
					/>
					{paragraphs.map((text) => (
						<p
							key={text.slice(0, 40)}
							className="text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60"
						>
							{text}
						</p>
					))}
					<p className="text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60">
						Plans like that depend on how well organisations sell, lead and serve
						their customers. A keynote speaker Dubai businesses hire can give
						leadership teams a clear view of what to do next. Dr. Jerome speaks on
						brand, sales and leadership, and on how AI is changing all three, a
						focus of his{" "}
						<Link
							to="/ai-keynote-speaker-dubai"
							prefetch="intent"
							className={linkClass}
						>
							AI keynotes for Dubai events
						</Link>
						.
					</p>
				</div>
			</div>
		</div>
	);
};

export default TalkThemes;
