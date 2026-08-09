// import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import AnimatedTitle from "../AnimatedTitle"
import Button from "../Button"
import SectionTitle from "../SectionTitle"
import { IconChevronLeft, IconChevronRight, IconCircleChevronDownFilled } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@remix-run/react';
import { Routespath } from '../../lib/routes';

const Packages = () => {
	const swiperRef = useRef(null);
	const [openIndices, setOpenIndices] = useState([]);
	const [isBeginning, setIsBeginning] = useState(true);
	const [isEnd, setIsEnd] = useState(false);
	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};
	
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
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto pt-[20px] md:pt-[80px] relative z-[2]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
						<SectionTitle
							text="Packages"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
						/>
						<AnimatedTitle
							title="Personalized Coaching for Every Ambition"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							Tailored to meet your organization&apos;s specific needs, these packages are designed to deliver actionable insights, measurable progress, and sustainable success.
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
			<div className="overflow-x-hidden py-[1rem] relative z-[5]">
				<div className='max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0'>
					<Swiper
						// spaceBetween={12}
						// slidesPerView={2.6}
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
								slidesPerView: 2.6,
								spaceBetween: 12
							}
						}}
						// onSlideChange={() => console.log('slide change')}
						// onSwiper={(swiper) => console.log(swiper)}
						onSwiper={(swiper) => (swiperRef.current = swiper)}
						style={{overflow:"visible"}}
						>
							{OurPackages.map((item, index) => (
								<SwiperSlide key={`ourpackages_${index}`}>
									<div className='rounded-2xl border bg-gradient-to-r from-[rgba(166,178,235,0.06)] to-[rgba(166,178,235,0.01)] py-5 px-4 h-full relative overflow-hidden'
										style={{borderColor:`${item.color}`}}
									>
										<img src={`${item.backimg}`} alt={item.title} title={item.title} className='absolute top-0 left-0 w-full h-full object-cover' />
										<div className='relative z-[2] h-full w-full py-[0rem] flex justify-between flex-col gap-1'>
											<div>
												<img src={`${item.icon}`} alt={item.title} title={item.title} className='h-10 mb-5' />
												<div className='opacity-60 text-sm font-medium mb-1'>{item.intro}</div>
												<div className='text-xl font-semibold mb-4'>{item.title}</div>
												<div className='text-sm opacity-60'>{item.description}</div>
												<div className='py-4 pb-0'>
													<ul>
														{item.list.map((step, i) => (
															<li key={`list_tick_${i}`} className="mb-3">
																<button 
																	className="text-md flex gap-3 cursor-pointer w-full text-left" 
																	onClick={() => toggleAccordion(`${index}_${i}`)}
																	aria-expanded={openIndices.includes(`${index}_${i}`)}
																>
																	<div>
																		<IconCircleChevronDownFilled  className={`h-4 mt-[1px] transition-transform duration-300 ${openIndices.includes(`${index}_${i}`) ? "rotate-180" : "rotate-0"}`}/>
																	</div>
																	<div className={`text-sm transition-all duration-500 ease-in-out overflow-hidden ${openIndices.includes(`${index}_${i}`) ? "max-h-[500px]" : "max-h-6 line-clamp-1"}`}>
																		<span className='font-medium opacity-85 me-1'>{step.subject}</span>
																		<span className='opacity-60'>{step.description}</span>
																	</div>
																</button>
															</li>
														))}
													</ul>
												</div>
											</div>
											<div className='flex justify-center items-center flex-col md:px-8'>
												<div className='text-center text-sm font-medium opacity-60 mb-3'>
													{item.btnintro}
												</div>
												<Link to={`${Routespath.contact}`} prefetch="intent">
													<Button size="small" text={`${item.btn}`} ></Button>
												</Link>
											</div>
										</div>
									</div>
								</SwiperSlide>
							))}
					</Swiper>
				</div>
			</div>
			<div className='pb-[20px] px-4 xl:px-0 relative z-10'>
					<div className='max-w-4xl m-auto flex flex-col justify-center items-center pt-[20px]'>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Choose the program tailored to your goals and start transforming your career, business, and influence today.
					</div>
					<a href="/assets/personal_brand_coaching_brochure.pdf" download target="_blank" rel="noreferrer">
						<Button size="large" text="Download Our Personal Branding Brochure" />
					</a>
				</div>
			</div>
			<img src="/images/package_ellipse_right.png" alt="Personal Brand Package Decor" title="Personal Brand Package Decor" className="absolute right-0 top-[-20rem] z-[1]"/>
			<img src="/images/package_ellipse_left.png" alt="Personal Brand Package Decor" title="Personal Brand Package Decor" className="absolute left-0 top-0 z-[1]"/>
		</div>
	)
}

export default Packages

