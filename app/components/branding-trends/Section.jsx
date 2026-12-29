import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import { IMAGE_DIR } from "./trendsData";

/* The same type scale and container as the other landing pages. */
export const CONTAINER = "max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 xl:px-0 relative z-10";
export const TITLE = "uppercase text-white sf-inter-heading text-2xl md:text-[32px] lg:text-4xl font-bold text-balance";
export const SECTION_TITLE = "uppercase text-white sf-inter-heading text-2xl md:text-[32px] lg:text-4xl !leading-[1.15] font-bold";
export const HIGHLIGHT = "text-white font-semibold";
export const ROW_TITLE = "uppercase text-white sf-inter-heading text-xl md:text-3xl font-bold text-balance";
export const INTRO = "text-sm md:text-lg text-white/60 font-medium text-pretty";
export const ROW_TEXT = "text-[15px] md:text-[19px] leading-6 md:leading-7 font-medium text-white/60 text-pretty";
export const INLINE_LINK =
	"text-white font-semibold underline underline-offset-[3px] decoration-white/70 hover:decoration-white";

/** Second heading line under a section title, as on the Why Choose and About sections. */
export function SubTitle({ children }) {
	return (
		<p
			className="heading-class uppercase sf-inter-heading text-center text-base md:text-2xl font-bold leading-tight"
			style={{ textShadow: "0px -5px 33px rgba(255, 255, 255, 0.4)" }}
		>
			{children}
		</p>
	);
}

/** Light beams used behind sections across the site. */
export function Beam({ name, className }) {
	return (
		<img
			src={name.startsWith("/") ? name : `${IMAGE_DIR}/decor/${name}.avif`}
			alt=""
			loading="lazy"
			decoding="async"
			className={clsx("absolute pointer-events-none select-none", className)}
		/>
	);
}

/** The site's light rays on one side with stars on both, used behind sections. */
export function Rays({ side }) {
	const isLeft = side === "left";
	return (
		<div
			aria-hidden="true"
			className="absolute inset-0 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_78%,transparent_100%)]"
		>
			<Beam
				name={isLeft ? "beam-keynotes-left" : "beam-brands"}
				className={clsx("top-0 max-w-[60%] md:max-w-none", isLeft ? "left-0" : "right-0")}
			/>
			<Beam name="/images/star_2.png" className={clsx("top-[8%] max-w-[70%] md:max-w-none", isLeft ? "right-0" : "left-0")} />
			<Beam name="/images/star_1.png" className={clsx("bottom-[6%] max-w-[60%] md:max-w-none", isLeft ? "left-0" : "right-0")} />
		</div>
	);
}

export function SectionHeading({ title, subtitle, intro }) {
	return (
		<div className="max-w-5xl 2xl:max-w-6xl mx-auto text-center mb-8 md:mb-12">
			<SectionTitle text={title} className={clsx(SECTION_TITLE, "text-center text-balance", subtitle ? "pb-2" : "mb-4")} />
			{subtitle && <SubTitle>{subtitle}</SubTitle>}
			{intro && <div className={clsx(INTRO, subtitle && "mt-4")}>{intro}</div>}
		</div>
	);
}

/** `rays` adds the background light on that side. `after` is full-width content below the container. */
export default function Section({ id, title, subtitle, intro, rays, decor, after, className, children }) {
	return (
		<section
			id={id}
			className={clsx("w-full bg-dark-100 text-white relative overflow-x-clip scroll-mt-20 py-10 md:py-[60px]", className)}
		>
			{rays && <Rays side={rays} />}
			{decor}
			<div className={CONTAINER}>
				{title && <SectionHeading title={title} subtitle={subtitle} intro={intro} />}
				{children}
			</div>
			{after}
		</section>
	);
}
