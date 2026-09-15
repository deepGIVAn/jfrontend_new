import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";

export default function SiteIndexPage({ groups }) {
	return (
		<WebLayout>
			<div className="bg-dark-100 text-white">
				<section className="site-index">
					<div className="site-index__inner max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0 pt-[140px] pb-[40px] md:pt-[180px]">
						<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-4xl font-bold mb-4">
							Site Index
						</h1>
						<p className="site-index__intro text-white/70 max-w-3xl mb-12 md:mb-16">
							Every page on jeromejoseph.com, organised by topic. Dr Jerome Joseph
							delivers keynotes, corporate training and strategic advisory across 41
							countries.
						</p>
						{groups.map((group) => (
							<div key={group.name} className="mb-12 md:mb-16">
								<h2 className="uppercase sf-inter-heading text-xl md:text-2xl font-bold mb-4">
									{group.name}
								</h2>
								{group.name === "Blog Archive" ? (
									<p className="text-white/70 mb-4">
										Browse every article by Dr Jerome Joseph on AI, branding, sales,
										leadership and corporate training.
									</p>
								) : null}
								<ul className="site-index__list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
									{group.items.map((item) => (
										<li key={item.href}>
											<Link
												to={item.href}
												prefetch="intent"
												className="opacity-70 hover:opacity-100 hover:underline underline-offset-2"
											>
												{item.text}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</section>
			</div>
		</WebLayout>
	);
}
