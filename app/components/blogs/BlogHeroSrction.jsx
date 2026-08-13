import { headingShadowSecondStyle } from "../../lib/utils";
import { Link } from "@remix-run/react";

function FeaturedCard({ blog }) {
	if (!blog?.slug) return null;

	return (
		<div className="rounded-xl md:rounded-2xl overflow-hidden relative md:flex-grow">
			<Link to={`/blog/${blog.slug}`}>
				{blog.imageUrl ? (
					<img
						src={blog.imageUrl}
						alt={blog.title}
						title={blog.title}
						className="h-[46vh] md:h-full w-full object-cover aspect-[960/540]"
					/>
				) : null}
				<div className="absolute left-0 bottom-0 p-6 md:pt-20 md:pe-24 bg-gradient-to-b from-transparent to-dark-100">
					<p className="font-medium mb-2 text-xl">{blog.title}</p>
					<p className="line-clamp-2 text-sm opacity-60">{blog.description}</p>
				</div>
			</Link>
		</div>
	);
}

function SideCard({ blog }) {
	if (!blog?.slug) return null;

	return (
		<div className="flex flex-row gap-6 flex-1">
			{blog.imageUrl ? (
				<Link to={`/blog/${blog.slug}`}>
					<img
						src={blog.imageUrl}
						alt={blog.title}
						title={blog.title}
						className="rounded-xl min-w-44 h-28 object-cover aspect-[960/540]"
					/>
				</Link>
			) : null}
			<div className="flex flex-col gap-3 text-lg">
				<Link to={`/blog/${blog.slug}`}>
					<p>{blog.title}</p>
				</Link>
				<p className="line-clamp-2 text-sm opacity-60">{blog.description}</p>
			</div>
		</div>
	);
}

export default function BlogHeroSrction({ blogs }) {
	const posts = (blogs || []).filter((blog) => blog?.slug);
	const featured = posts[0];
	const sidePosts = posts.slice(1, 4);

	return (
		<div className="bg-dark-100 min-h-screen relative">
			<img src="/svg/vlog_top.svg" loading="lazy" className="absolute top-0 !w-full" alt="Dr. Jerome Joseph Blog Inspiration Decor" title="Dr. Jerome Joseph Blog Inspiration Decor" />
			<div className="relative !z-30 max-w-7xl 2xl:max-w-[1600px] m-auto text-white min-h-screen px-4 xl:px-0">
				<div className="flex justify-center items-center min-h-screen w-full flex-col">
					<div className="flex flex-row justify-start w-full mt-28">
						<div className="flex flex-col gap-[16px] md:gap-8 mb-12 lg:mb-0">
							<h1
								className="uppercase heading-class sf-inter-heading text-2xl md:text-3xl 2xl:text-4xl font-bold leading-none md:leading-[42px] max-w-3xl"
								style={headingShadowSecondStyle}
							>
								Insights on AI, Branding, Sales, Culture and Business Transformation
							</h1>
						</div>
					</div>
					{featured ? (
						<div className="flex justify-between flex-col md:flex-row w-full mt-4 md:mt-8 gap-8">
							<FeaturedCard blog={featured} />
							{sidePosts.length > 0 ? (
								<div className="flex flex-col justify-between h-full md:w-2/5 md:flex-shrink-0 items-start gap-4">
									{sidePosts.map((blog) => (
										<SideCard key={blog.slug} blog={blog} />
									))}
								</div>
							) : null}
						</div>
					) : null}
				</div>
			</div>
		</div>
	);
}
