import SectionTitle from "../SectionTitle";
import Button from "../Button";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";

const courses = [
	{
		title: "AI-Driven Digital Marketing: Mastering the Future",
		code: "TGS-2024041327",
		duration: "16.25 hours",
		days: "Delivered over 2 days",
		description:
			"A practical WSQ programme that helps marketers, business owners and leaders apply AI across the marketing workflow—from research and planning to content, campaigns, engagement and performance.",
		imageUrl:
			"/images/ai-training/wsq-digital-marketing.avif",
		imageAlt: "AI-Driven Digital Marketing WSQ course - Global Brand Academy",
		href: "https://theglobalbrandacademy.com/ai-digital-marketing-course-singapore",
		color: "#71A3EE",
	},
	{
		title: "AI-Infused Content Marketing – From Concept to Execution",
		code: "TGS-2024051330",
		duration: "16 hours",
		days: "Delivered over 2 days",
		description:
			"A hands-on WSQ programme that helps marketers, experts and business teams build a structured content system with AI—from audience insight and strategy to creation, repurposing and distribution.",
		imageUrl:
			"/images/ai-training/wsq-content-marketing.avif",
		imageAlt: "AI-Infused Content Marketing WSQ course - Global Brand Academy",
		href: "https://theglobalbrandacademy.com/ai-content-marketing-course-singapore",
		color: "#564FFD",
	},
];

export default function WsqGbaCourses() {
	return (
		<section
			className="w-full bg-dark-100 text-white relative z-[5]"
			id="wsq-gba-courses"
		>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 py-[60px] md:py-[80px]">
				<div className="max-w-4xl m-auto text-center mb-10 md:mb-14">
					<SectionTitle
						text="Looking for an individual WSQ course?"
						className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
					/>
					<p className="text-sm md:text-lg text-white/60 font-medium leading-relaxed">
						Jerome Joseph’s corporate AI programmes are separate from Global Brand
						Academy’s individual WSQ courses. If you are looking for a scheduled
						course, visit the relevant GBA page for course details, dates,
						eligibility, fees and funding terms:
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10 w-full max-w-6xl 2xl:max-w-[1440px] mx-auto">
					{courses.map((course) => (
						<article key={course.code} className="h-full">
							<AnimatedBorderWrapper
								rayColor={course.color}
								speed={14}
								gradientStrength={90}
								fillHeight
							>
								<div className="bg-dark-100 bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl h-full flex flex-col">
									<div className="shrink-0">
										<img
											src={course.imageUrl}
											alt={course.imageAlt}
											title={course.imageAlt}
											className="w-full h-64 md:h-72 object-cover"
											loading="lazy"
											decoding="async"
										/>
									</div>

									<div className="relative z-10 flex flex-col flex-1 px-6 pt-6 pb-7 text-left">
										<div className="inline-flex self-start items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 mb-4">
											<span className="text-[11px] md:text-xs uppercase tracking-wide font-semibold text-[#8DC8FF]">
												WSQ Accredited
											</span>
										</div>

										<h3 className="text-lg md:text-xl font-bold text-white leading-snug mb-3">
											{course.title}
										</h3>

										<p className="text-sm text-white/65 font-medium leading-relaxed mb-5">
											{course.description}
										</p>

										<ul className="space-y-2 text-sm text-white/70 mb-6 w-full">
											<li className="flex gap-3 items-start">
												<span
													aria-hidden="true"
													className="mt-2 h-1.5 w-1.5 rounded-full bg-[#71A3EE] shrink-0"
												/>
												<span>
													<span className="text-white font-semibold">Course code:</span>{" "}
													{course.code}
												</span>
											</li>
											<li className="flex gap-3 items-start">
												<span
													aria-hidden="true"
													className="mt-2 h-1.5 w-1.5 rounded-full bg-[#71A3EE] shrink-0"
												/>
												<span>
													<span className="text-white font-semibold">Duration:</span>{" "}
													{course.duration}, {course.days.toLowerCase()}
												</span>
											</li>
											<li className="flex gap-3 items-start">
												<span
													aria-hidden="true"
													className="mt-2 h-1.5 w-1.5 rounded-full bg-[#71A3EE] shrink-0"
												/>
												<span>
													<span className="text-white font-semibold">Provider:</span>{" "}
													Global Brand Academy
												</span>
											</li>
										</ul>

										<div className="mt-auto flex justify-start">
											<a
												href={course.href}
												target="_blank"
												rel="noreferrer"
											>
												<Button text="View course on GBA" size="large" />
											</a>
										</div>
									</div>
								</div>
							</AnimatedBorderWrapper>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
