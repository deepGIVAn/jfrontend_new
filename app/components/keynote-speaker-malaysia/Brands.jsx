import LogoMarquee from "../common/LogoMarquee";
import { Beam, CONTAINER, SectionHeading } from "./Section";
import { CLIENT_LOGOS, IMAGE_DIR } from "./malaysiaData";

const half = Math.ceil(CLIENT_LOGOS.length / 2);
const ROWS = [CLIENT_LOGOS.slice(0, half), CLIENT_LOGOS.slice(half)];

export default function Brands() {
	return (
		<section id="brands" className="w-full bg-dark-100 text-white relative z-[1] overflow-x-clip pt-10 pb-10 md:pb-[80px]">
			<Beam name="beam-brands" className="right-0 -top-52 max-w-[60%] md:max-w-none" />
			<div className={CONTAINER}>
				<SectionHeading
					title="Brands Transformed, Legacies Built"
					intro="Behind every keynote are more than 30 years of work with brands, leaders and sales teams."
				/>
			</div>
			<div className="relative z-10 opacity-60 flex flex-col gap-6 md:gap-12">
				{ROWS.map((row, index) => (
					<LogoMarquee
						key={row[0][0]}
						items={row.map(([file]) => `${IMAGE_DIR}/logos/${file}.webp`)}
						getAlt={(i) => row[i][1]}
						reverse={index === 1}
						imgClassName="h-10 md:h-16 w-auto max-w-[170px] object-contain mx-4 md:mx-16"
					/>
				))}
			</div>
		</section>
	);
}
