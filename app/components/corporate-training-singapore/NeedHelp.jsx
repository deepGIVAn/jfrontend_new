import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { useLenis } from "../LenisProvider";

const helpItems = [
	{
		title: "Sales Training",
		description:
			"Sales teams keep getting pushed on price and struggle to show value.",
		href: "#sales-training",
	},
	{
		title: "Leadership Training",
		description:
			"Leaders need their teams aligned, or more credibility with clients and boards.",
		href: "#leadership-training",
	},
	{
		title: "AI Training",
		description:
			"People are unsure how to use AI at work, and leaders are unsure how to guide the change.",
		href: "#ai-training",
	},
	{
		title: "Personal Branding",
		description:
			"Brand values are on the wall but not in daily behaviour, or customers get a different experience depending on who serves them.",
		href: "#brand-training",
	},
];

export default function NeedHelp() {
	const lenis = useLenis();

	const scrollToSection = (href) => {
		const id = href.replace("#", "");
		const element = document.getElementById(id);
		if (!element) return;

		if (lenis?.current) {
			lenis.current.scrollTo(element, { offset: -100, duration: 2.2 });
		} else {
			element.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	return (
		<>
			<section
				className="w-full bg-dark-100 text-white relative z-[5] overflow-hidden"
				id="need-help"
			>
				{/* Soft flare */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -top-32 right-0 w-[55%] h-[60%] bg-[radial-gradient(ellipse_at_top_right,rgba(113,163,238,0.12),transparent_72%)]"
				/>

				{/* Portrait — full opacity, soft right fade so it merges (no hard divider) */}
				<img loading="lazy" decoding="async"
					src="/images/aboutjerome_ktckyv.avif"
					alt=""
					aria-hidden="true"
					className="pointer-events-none absolute left-0 bottom-0 hidden lg:block h-full w-auto max-w-[50%] object-cover object-top brightness-110 select-none"
					style={{
						opacity: 1,
						WebkitMaskImage:
							"linear-gradient(to right, #000 0%, #000 38%, rgba(0,0,0,0.55) 62%, transparent 100%)",
						maskImage:
							"linear-gradient(to right, #000 0%, #000 38%, rgba(0,0,0,0.55) 62%, transparent 100%)",
					}}
				/>
				{/* Extra soft blend into dark — long fade, no hard edge */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block w-[58%] bg-[linear-gradient(90deg,transparent_0%,transparent_35%,rgba(10,11,17,0.35)_58%,rgba(10,11,17,0.85)_78%,#0A0B11_100%)]"
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-dark-100 to-transparent"
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-dark-100 to-transparent"
				/>

				<div className="relative max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-[50px] md:pt-[90px] pb-[40px] md:pb-[50px]">
					<div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10 xl:gap-12">
						{/* Most / Requested / Training — ~40px */}
						<div className="relative z-10 hidden lg:flex flex-col items-center text-center justify-center gap-2 xl:gap-3 shrink-0 pl-20 xl:pl-28 2xl:pl-32">
							<span className="heading-class uppercase sf-inter-heading text-[40px] font-bold leading-none whitespace-nowrap">
								Most
							</span>
							<span className="heading-class uppercase sf-inter-heading text-[40px] font-bold leading-none whitespace-nowrap">
								Requested
							</span>
							<span className="heading-class uppercase sf-inter-heading text-[40px] font-bold leading-none whitespace-nowrap">
								Training
							</span>
						</div>

						{/* Card — wider programme list */}
						<div className="relative z-10 w-full max-w-[880px] xl:max-w-[940px] 2xl:max-w-[1000px] ml-auto">
							<div className="text-center mb-6 md:mb-8 lg:mb-10">
								<SectionTitle
									text="Organisation Needs"
									className="uppercase text-white sf-inter-heading text-2xl md:text-4xl font-bold mb-3 md:mb-4"
								/>
								<p className="text-sm md:text-lg text-white/70 font-medium leading-relaxed">
									A journey from business friction to the right programme.
								</p>
							</div>

							<p className="lg:hidden text-center uppercase sf-inter-heading text-base sm:text-lg font-bold tracking-wide text-white mb-6 md:mb-8">
								Most Requested Training
							</p>

							{/* Original blue-tint container look */}
							<div className="relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] border border-[#71A3EE]/40 bg-gradient-to-b from-[#151925]/95 to-[#0A0B11]/95 shadow-[0_0_48px_rgba(113,163,238,0.14)]">
								<div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(113,163,238,0.12)]" />

								<div className="relative divide-y divide-white/10">
									{helpItems.map((item, index) => (
										<div
											key={item.href}
											className="grid grid-cols-1 sm:grid-cols-[4.75rem_minmax(0,1fr)_auto] gap-4 md:gap-6 items-center px-5 md:px-8 py-6 md:py-8 min-h-[7.5rem] md:min-h-[8.5rem]"
										>
											<span className="heading-class text-4xl md:text-5xl font-bold leading-none tabular-nums whitespace-nowrap">
												{String(index + 1).padStart(2, "0")}
											</span>

											<div className="min-w-0">
												<h3 className="uppercase text-white sf-inter-heading text-lg md:text-xl font-bold tracking-wide mb-1.5">
													{item.title}
												</h3>
												<p className="text-sm md:text-base text-white/75 leading-relaxed">
													{item.description}
												</p>
											</div>

											<div className="justify-self-start sm:justify-self-end shrink-0">
												<Button
													text="View Programme"
													size="small"
													onClick={() => scrollToSection(item.href)}
												/>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
