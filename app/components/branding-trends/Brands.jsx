import LogoMarquee from "../common/LogoMarquee";
import SectionTitle from "../SectionTitle";
import { CLIENT_LOGOS } from "./clientLogos";
import LoadNearby from "./LoadNearby";
import { IMAGE_DIR } from "./trendsData";

const half = Math.ceil(CLIENT_LOGOS.length / 2);
const ROWS = [CLIENT_LOGOS.slice(0, half), CLIENT_LOGOS.slice(half)];

/** This page's copy of the landing template's logos (templateone/Brands): two rows, moving in opposite directions. */
export default function Brands() {
	return (
		<section className="w-full bg-dark-100 text-white relative z-[1] overflow-x-clip">
			<div className="max-w-5xl 2xl:max-w-6xl m-auto pt-[40px] md:pt-[30px] px-4 xl:px-0 relative z-10">
				<SectionTitle
					text="Global Brands and Leaders Learn From Dr. Jerome"
					className="uppercase text-white sf-inter-heading text-center text-2xl md:text-[32px] lg:text-4xl font-bold text-balance mb-4"
				/>
				<p className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-14">
					Companies across many industries have brought him in to speak and to train their leaders and teams.
				</p>
			</div>
			<LoadNearby>
				<div className="relative z-10 pb-[40px] md:pb-[60px] opacity-60 flex flex-col gap-6 md:gap-12">
					{ROWS.map((row, index) => (
						<LogoMarquee
							key={row[0][0]}
							items={row.map(([file]) => `${IMAGE_DIR}/logos/${file}.webp`)}
							getAlt={(i) => row[i][1]}
							reverse={index === 1}
							duration="70s"
						/>
					))}
				</div>
			</LoadNearby>
			<img src="/images/branding-trends/decor/glow-brands.avif" alt="" loading="lazy" decoding="async" className="absolute right-0 -top-52 pointer-events-none" />
		</section>
	);
}
