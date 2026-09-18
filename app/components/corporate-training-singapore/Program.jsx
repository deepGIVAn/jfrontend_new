import { Link } from "@remix-run/react";
import SectionTitle from "../SectionTitle";
import { Routespath } from "../../lib/routes";

const formats = [
	{
		format: "Keynote",
		duration: "Typically 45–90 minutes",
		suited:
			"Introduce ideas and set direction at a conference or leadership meeting",
	},
	{
		format: "Masterclass or workshop",
		duration: "Half day, one day or two days",
		suited:
			"Build skills through exercises, discussion and practice",
	},
	{
		format: "Coaching and advisory",
		duration: "Agreed sessions over time",
		suited:
			"Support leaders or a core team as they apply the learning",
	},
	{
		format: "Certification and licensing",
		duration: "Scope agreed with GBA",
		suited:
			"Develop internal delivery capability for selected programmes",
	},
];

function HeaderDecoration() {
	return (
		<svg
			aria-hidden="true"
			className="pointer-events-none absolute right-0 top-0 h-full w-[55%] opacity-40"
			viewBox="0 0 160 80"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			preserveAspectRatio="xMaxYMid slice"
		>
			<path d="M60 0L100 40L60 80H100L140 40L100 0H60Z" fill="rgba(255,255,255,0.08)" />
			<path d="M90 0L130 40L90 80H130L160 52V28L130 0H90Z" fill="rgba(255,255,255,0.12)" />
			<path d="M120 0L160 40V0H120Z" fill="rgba(255,255,255,0.16)" />
		</svg>
	);
}

export default function Program() {
	return (
		<section
			className="w-full bg-dark-100 text-white relative z-[5]"
			id="ways-to-run-programme"
		>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[50px] md:pt-[100px] pb-[60px] md:pb-[110px] px-4 xl:px-0">
				<div className="max-w-4xl m-auto mb-10 md:mb-14">
					<SectionTitle
						text="Ways to Run a Programme"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold"
					/>
				</div>

				{/* Mobile: stacked cards */}
				<div className="md:hidden space-y-5">
					{formats.map((item) => (
						<article
							key={item.format}
							className="rounded-2xl overflow-hidden border border-white/10 bg-[#E6EAF2] shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
						>
							<div className="relative bg-[#0F1729] px-5 py-5 overflow-hidden">
								<HeaderDecoration />
								<h3 className="relative z-[1] text-base font-bold text-white">
									{item.format}
								</h3>
							</div>
							<div className="px-5 py-6 space-y-5">
								<div>
									<div className="text-[11px] uppercase tracking-wider text-dark-100/45 font-semibold mb-1.5">
										Available duration
									</div>
									<p className="text-sm text-dark-100/90 leading-relaxed">
										{item.duration}
									</p>
								</div>
								<div className="border-l-2 border-[#71A3EE] pl-3.5">
									<div className="text-[11px] uppercase tracking-wider text-dark-100/45 font-semibold mb-1.5">
										Best suited to
									</div>
									<p className="text-sm text-dark-100/75 leading-relaxed">
										{item.suited}
									</p>
								</div>
							</div>
						</article>
					))}
				</div>

				{/* Desktop / tablet: comparison-style table */}
				<div className="hidden md:block rounded-2xl md:rounded-[1.75rem] overflow-hidden border border-white/10 bg-[#E6EAF2] shadow-[0_20px_60px_rgba(0,0,0,0.32)]">
					<div className="overflow-x-auto">
						<table className="w-full min-w-[640px] border-collapse text-left">
							<thead>
								<tr>
									{[
										"Format",
										"Available duration",
										"Best suited to",
									].map((label) => (
										<th
											key={label}
											scope="col"
											className="relative overflow-hidden bg-[#0F1729] px-6 lg:px-8 py-6 lg:py-7 text-sm lg:text-base font-bold text-white border-r border-white/10 last:border-r-0"
										>
											<HeaderDecoration />
											<span className="relative z-[1]">{label}</span>
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{formats.map((item, index) => (
									<tr
										key={item.format}
										className={`border-t border-[#CBD2DF]/70 transition-colors duration-200 hover:bg-[#DCE2EC] ${
											index % 2 === 0 ? "bg-[#E6EAF2]" : "bg-[#DDE3ED]"
										}`}
									>
										<th
											scope="row"
											className="align-top px-6 lg:px-8 py-6 lg:py-8 text-sm lg:text-base font-semibold text-dark-100 border-r border-[#CBD2DF]/70 w-[28%]"
										>
											{item.format}
										</th>
										<td className="align-top px-6 lg:px-8 py-6 lg:py-8 text-sm lg:text-[15px] text-dark-100/80 border-r border-[#CBD2DF]/70 w-[28%] leading-relaxed">
											{item.duration}
										</td>
										<td className="align-top px-6 lg:px-8 py-6 lg:py-8 text-sm lg:text-[15px] text-dark-100/75 leading-relaxed">
											<span className="block border-l-2 border-[#71A3EE] pl-3.5">
												{item.suited}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				<p className="mt-10 md:mt-12 text-sm md:text-base text-white/60 text-center max-w-3xl mx-auto leading-relaxed">
					Programmes can be delivered in person or online. Formats can be
					combined, such as a leadership keynote followed by a workshop for
					managers.{" "}
					<Link
						to={Routespath.keynotes}
						prefetch="intent"
						className="text-[#8DC8FF] hover:underline underline-offset-2 font-semibold"
					>
						Explore keynote topics
					</Link>
				</p>
			</div>
		</section>
	);
}
