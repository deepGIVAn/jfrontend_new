import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import Button from "../Button";
import SectionTitle from "../SectionTitle";
import { useLenis } from "../LenisProvider";

const CASE_STUDIES = [
	{
		name: "AIA Group",
		industry: "Financial Services",
		logoInactive: "/images/real_brands/aia.png",
		logoActive: "/images/aia-red.svg",
		cardLogo: "/images/aia-red.svg",
		image: "/images/tab_1.avif",
		imageWidth: "55%",
		imagePosition: "center right",
		accentColor: "#D31145",
		tabLogoWidth: "180px",
		tabLogoHeight: "40px",
		cardLogoWidth: "250px",
		theme: {
			tabBg: "#ffffff",
			tabText: "#000000",
			contentBg: "#ffffff",
			contentTextColor: "#000000",
			impactCardBg: "#D31145",
			impactCardBorder: "2px solid #E3E3E3",
			impactCardText: "#ffffff",
			gradientColor: "rgba(211, 17, 69, 0.05)",
			tabActiveBorder: "rgba(0,0,0, 0.6)",
			cardOverlayGradient:
				"linear-gradient(to right, white 0%, white 55%, rgba(255,255,255,0.85) 65%, rgba(255,255,255,0.4) 75%, rgba(255,255,255,0) 90%)",
			bulletColor: "#D31145",
		},
		title: "Transforming Agency Performance Through Brand, Sales & AI",
		challenge:
			"AIA Group, one of Asia's largest insurance providers, sought to elevate agency sales performance and build a stronger brand identity across its regional operations.",
		impactMarginTop: "40px",
		engagement: [
			"High-impact keynotes on Personal Branding, Social Selling, and AI",
			"Masterclasses on Personal Branding, Agency Branding, Social Selling, and High-Performance Team & Culture",
			"Leadership programmes focused on agency performance, mindset, and culture",
		],
		outcomes: [
			"Leadership capability strengthened across multiple agency layers",
			"Sales influence and social selling effectiveness elevated at scale",
			"Brand-led mindset embedded across agency teams",
			"Increased readiness for AI-driven selling and marketing",
		],
	},
	{
		name: "OCBC Bank",
		industry: "Financial Services",
		logoInactive: "/images/real_brands/ocbc.png",
		logoActive: "/images/logo_ocbc_red.png",
		cardLogo: "/images/logo_ocbc_red.png",
		image: "/images/ocbc.avif",
		imageWidth: "60%",
		imagePosition: "right center",
		accentColor: "#ED1C24",
		tabLogoWidth: "120px",
		tabLogoHeight: "40px",
		cardLogoWidth: "120px",
		theme: {
			tabBg: "#ffffff",
			tabText: "#000000",
			contentBg: "#ffffff",
			contentTextColor: "#000000",
			impactCardBg: "#E1251B",
			impactCardBorder: "2px solid #E3E3E3",
			impactCardText: "#ffffff",
			gradientColor: "rgba(237, 28, 36, 0.05)",
			tabActiveBorder: "rgba(0,0,0, 0.6)",
			cardOverlayGradient:
				"linear-gradient(to right, white 0%, white 55%, rgba(255,255,255,0.85) 65%, rgba(255,255,255,0.4) 75%, rgba(255,255,255,0) 90%)",
			bulletColor: "#ED1C24",
		},
		title: "Building a Brand Champion Mindset Internally",
		challenge:
			"OCBC sought to translate its values and brand promise into consistent, everyday behaviours across internal stakeholders.",
		impactMarginTop: "0px",
		engagementIntro:
			"Global Brand Academy designed and delivered the <b>Brand Champion Programme</b>, focused on:",
		engagement: [
			"The Brand Champion Mindset",
			"Values-driven behaviour",
			"Internal brand ownership and accountability",
		],
		outcomes: [
			"Strong internal brand alignment",
			"Employees empowered as brand ambassadors",
			"Consistent delivery of OCBC’s values across teams and functions",
		],
	},
	{
		name: "SAP",
		industry: "Technology",
		logoInactive: "/images/real_brands/sap.png",
		logoActive: "/images/sap-logo-blue.svg",
		cardLogo: "/images/sap-logo-blue.svg",
		image: "/images/sap-bg-card.avif",
		imageWidth: "60%",
		imagePosition: "right center",
		accentColor: "#1C64BE",
		tabLogoWidth: "100px",
		tabLogoHeight: "40px",
		cardLogoWidth: "140px",
		theme: {
			tabBg: "#ffffffff",
			tabText: "#000000ff",
			contentBg: "#ffffffff",
			contentTextColor: "#000000ff",
			impactCardBg: "#1C64BE",
			impactCardText: "#ffffffff",
			gradientColor: "rgba(0, 143, 211, 0.05)",
			tabActiveBorder: "rgba(0, 0, 0, 0.6)",
			cardOverlayGradient:
				"linear-gradient(to right, #ffffff 0%, #ffffff 45%, #ffffff 55%, #ffffffbb 65%, rgba(255,255,255,0) 90%)",
			bulletColor: "#1C64BE",
		},
		title: "Accelerating Sales Capability for New Hires",
		challenge:
			"SAP required rapid onboarding and capability uplift for new sales hires.",
		impactMarginTop: "90px",
		engagementIntro:
			"Delivered Sales and Negotiation programmes for <br> new sales professionals",
		engagement: [],
		outcomes: [
			"Faster ramp-up of new hires",
			"Better alignment between sales narratives and brand values",
			"Improved confidence in selling and negotiation",
			"Strong foundation in consultative selling",
		],
	},
];

