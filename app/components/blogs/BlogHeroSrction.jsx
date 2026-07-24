import { headingShadowSecondStyle } from "../../lib/utils";
// import { BlogsData } from "../../data/blogs";
import { Link } from "@remix-run/react";

export default function BlogHeroSrction({blogs}) {
	const BlogsData = blogs;

	return (
		<div className="bg-dark-100 min-h-screen relative">
			<img src="/svg/vlog_top.svg" loading="lazy" className="absolute top-0 !w-full" alt="Dr. Jerome Joseph Blog Inspiration Decor" title="Dr. Jerome Joseph Blog Inspiration Decor" />
			<div className="relative !z-30 max-w-7xl 2xl:max-w-[1600px] m-auto text-white min-h-screen px-4 xl:px-0">
				<div className="flex justify-center items-center min-h-screen w-full flex-col">
					<div className="flex flex-row justify-start w-full mt-28">
						<div className="flex flex-col gap-[16px] md:gap-8 mb-12 lg:mb-0">
							<h1 className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold leading-none md:leading-[42px] max-w-3xl"
								style={headingShadowSecondStyle}
							>
								Insights on AI, Branding, Sales, Culture and Business Transformation
							</h1>
						</div>
					</div>
					<div className="flex justify-between flex-col md:flex-row w-full mt-4 md:mt-8 gap-8">
						<div className="rounded-xl md:rounded-2xl overflow-hidden relative md:flex-grow">
							<Link to={`/blog/${BlogsData[0]?.slug}`}>
								<img src={BlogsData[0]?.imageUrl} alt={BlogsData[0]?.title} title={BlogsData[0]?.title} className="h-[46vh] md:h-full w-full object-cover aspect-[960/540]" />
								<div className="absolute left-0 bottom-0 p-6 md:pt-20 md:pe-24 bg-gradient-to-b from-transparent to-dark-100">
									<p className="font-medium mb-2 text-xl">{BlogsData[0]?.title}</p>
									<p className="line-clamp-2 text-sm opacity-60">{BlogsData[0]?.description}</p>
								</div>
							</Link>
						</div>
						<div className="flex flex-col justify-between h-full md:w-2/5 md:flex-shrink-0 items-start gap-4">
							<div className="flex flex-row gap-6 flex-1">
								<Link to={`/blog/${BlogsData[1]?.slug}`}>
									<img src={BlogsData[1]?.imageUrl} alt={BlogsData[1]?.title} title={BlogsData[1]?.title} className="rounded-xl min-w-44 h-28 object-cover aspect-[960/540]" />
								</Link>
								<div className="flex flex-col gap-3 text-lg">
									<Link to={`/blog/${BlogsData[1]?.slug}`}>
										<p>{BlogsData[1]?.title}</p>
									</Link>
									<p className="line-clamp-2 text-sm opacity-60">
										{BlogsData[1]?.description}
									</p>
								</div>
							</div>
							<div className="flex flex-row gap-6 flex-1">
								<Link to={`/blog/${BlogsData[2]?.slug}`}>
									<img src={BlogsData[2]?.imageUrl} alt={BlogsData[2]?.title} title={BlogsData[2]?.title} className="rounded-xl min-w-44 h-28 object-cover aspect-[960/540]" />
								</Link>
								<div className="flex flex-col gap-3 text-lg">
									<Link to={`/blog/${BlogsData[2]?.slug}`}>
										<p>{BlogsData[2]?.title}</p>
									</Link>
									<p className="line-clamp-2 text-sm opacity-60">
										{BlogsData[2]?.description}
									</p>
								</div>
							</div>
							<div className="flex flex-row gap-6 flex-1">
								<Link to={`/blog/${BlogsData[3]?.slug}`}>
									<img src={BlogsData[3]?.imageUrl} alt={BlogsData[3]?.title} title={BlogsData[3]?.title} className="rounded-xl min-w-44 h-28 object-cover aspect-[960/540]" />
								</Link>
								<div className="flex flex-col gap-3 text-lg">
									<Link to={`/blog/${BlogsData[3]?.slug}`}>
										<p>{BlogsData[3]?.title}</p>
									</Link>
									<p className="line-clamp-2 text-sm opacity-60">
										{BlogsData[3]?.description}
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
