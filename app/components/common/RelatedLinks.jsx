import { Link } from "@remix-run/react";
import { IconArrowUpRight } from "@tabler/icons-react";

/**
 * A block of internal links grouped under short headings.
 * Used on hub pages (Keynotes, Corporate Training) to link the
 * topic, region and industry pages with descriptive link text.
 */
export default function RelatedLinks({ title, intro, groups }) {
	return (
		<section className="bg-dark-100 text-white relative z-[20]">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 py-[48px] md:py-[72px]">
				<h2 className="heading-class sf-inter-heading uppercase text-center text-2xl md:text-3xl 2xl:text-4xl font-bold">
					{title}
				</h2>
				{intro ? (
					<p className="mt-4 max-w-3xl m-auto text-center text-sm md:text-lg text-white/60 font-medium">
						{intro}
					</p>
				) : null}
				<div className={`mt-8 md:mt-12 grid gap-4 md:gap-6 ${groups.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
					{groups.map((group) => (
						<div
							key={group.heading}
							className="rounded-[24px] border-[0.5px] border-white/10 bg-white/[0.03] p-5 md:p-6"
						>
							<h3 className="px-3 pb-3 text-[11px] md:text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
								{group.heading}
							</h3>
							<ul className="flex flex-col gap-0.5">
								{group.links.map((item) => (
									<li key={item.link}>
										<Link
											to={item.link}
											prefetch="intent"
											className="group/item flex items-center justify-between gap-3 rounded-[14px] px-3 py-2.5 text-sm md:text-base font-medium text-white/85 transition-colors duration-200 hover:bg-white/10 hover:text-white"
										>
											<span>{item.title}</span>
											<IconArrowUpRight
												aria-hidden="true"
												className="h-4 w-4 shrink-0 text-white/30 transition-colors duration-200 group-hover/item:text-white"
											/>
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