const tabActiveStyle =
	"z-10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] text-white border-[3px] scale-110";
const tabInactiveStyle =
	"bg-white/[0.03] border border-white/[0.1] hover:bg-white/[0.08] hover:border-white/[0.2] hover:scale-[1.05]";
const tabBase =
	"relative flex flex-col justify-center items-center gap-3 w-[140px] h-[120px] p-4 shrink-0 rounded-[18px] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]";

export default function CaseStudies() {
	const [activeIndex, setActiveIndex] = useState(0);
	const [cardWidth, setCardWidth] = useState(0);
	const cardRef = useRef(null);
	const trackRef = useRef(null);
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
	}, [lenis]);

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

	const goToIndex = (next) => {
		setActiveIndex(Math.max(0, Math.min(CASE_STUDIES.length - 1, next)));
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

		// Let vertical page scroll win until a clear horizontal drag starts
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
		const minX = -((CASE_STUDIES.length - 1) * step);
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

	return (
		<section
			className="bg-dark-100 py-16 md:py-20 lg:py-28 overflow-hidden text-white relative z-[5]"
			id="case-studies"
		>
			<div className="w-full max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 xl:px-0">
				<div className="text-center mb-10 md:mb-14 max-w-4xl mx-auto">
					<SectionTitle
						text="Corporate Training in Practice"
						className="uppercase text-white sf-inter-heading text-2xl md:text-4xl font-bold mb-4"
					/>
					<p className="text-sm md:text-lg text-white/60 font-medium leading-relaxed">
						Examples from Dr. Jerome Joseph’s work with Global Brand Academy show
						how training can address different business needs.
					</p>
				</div>

				{/* Company logo tabs — no left/right nav (only 3 cards) */}
				<div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-2 pb-2">
					{CASE_STUDIES.map((company, idx) => {
						const isTabActive = activeIndex === idx;
						const tabStyle = isTabActive ? tabActiveStyle : tabInactiveStyle;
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
												borderColor: company.theme.tabActiveBorder,
											}
										: undefined
								}
							>
								<div className="relative z-10 h-10 flex items-center justify-center transition-all duration-500">
									<img loading="lazy" decoding="async"
										src={logoSrc}
										alt={company.name}
										className="object-contain"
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
				</div>
			</div>

			{/* Case study card slider — horizontal drag only; vertical scroll stays free */}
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
					{CASE_STUDIES.map((company, index) => {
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
																	<span className="text-[14px] leading-relaxed font-normal">
																		{item}
																	</span>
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
																backgroundColor: company.theme.impactCardBg,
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

			<div className="flex justify-center mt-10 md:mt-14 px-4">
				<a
					href="https://theglobalbrandacademy.com/corporate-training-case-studies"
					target="_blank"
					rel="noreferrer"
				>
					<Button text="Explore All Case Studies" size="large" />
				</a>
			</div>
		</section>
	);
}
