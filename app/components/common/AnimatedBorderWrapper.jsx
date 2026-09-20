// import React from "react";

const AnimatedBorderWrapper = ({
	children,
	rotation = "clockwise", // "clockwise" or "anticlockwise"
	speed = 8, // in seconds
	rayColor = "#71A3EE", // border color
	gradientStrength = 80, // gradient coverage in degrees
	show = true,
	divider = 2,
	/** CTS equal-height cards only — leave false for template pages */
	fillHeight = false,
}) => {
	const animationClass = rotation === "clockwise" ? "animate-border-spin-clockwise" : "animate-border-spin-anticlockwise";

	const midPoint = gradientStrength / divider;
	
	const gradientDirection = rotation === "clockwise"
		? `conic-gradient(from 10deg at 50% 50%, rgba(13, 15, 20, 0) 0deg, ${rayColor} ${midPoint}deg, ${rayColor} ${gradientStrength}deg, rgba(13, 15, 20, 0) ${gradientStrength}deg, rgba(13, 15, 20, 0) 360deg)`
		: `conic-gradient(${rayColor} 0deg, ${rayColor} 0deg, transparent ${gradientStrength}deg)`;

	return (
		<div
			className={`relative overflow-hidden rounded-2xl bg-white/10${
				fillHeight ? " h-full" : ""
			}`}
		>
				{show && (
					<div
							className={`absolute z-[-1] left-[-32%] top-[-32%] h-[165%] w-[165%] ${animationClass} content-['']`}
							style={{
								background: gradientDirection,
								animationDuration: `${speed}s`,
							}}
					>
					</div>
				)}
				<div
					className={`m-[1px] relative bg-dark-100 overflow-hidden rounded-2xl${
						fillHeight ? " h-[calc(100%-2px)] min-h-[calc(100%-2px)]" : ""
					}`}
				>
						{children}
				</div>
		</div>
	);
};

export default AnimatedBorderWrapper;
