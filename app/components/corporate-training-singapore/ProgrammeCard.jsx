import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import Button from "../Button";

/** Equal-height programme card — row follows tallest content; modest min height + spacing. */
export default function ProgrammeCard({ item, onKnowMore }) {
	return (
		<div className="group h-full min-h-[400px]">
			<AnimatedBorderWrapper
				rayColor="#71A3EE"
				speed={14}
				gradientStrength={90}
				fillHeight
			>
				<div className="bg-dark-100 bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl h-full flex flex-col">
					<div className="shrink-0">
						<img loading="lazy" decoding="async"
							src={item.imageUrl}
							alt={item.imageAlt}
							title={item.imageAlt}
							className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
						/>
					</div>

					<div className="relative z-10 flex flex-col flex-1 px-6 pt-6 pb-7">
						<h3 className="text-md font-bold mb-3 text-white leading-snug">
							{item.title}
						</h3>
						<p className="text-sm text-white/80 font-medium leading-relaxed">
							{item.subtitle}
						</p>

						<div className="mt-auto pt-6">
							<Button
								text="Know More"
								size="small"
								onClick={() => onKnowMore?.(item)}
							/>
						</div>
					</div>
				</div>
			</AnimatedBorderWrapper>
		</div>
	);
}