const OurPackages = [
	{
		icon: "/svg/personal_brand.svg",
		color: "#FF797980",
		backimg: "/images/package_background1.avif",
		intro: "The Growth Accelerator",
		title: "For Entrepreneurs",
		description: "Transform your business by building a personal brand that resonates with your audience and positions you as a leader in your industry.",
		list: [
			{
				subject: "Comprehensive Brand Audit:",
				description: "A full assessment of your current brand, including strengths, weaknesses, and untapped opportunities."
			},
			{
				subject: "Positioning and Messaging Development:",
				description: "Craft compelling messaging and positioning to stand out in competitive markets."
			},
			{
				subject: "Thought Leadership Strategies:",
				description: "Establish your authority through speaking engagements, guest content, and expert panels."
			},
			{
				subject: "AI-Powered Tools for Growth:",
				description: "Use cutting-edge AI tools to analyze trends, identify gaps, and amplify your brand's digital presence."
			},
			{
				subject: "Content Strategy Creation:",
				description: "Develop an effective content plan to engage your audience and showcase your expertise."
			},
			{
				subject: "Networking and Investor Engagement:",
				description: "Build strategies to attract high-value partnerships and investor confidence."
			},
		],
		btnintro: "Turn your entrepreneurial vision into a thriving, differentiated brand.",
		btn: "Explore Growth Accelerator"
	},
	{
		icon: "/svg/strategic_advisory.svg",
		color: "#86B6FF80",
		backimg: "/images/package_background2.avif",
		intro: "The Influence Amplifier",
		title: "For Executives",
		description: "Position yourself as a trusted leader by increasing your visibility, strengthening thought leadership, and leveraging AI to expand your influence.",
		list: [
			{
				subject: "Personal Brand Strategy Development:",
				description: "Craft a strategic personal brand that aligns with organizational goals while amplifying your unique expertise and value."
			},
			{
				subject: "Online Presence Optimization:",
				description: "Build a LinkedIn profile and professional online presence that positions you as an industry authority and go-to expert."
			},
			{
				subject: "Thought Leadership Development:",
				description: "Create impactful content such as blogs, white papers, and industry insights to reinforce your credibility and strengthen your influence."
			},
			{
				subject: "Social Media Mastery:",
				description: "Use AI tools to optimize your engagement and grow your presence on LinkedIn and other key platforms."
			},
			{
				subject: "Networking and Influence Building:",
				description: "Build meaningful connections within and beyond your organization to increase your visibility and authority."
			},
			{
				subject: "Reputation Management:",
				description: "Safeguard and enhance your credibility with proactive reputation strategies and strategic messaging."
			},
			{
				subject: "AI-Driven Insights:",
				description: "Leverage AI to analyze industry trends, refine your positioning, and stay ahead in competitive environments."
			},
		],
		btnintro: "Amplify your influence, visibility, and credibility with a tailored executive brand strategy.",
		btn: "Discover the Influence Amplifier"
	},
	{
		icon: "/svg/trophy_icon.svg",
		color: "#DB87FF80",
		backimg: "/images/package_background3.avif",
		intro: "The Leadership Authority Program",
		title: "For Leaders",
		description: "Stand out with a powerful leadership purpose, strengthen your communication, and leave a lasting legacy of authority and influence.",
		list: [
			{
				subject: "Leadership Purpose and Influence:",
				description: "Define and communicate your leadership vision, purpose, and values to inspire teams and stakeholders alike."
			},
			{
				subject: "Executive Communication Mastery:",
				description: "Refine your ability to communicate effectively with diverse stakeholders, from board members to employees, ensuring alignment and engagement."
			},
			{
				subject: "Stakeholder Engagement Strategies:",
				description: "Develop strategies to navigate high-stakes conversations and build trust with key stakeholders."
			},
			{
				subject: "AI-Powered Tools for Growth:",
				description: "Use cutting-edge AI tools to analyze trends, identify gaps, and amplify your brand's digital presence."
			},
			{
				subject: "Legacy Building:",
				description: "Position yourself as a visionary leader by creating a long-term impact narrative that reinforces your authority and leadership brand."
			},
			{
				subject: "Positional Authority and Credibility:",
				description: "Strengthen your leadership position by aligning your personal brand with your professional goals and organizational aspirations."
			},
			{
				subject: "Media and Keynote Mastery:",
				description: "Enhance your ability to deliver compelling presentations and handle media interactions with confidence and impact."
			},
			{
				subject: "Reputation and Crisis Management:",
				description: "Safeguard your leadership brand through proactive reputation-building strategies and crisis communication tactics."
			},
		],
		btnintro: "Lead with authority and purpose. Build a brand that leaves a legacy.",
		btn: "Join the Leadership Authority Program "
	},
	{
		icon: "/svg/brand_growth.svg",
		color: "#DB87FF80",
		backimg: "/images/package_background4.avif",
		intro: "For Sales Professionals",
		title: "For Sales Professionals",
		description: "Elevate your sales game with a personal brand that establishes trust, credibility, and influence.",
		list: [
			{
				subject: "Elevator Pitch Development:",
				description: "Craft a concise, compelling pitch that captures attention and opens doors."
			},
			{
				subject: "Social Media Optimization:",
				description: "Enhance your LinkedIn and other professional profiles to attract high-value clients."
			},
			{
				subject: "Targeted Audience Analysis:",
				description: "Use AI to identify and understand your ideal client base."
			},
			{
				subject: "AI-Powered Tools for Growth:",
				description: "Use cutting-edge AI tools to analyze trends, identify gaps, and amplify your brand's digital presence."
			},
			{
				subject: "Lead Generation Strategies Online and Offline using your Brand:",
				description: "Implement proven tactics for consistent lead flow and client engagement."
			},
			{
				subject: "Content Strategy and Execution:",
				description: "Create and share valuable content that positions you as a go-to expert in your field."
			},
			{
				subject: "Networking Mastery:",
				description: "Build meaningful connections that translate into long-term opportunities."
			},
		],
		btnintro: "Close deals faster and build lasting client relationships with a brand that sells.",
		btn: "Join the Sales Impact Program"
	},
];