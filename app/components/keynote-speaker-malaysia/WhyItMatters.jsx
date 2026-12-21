import SectionTitle from "../SectionTitle";
import Cta, { ENQUIRY_ID } from "./Cta";
import Photo from "./Photo";
import Section, { INTRO, TITLE } from "./Section";
import { EVENT_WIDTHS } from "./malaysiaData";

const JOBS = [
	{ icon: "/svg/fluent_people-team-32-filled.svg", alt: "Audience icon", text: "It gives a mixed audience one shared message." },
	{ icon: "/svg/ri_speak-ai-fill.svg", alt: "AI icon", text: "It turns a large subject, such as AI, into a few decisions." },
	{ icon: "/svg/fluent_arrow-growth-20-filled.svg", alt: "Growth icon", text: "It gives managers something to build on the following week." },
];

export default function WhyItMatters() {
	return (
		<Section id="why-it-matters" rays="right">
			<div className="grid lg:grid-cols-2 items-center gap-8 lg:gap-14">
				<div className="group overflow-hidden rounded-2xl">
					<Photo
						name="malaysia-ai-and-jobs-pdx-2026"
						widths={EVENT_WIDTHS}
						alt="Dr. Jerome Joseph talks about AI and jobs during his keynote in Penang, Malaysia"
						sizes="(min-width: 1920px) 690px, (min-width: 1024px) 550px, 100vw"
						className="w-full h-auto aspect-[4/3] object-cover object-[70%_center] transition-transform duration-[900ms] ease-out group-hover:scale-110"
					/>
				</div>
				<div className="flex flex-col items-start">
					<SectionTitle text="Why the Right Keynote Speaker Matters" className={`${TITLE} !leading-tight text-balance`} />
					<p className={`${INTRO} mt-4`}>
						Bringing your people into one room is expensive. A good keynote makes sure they leave with a clear idea.
					</p>
					<ul className="my-6 md:my-8 flex flex-col gap-5">
						{JOBS.map((job) => (
							<li key={job.icon} className="group flex items-center gap-4">
								<img src={job.icon} alt={job.alt} width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 object-contain transition-transform duration-300 group-hover:scale-125" />
								<span className="text-[15px] md:text-lg font-semibold leading-snug text-white">{job.text}</span>
							</li>
						))}
					</ul>
					<Cta to={`#${ENQUIRY_ID}`}>Talk to Us About Your Audience</Cta>
				</div>
			</div>
		</Section>
	);
}
