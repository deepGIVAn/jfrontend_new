import { useEffect, useRef, useState } from "react";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import { useLenis } from "../LenisProvider";

export const TRAINING_AREAS = [
	{
		title: "Sales Training",
		id: "sales-training",
		icon: "/svg/sales_icon.svg",
		color: "#564FFD",
	},
	{
		title: "Leadership Training",
		id: "leadership-training",
		icon: "/svg/fluent_people-team-32-filled.svg",
		color: "#FF6C3B",
	},
	{
		title: "AI Training",
		id: "ai-training",
		icon: "/svg/ri_speak-ai-fill.svg",
		color: "#71A3EE",
	},
	{
		title: "Personal Branding",
		id: "brand-training",
		icon: "/svg/brand_transform.svg",
		color: "#F2B200",
	},
];

export function useTrainingAreaNav() {
	const [activeButton, setActiveButton] = useState(0);
	const [hideSticky, setHideSticky] = useState(true);
	const topTabsRef = useRef(null);
	const areasRootRef = useRef(null);
	const lenis = useLenis();

	useEffect(() => {
		const topEl = topTabsRef.current;
		const rootEl = areasRootRef.current;
		if (!topEl || !rootEl) return;

		const updateSticky = () => {
			const tabsRect = topEl.getBoundingClientRect();
			const rootRect = rootEl.getBoundingClientRect();
			// Only show sticky after top tabs have fully scrolled above the viewport,
			// and while we are still inside the training-areas block.
			const tabsScrolledPast = tabsRect.bottom < 8;
			const stillInsideAreas =
				rootRect.top < window.innerHeight && rootRect.bottom > 120;
			setHideSticky(!(tabsScrolledPast && stillInsideAreas));
		};

		const observer = new IntersectionObserver(updateSticky, {
			threshold: [0, 0.01, 0.1, 1],
			rootMargin: "0px",
		});

		observer.observe(topEl);
		observer.observe(rootEl);
		window.addEventListener("scroll", updateSticky, { passive: true });
		window.addEventListener("resize", updateSticky);
		const lenisInstance = lenis?.current;
		lenisInstance?.on?.("scroll", updateSticky);
		updateSticky();

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", updateSticky);
			window.removeEventListener("resize", updateSticky);
			lenisInstance?.off?.("scroll", updateSticky);
		};
	}, [lenis]);

	useEffect(() => {
		const sectionEls = TRAINING_AREAS.map((area) =>
			document.getElementById(area.id)
		).filter(Boolean);

		if (!sectionEls.length) return;

		let rafId = 0;
		const spy = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((e) => e.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
				if (!visible.length) return;
				const id = visible[0].target.id;
				const index = TRAINING_AREAS.findIndex((area) => area.id === id);
				if (index === -1) return;
				cancelAnimationFrame(rafId);
				rafId = requestAnimationFrame(() => {
					setActiveButton((prev) => (prev === index ? prev : index));
				});
			},
			{ threshold: [0.25, 0.4, 0.55], rootMargin: "-25% 0px -40% 0px" }
		);

		sectionEls.forEach((el) => spy.observe(el));
		return () => {
			cancelAnimationFrame(rafId);
			spy.disconnect();
		};
	}, []);

	const buttonClicked = (index) => {
		setActiveButton(index);
		const area = TRAINING_AREAS[index];
		if (!area) return;
		setTimeout(() => {
			const element = document.getElementById(area.id);
			if (element && lenis?.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 2.8 });
			} else if (element) {
				element.scrollIntoView({ behavior: "smooth", block: "start" });
			}
		}, 80);
	};

	return { activeButton, hideSticky, topTabsRef, areasRootRef, buttonClicked };
}

export function TrainingAreaTopTabs({ activeButton, buttonClicked, topTabsRef }) {
	return (
		<div ref={topTabsRef} className="hidden md:flex gap-4 lg:gap-6 justify-center flex-wrap relative z-20 mb-8 md:mb-10">
			{TRAINING_AREAS.map((item, index) => (
				<button
					key={`area_top_${item.id}`}
					type="button"
					onClick={() => buttonClicked(index)}
				>
					<AnimatedBorderWrapper
						rayColor={item.color}
						show={index === activeButton}
						gradientStrength={90}
					>
						<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl py-4 px-6 lg:px-8 h-[5rem] flex gap-4 lg:gap-6 items-center min-w-[10.5rem]">
							<img loading="lazy" decoding="async"
								src={item.icon}
								alt={item.title}
								title={item.title}
								className="w-8 h-8 object-contain"
							/>
							<div
								className={`${
									index === activeButton ? "text-white" : "text-white/60"
								} text-start text-md font-semibold`}
							>
								{item.title}
							</div>
						</div>
					</AnimatedBorderWrapper>
				</button>
			))}
		</div>
	);
}

export function TrainingAreaStickyNav({ activeButton, buttonClicked, hideSticky }) {
	return (
		<div
			className={`${
				hideSticky ? "hidden" : "hidden md:block"
			} sticky bottom-0 w-full z-50 pointer-events-none`}
		>
			<div className="m-auto w-fit py-6 max-w-[1300px] overflow-visible px-6 rounded-full relative pointer-events-auto">
				<div className="flex justify-center flex-wrap relative z-20 gap-4">
					{TRAINING_AREAS.map((item, index) => {
						const isActive = index === activeButton;
						return (
							<div key={`area_sticky_${item.id}`} className="relative p-0">
								<div
									className="absolute left-0 top-0 w-full h-[3.9rem] z-1 rounded-2xl opacity-90 !bg-white"
									style={{
										background:
											"linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 68.46%)",
									}}
								/>
								<button
									type="button"
									onClick={() => buttonClicked(index)}
									className="p-[0px] pb-0 mb-0"
								>
									<AnimatedBorderWrapper
										rayColor={item.color}
										show={isActive}
										gradientStrength={90}
										speed={12}
									>
										<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-xl py-2 px-4 h-[3.8rem] flex items-center group">
											<img loading="lazy" decoding="async"
												src={item.icon}
												alt={item.title}
												title={item.title}
												className={`h-6 object-contain shrink-0 transition-all duration-300 ease-out ${
													isActive
														? "w-6 mr-3 opacity-100 scale-100"
														: "w-0 mr-0 opacity-0 scale-90 group-hover:w-6 group-hover:mr-3 group-hover:opacity-100 group-hover:scale-100"
												}`}
											/>
											<div
												className={`text-xs font-semibold max-w-[8.5rem] whitespace-nowrap transition-colors duration-300 ease-out ${
													isActive
														? "text-white text-start"
														: "text-white/60 text-center group-hover:text-white group-hover:text-start"
												}`}
											>
												{item.title}
											</div>
										</div>
									</AnimatedBorderWrapper>
								</button>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}
