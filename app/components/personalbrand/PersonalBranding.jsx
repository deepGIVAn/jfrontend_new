import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import SectionTitle from '../SectionTitle'
import AnimatedTitle from '../AnimatedTitle'
import Button from '../Button'
import { useEffect, useRef, useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { Link } from '@remix-run/react';
import { Routespath } from '../../lib/routes';

const PersonalBranding = () => {
	const swiperRef = useRef(null);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);

	useEffect(() => {
		if (swiperRef.current) {
			const swiper = swiperRef.current;
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);

			swiper.on("slideChange", () => {
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);
			});
		}
	}, []);

	return (
		<div className="bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[80px] relative z-[2]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
					<SectionTitle
						text="The 5D Personal Branding Framework"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="A Comprehensive Approach to Brand Transformation"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Dr. Jerome Joseph&apos;s proprietary 5D Framework integrates traditional branding principles with advanced AI tools to deliver unparalleled results.
					</div>
				</div>
				<div className="flex justify-end mb-4 px-4 xl:px-0">
					<div className="flex flex-row gap-3">
						<button
							className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							onClick={() => swiperRef.current?.slidePrev()}
							disabled={isBeginning}
						>
							<IconChevronLeft className="h-6 w-6 text-white" />
						</button>
						<button
							className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							onClick={() => swiperRef.current?.slideNext()}
							disabled={isEnd}
						>
							<IconChevronRight className="h-6 w-6 text-white" />
						</button>
					</div>
				</div>
			</div>
			<div className='overflow-x-hidden'>
				<div className='max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0'>
					<Swiper
						breakpoints={{
							320: {
								slidesPerView: 1.15,
								spaceBetween: 18
							},
							640: {
								slidesPerView: 1.5,
								spaceBetween: 16
							},
							768: {
								slidesPerView: 2,
								spaceBetween: 14
							},
							1024: {
								slidesPerView: 2.2,
								spaceBetween: 18
							}
						}}
						onSwiper={(swiper) => (swiperRef.current = swiper)}
						style={{overflow:"visible"}}
					>
						{PersonalBrandingList.map((item, index) => (
							<SwiperSlide key={`framework_${index}`}>
								<div className='py-6 md:py-8 px-6 md:px-8 h-full rounded-2xl border border-white/20 overflow-hidden relative group'
									style={{
										background: "linear-gradient(270deg, rgba(166, 178, 235, 0.08) 10.3%, rgba(166, 178, 235, 0.01) 89.7%)"
									}}
								>
									<div style={{
										position: "absolute",
										top: 0,
										left: 0,
										width: "100%",
										height: "1280px",
										background: `linear-gradient(to top, ${item.color}, transparent)`
										}}>
									</div>
									<div>
									<div className={`absolute top-0 left-0 translate-x-1/2 translate-y-1/4 text-6xl md:text-7xl font-semibold`}>
										<span className={`opacity-40 transition-all duration-100 ease-in-out group-hover:!opacity-100 `} style={{
											color: item.color
										}}>{index+1}</span>
										</div>
										<div className='flex flex-row gap-2 md:gap-3 items-center mb-4 md:mb-8 ms-0 md:ms-3 mt-1 md:mt-2'>
											<img loading="lazy" decoding="async" src={`${item.icon}`} alt={`${item.title} - Personal Branding Coaching Singapore`} title={`${item.title} - Personal Branding Coaching Singapore`} className='h-10 ' />
											<div className='text-xl font-semibold'>{item.title}</div>
										</div>
										<div className='text-xs md:text-sm text-white/60'>{item.description}</div>
										<div className='pt-2 md:pt-4'>
											<ul>
												{item.list.map((step, index) => (
													<li key={`list_tick_${index}`} className='text-md flex gap-3 mb-3'>
														<div>
															<div className='h-1.5 w-1.5 bg-white rounded-full mt-2'></div>
														</div>
														<div className='text-xs md:text-sm'>
															<span className='font-medium opacity-85 me-1'>{step.subject}</span>
															<span className='opacity-60'>{step.description}</span>
														</div>
													</li>
												))}
											</ul>
										</div>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
			<div className='pb-[40px]'>
				<div className='max-w-4xl m-auto flex justify-center flex-col items-center pt-[30px] md:pt-[60px]'>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Success doesn&apos;t happen by chance—it&apos;s driven by strategy. Let&apos;s build yours.
					</div>
					<Link to={`${Routespath.contact}?ref=contact-form`} prefetch="intent">
						<Button size="large" text="Start Building Your Brand" />
					</Link>
				</div>
			</div>
		</div>
	)
}

export default PersonalBranding

const PersonalBrandingList = [
	{
		icon: "/svg/magnifying_icon.svg",
		title: "Discover Your Brand",
		color: "#FFADBB80",
		description : "Lay the foundation by understanding your core identity and aligning it with market needs.",
		list: [
			{
				subject: "Clarify Core Values and Strengths:",
				description: "Uncover what drives you and defines your unique professional identity."
			},
			{
				subject: "Analyze Audience Needs:",
				description: "Deep-dive into what your target market seeks, ensuring alignment between your brand and audience"
			},
			{
				subject: "Leverage AI for Insights:",
				description: "Use AI-powered tools to analyze market trends, competitors, and emerging opportunities to position your brand strategically."
			},
		]
	},
	{
		icon: "/svg/target_icon.svg",
		title: "Define Your Audience",
		color: "#D5AB1380",
		description : "Identify and connect with the right people who will benefit most from your expertise.",
		list: [
			{
				subject: "Pinpoint Target Niches:",
				description: "Develop a clear picture of your ideal audience using advanced segmentation techniques and detailed audience personas."
			},
			{
				subject: "Understand Pain Points:",
				description: "Use AI to analyze audience behavior, preferences, and challenges to create messaging that resonates deeply."
			},
			{
				subject: "Leverage AI for Insights:",
				description: "Use AI-powered tools to analyze market trends, competitors, and emerging opportunities to position your brand strategically."
			},
		]
	},
	{
		icon: "/svg/clipboard_icon.svg",
		title: "Develop Your Differentiation",
		color: "#5E5BFF80",
		description : "Stand out in a competitive market by showcasing your unique strengths and expertise.",
		list: [
			{
				subject: "Craft Unique Selling Propositions (USPs):",
				description: "Highlight what makes you unique, credible, and irreplaceable in your field."
			},
			{
				subject: "Enhance Visibility and Credibility:",
				description: "Use proven strategies to build trust and strengthen your reputation across digital and physical platforms."
			},
			{
				subject: "Position Yourself as a Thought Leader:",
				description: "Establish authority in your niche by creating high-value content, speaking at industry events, and engaging in professional discussions."
			},
		]
	},
	{
		icon: "/svg/share_bold_icon.svg",
		title: "Deliver Your Brand",
		color: "#FFADBB80",
		description : "Showcase your brand consistently across platforms to build recognition and trust.",
		list: [
			{
				subject: "Create Branded Assets:",
				description: "Build polished, professional materials, including websites, LinkedIn profiles, and presentation decks, that reflect your expertise and vision."
			},
			{
				subject: "Content Marketing and Optimization:",
				description: "Develop impactful campaigns to engage your audience and reinforce your brand message."
			},
			{
				subject: "Harness AI for Content Creation:",
				description: "Utilize AI tools to design high-impact content, automate campaigns, and solidify your expertise across platforms."
			},
		]
	},
	{
		icon: "/svg/high_bars_icon.svg",
		title: "Drive Growth",
		color: "#FFADBB80",
		description : "Sustain and scale your brand's influence while achieving measurable results.",
		list: [
			{
				subject: "Implement Long-Term Branding Plans:",
				description: "Establish actionable strategies that ensure consistent brand growth and market relevance."
			},
			{
				subject: "Influence and Networking Strategies:",
				description: "Develop advanced tactics to expand your reach and create powerful, lasting connections in your industry."
			},
			{
				subject: "Optimize with AI Tools:",
				description: "Use AI for lead generation, performance analytics, and ongoing refinements to maintain momentum and scale effectively."
			},
		]
	},
]