import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, animate, AnimatePresence } from "framer-motion";
import SectionTitle from "../SectionTitle";
import { useLenis } from "../LenisProvider";
import { COMPANY_DATA } from "./companyData";

const INDUSTRIES = [
	"All Sectors",
	"Financial Services",
	"Technology",
	"Healthcare",
	"Government",
	"Energy",
	"Real Estate",
	"Hospitality",
];

const tabActiveStyle =
	"z-10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] text-white border-[3px] scale-110";
const tabInactiveStyle =
	"bg-white/[0.03] border border-white/[0.1] hover:bg-white/[0.08] hover:border-white/[0.2] hover:scale-[1.05]";
const tabBase =
	"relative flex flex-col justify-center items-center gap-3 w-[140px] h-[120px] p-4 shrink-0 rounded-[18px] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]";

export default function CaseStudies() {
	const [activeIndustry, setActiveIndustry] = useState("All Sectors");
	const [activeIndex, setActiveIndex] = useState(0);
	const [cardWidth, setCardWidth] = useState(0);
	const cardRef = useRef(null);
	const trackRef = useRef(null);
	const tabsRef = useRef(null);
	const isDraggingTabs = useRef(false);
	const tabsStartX = useRef(0);
	const tabsScrollLeft = useRef(0);
	const dragState = useRef({
		active: false,
		dragging: false,
		startX: 0,
		startY: 0,
		originX: 0,
		pointerId: null,
	});
	const animRef = useRef(null);
	const gap = 24;
	const x = useMotionValue(0);
	const lenis = useLenis();

	const filteredCompanies =
		activeIndustry === "All Sectors"
			? COMPANY_DATA
			: COMPANY_DATA.filter((c) => c.industry === activeIndustry);

	useEffect(() => {
		setActiveIndex(0);
		x.set(0);
	}, [activeIndustry, x]);

	useEffect(() => {
		const updateWidth = () => {
			if (cardRef.current) {
				setCardWidth(cardRef.current.offsetWidth);
			}
		};
		updateWidth();
		const t = window.setTimeout(updateWidth, 100);
		window.addEventListener("resize", updateWidth);
		return () => {
			window.clearTimeout(t);
			window.removeEventListener("resize", updateWidth);
			lenis?.current?.start?.();
		};
	}, [lenis, filteredCompanies]);

	const step = Math.max(cardWidth + gap, 1);

	useEffect(() => {
		if (!cardWidth || dragState.current.dragging) return;
		animRef.current?.stop();
		animRef.current = animate(x, -activeIndex * step, {
			duration: 0.55,
			ease: [0.32, 0.72, 0, 1],
		});
		return () => animRef.current?.stop();
	}, [activeIndex, step, cardWidth, x]);

	useEffect(() => {
		if (!tabsRef.current || isDraggingTabs.current) return;
		const row = tabsRef.current.querySelector("[data-tabs-row]");
		if (!row) return;
		const activeTab = row.children[activeIndex];
		if (!activeTab) return;
		const container = tabsRef.current;
		const scrollLeft =
			activeTab.offsetLeft +
			row.offsetLeft -
			container.offsetWidth / 2 +
			activeTab.offsetWidth / 2;
		container.scrollTo({ left: scrollLeft, behavior: "smooth" });
	}, [activeIndex, activeIndustry]);

	const goToIndex = (next) => {
		setActiveIndex(
			Math.max(0, Math.min(filteredCompanies.length - 1, next)),
		);
	};

	const resumeLenis = () => {
		lenis?.current?.start?.();
	};

	const onPointerDown = (e) => {
		if (e.pointerType === "mouse" && e.button !== 0) return;
		dragState.current = {
			active: true,
			dragging: false,
			startX: e.clientX,
			startY: e.clientY,
			originX: x.get(),
			pointerId: e.pointerId,
		};
	};

	const onPointerMove = (e) => {
		const state = dragState.current;
		if (!state.active) return;

		const dx = e.clientX - state.startX;
		const dy = e.clientY - state.startY;

		if (!state.dragging) {
			if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
				state.active = false;
				return;
			}
			if (Math.abs(dx) < 10) return;

			state.dragging = true;
			animRef.current?.stop();
			lenis?.current?.stop?.();
			try {
				e.currentTarget.setPointerCapture(e.pointerId);
			} catch {
				/* ignore */
			}
		}

		e.preventDefault();
		const next = state.originX + dx;
		const minX = -((filteredCompanies.length - 1) * step);
		x.set(Math.min(40, Math.max(minX - 40, next)));
	};

	const finishDrag = (e) => {
		const state = dragState.current;
		if (!state.active && !state.dragging) return;

		const dx = e.clientX - state.startX;
		const wasDragging = state.dragging;
		state.active = false;
		state.dragging = false;
		resumeLenis();

		try {
			if (state.pointerId != null) {
				e.currentTarget.releasePointerCapture?.(state.pointerId);
			}
		} catch {
			/* ignore */
		}

		if (!wasDragging) return;

		const threshold = Math.max(60, step * 0.12);
		if (dx < -threshold) {
			goToIndex(activeIndex + 1);
		} else if (dx > threshold) {
			goToIndex(activeIndex - 1);
		} else {
			goToIndex(activeIndex);
		}
	};

	const handleTabsMouseDown = (e) => {
		if (!tabsRef.current) return;
		isDraggingTabs.current = true;
		tabsStartX.current = e.pageX - tabsRef.current.offsetLeft;
		tabsScrollLeft.current = tabsRef.current.scrollLeft;
	};

	const handleTabsMouseMove = (e) => {
		if (!isDraggingTabs.current || !tabsRef.current) return;
		e.preventDefault();
		const xPos = e.pageX - tabsRef.current.offsetLeft;
		tabsRef.current.scrollLeft =
			tabsScrollLeft.current - (xPos - tabsStartX.current) * 2;
	};

	const stopTabsDrag = () => {
		isDraggingTabs.current = false;
	};

	const scrollTabs = (direction) => {
		tabsRef.current?.scrollBy({
			left: direction === "left" ? -300 : 300,
			behavior: "smooth",
		});
	};

	return (
		<section
			className="bg-dark-100 py-16 md:py-20 lg:py-28 overflow-hidden text-white relative z-[5]"
			id="case-studies"
		>
			<div className="w-full max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 xl:px-0">
				<div className="text-center mb-10 md:mb-14 max-w-4xl mx-auto">
					<SectionTitle
						text="Client Case Studies Across Industries"
						className="uppercase text-white sf-inter-heading text-2xl md:text-4xl font-bold mb-4"
					/>
					<p className="text-sm md:text-lg text-white/60 font-medium leading-relaxed">
						Explore how Dr. Jerome Joseph has worked with organisations across
						AI, branding, sales, marketing and leadership. Each case study
						highlights the organisation’s challenge, the programme delivered and
						the reported outcomes.
					</p>
				</div>

				{/* Industry filters */}
				<div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 lg:gap-x-10 gap-y-3 mb-10 md:mb-12">
					{INDUSTRIES.map((industry) => {
						const isActive = activeIndustry === industry;
						return (
							<button
								key={industry}
								type="button"
								onClick={() => setActiveIndustry(industry)}
								className={`relative py-2 transition-colors duration-300 whitespace-nowrap text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] ${
									isActive
										? "text-white"
										: "text-white/40 hover:text-white/70"
								}`}
							>
								{isActive && (
									<span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#8DC8FF]" />
								)}
								{industry}
							</button>
						);
					})}
				</div>

				{/* Company logo tabs */}
				<div className="relative flex items-center group">
					<button
						type="button"
						aria-label="Scroll tabs left"
						onClick={() => scrollTabs("left")}
						className="absolute left-0 z-20 w-9 h-9 bg-white hover:scale-105 rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl -ml-2 hidden md:flex"
					>
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
							<path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</button>

					<div
						ref={tabsRef}
						onMouseDown={handleTabsMouseDown}
						onMouseLeave={stopTabsDrag}
						onMouseUp={stopTabsDrag}
						onMouseMove={handleTabsMouseMove}
						className="flex overflow-x-auto gap-6 pt-5 pb-5 no-scrollbar scroll-smooth px-1 cursor-grab select-none w-full"
					>
						<AnimatePresence mode="wait">
							<motion.div
								key={activeIndustry}
								data-tabs-row
								initial={{ opacity: 0, x: 16 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -16 }}
								transition={{ duration: 0.25 }}
								className="flex gap-6 w-max"
							>
								{filteredCompanies.map((company, idx) => {
									const isTabActive = activeIndex === idx;
									const tabStyle = isTabActive
										? tabActiveStyle
										: tabInactiveStyle;
									const logoSrc = isTabActive
										? company.logoActive
										: company.logoInactive;

									return (
										<button
											key={company.name}
											type="button"
											onClick={() => setActiveIndex(idx)}
											className={`${tabBase} ${tabStyle}`}
											style={
												isTabActive
													? {
															backgroundColor: company.theme.tabBg,
															color: company.theme.tabText,
															borderColor:
																company.theme.tabActiveBorder,
														}
													: undefined
											}
										>
											<div className="relative z-10 h-10 flex items-center justify-center transition-all duration-500">
												<img loading="lazy" decoding="async"
													src={logoSrc}
													alt={company.name}
													className="object-contain"
													draggable={false}
													style={{
														width: company.tabLogoWidth || "auto",
														height: company.tabLogoHeight || "28px",
													}}
												/>
											</div>
											<div className="relative z-10 text-center">
												<p className="text-[10px] font-bold leading-tight tracking-tight">
													{company.name}
												</p>
												<p className="text-[8px] uppercase tracking-[0.1em] mt-0.5 opacity-60">
													{company.industry}
												</p>
											</div>
										</button>
									);
								})}
							</motion.div>
						</AnimatePresence>
					</div>

					<button
						type="button"
						aria-label="Scroll tabs right"
						onClick={() => scrollTabs("right")}
						className="absolute right-0 z-20 w-9 h-9 bg-white hover:scale-105 rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl -mr-2 hidden md:flex"
					>
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
							<path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</button>
				</div>
			</div>

			{/* Case study card slider */}
			<div className="w-full overflow-hidden mt-10 lg:mt-6 pl-4 md:pl-[clamp(40px,8vw,140px)]">
				<motion.div
					ref={trackRef}
					className="flex gap-6 items-stretch cursor-grab active:cursor-grabbing select-none"
					style={{ x, width: "fit-content", touchAction: "pan-y" }}
					onPointerDown={onPointerDown}
					onPointerMove={onPointerMove}
					onPointerUp={finishDrag}
					onPointerCancel={finishDrag}
				>
					{filteredCompanies.map((company, index) => {
						const isActive = activeIndex === index;

						return (
							<div
								key={company.name}
								ref={index === 0 ? cardRef : null}
								className="shrink-0 transition-opacity duration-700 h-full flex flex-col w-[92vw] max-w-[92vw] md:w-[85vw] md:max-w-[85vw]"
							>
								<div
									className={`relative flex-1 rounded-[24px] border-[4px] border-[#505050] overflow-hidden text-black shadow-2xl flex flex-col min-h-[650px] transition-all duration-700 select-none ${
										!isActive ? "opacity-[0.85]" : "opacity-100"
									}`}
									style={{ backgroundColor: company.theme.contentBg }}
								>
									<div
										className="absolute inset-0 pointer-events-none transition-all duration-700 opacity-30"
										style={{
											background: `radial-gradient(circle at 10% 10%, ${company.theme.gradientColor} 0%, transparent 50%)`,
										}}
									/>

									<div
										className="absolute top-0 right-0 h-full bg-cover transition-all duration-700 z-0 pointer-events-none"
										style={{
											backgroundImage: `url("${company.image}")`,
											backgroundPosition:
												company.imagePosition || "center right",
											backgroundSize: "cover",
											width: company.imageWidth || "60%",
										}}
									/>

									<div
										className="absolute inset-0 pointer-events-none z-[1]"
										style={{
											background: company.theme.cardOverlayGradient,
										}}
									/>

									{!isActive && (
										<div
											className="absolute inset-0 z-[20] pointer-events-none"
											style={{
												background:
													"linear-gradient(to right, rgba(0,0,0,0.6), transparent)",
											}}
										/>
									)}

									<div className="relative z-[10] flex flex-col h-full pointer-events-none">
										<div
											className="w-full p-6 md:p-8 lg:p-16 flex flex-col transition-colors duration-500 h-full"
											style={{ color: company.theme.contentTextColor }}
										>
											<div className="flex items-center gap-4 mb-6 lg:mb-8">
												<img loading="lazy" decoding="async"
													src={company.cardLogo}
													alt={company.name}
													className="object-contain h-auto"
													draggable={false}
													style={{
														width: company.cardLogoWidth || "56px",
													}}
												/>
											</div>

											<h2 className="text-[20px] lg:text-[26px] leading-tight font-bold mb-8 lg:mb-12 tracking-tight max-w-4xl">
												{company.title}
											</h2>

											<div className="flex flex-col lg:flex-row gap-8 lg:gap-24 mb-8 lg:mb-12">
												<div className="flex-1">
													<h4 className="flex items-center gap-3 text-[12px] lg:text-[14px] font-bold uppercase tracking-[0.15em] lg:tracking-[0.2em] mb-3 lg:mb-4">
														<span
															className="w-1.5 h-6 rounded-full transition-colors duration-500"
															style={{
																backgroundColor: company.accentColor,
															}}
														/>
														Challenge
													</h4>
													<p className="text-[14px] leading-relaxed font-normal max-w-2xl">
														{company.challenge}
													</p>
												</div>

												<div className="flex-1">
													<h4 className="flex items-center gap-3 text-[12px] lg:text-[14px] font-bold uppercase tracking-[0.15em] lg:tracking-[0.2em] mb-3 lg:mb-4">
														<span
															className="w-1.5 h-6 rounded-full transition-colors duration-500"
															style={{
																backgroundColor: company.accentColor,
															}}
														/>
														Engagement
													</h4>
													{company.engagementIntro && (
														<p
															className="max-w-[580px] text-[14px] lg:text-[16px] leading-relaxed font-normal mb-4"
															dangerouslySetInnerHTML={{
																__html: company.engagementIntro,
															}}
														/>
													)}
													{(company.engagement || []).length > 0 && (
														<ul className="space-y-2 max-w-xl pl-2">
															{company.engagement.map((item, i) => (
																<li
																	key={`${company.name}_eng_${i}`}
																	className="flex items-start gap-3"
																>
																	<span
																		className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
																		style={{
																			backgroundColor:
																				company.theme.bulletColor,
																		}}
																	/>
																	<div
																		className="text-[14px] leading-relaxed font-normal"
																		dangerouslySetInnerHTML={{
																			__html: item,
																		}}
																	/>
																</li>
															))}
														</ul>
													)}
												</div>
											</div>

											<div
												className="flex flex-col gap-6 lg:gap-8"
												style={{
													marginTop: company.impactMarginTop || "auto",
												}}
											>
												<h5 className="text-[12px] lg:text-[16px] font-extrabold uppercase tracking-[0.2em]">
													Impact & Outcomes
												</h5>
												<div
													className={`grid grid-cols-1 md:grid-cols-2 ${
														company.outcomes.length === 3
															? "lg:grid-cols-3"
															: "lg:grid-cols-4"
													} gap-4`}
												>
													{company.outcomes.map((outcome, i) => (
														<div
															key={`${company.name}_out_${i}`}
															className={`rounded-[18px] p-4 lg:p-6 flex items-center justify-center text-center shadow-lg transition-all duration-500 min-h-[80px] lg:min-h-[100px] ${
																!company.theme.impactCardBorder
																	? "border-2 border-[#E3E3E3]/10"
																	: ""
															}`}
															style={{
																backgroundColor:
																	company.theme.impactCardBg,
																color: company.theme.impactCardText,
																border: company.theme.impactCardBorder,
															}}
														>
															<p className="text-[13px] lg:text-[15px] font-semibold leading-snug">
																{outcome}
															</p>
														</div>
													))}
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</motion.div>
			</div>
		</section>
	);
}
