import { IconBrandFacebookFilled, IconBrandParsinta, IconBrandWhatsappFilled, IconBrandXFilled, IconChevronDown, IconCircleCheckFilled, IconClockHour3, IconCopy, IconDeviceDesktop, IconFileDescription, IconLanguage, IconMailFilled } from "@tabler/icons-react"
import Button from "../Button"
import { headingShadowSecondStyle } from "../../lib/utils"
import { Link, useLocation } from "@remix-run/react"
import { useState } from "react"
import { CourseListData } from "../../data/courses"
import { restartLenis, useLenis } from "../LenisProvider"
import { toast } from "sonner"

export default function CourseDetailHeroSection({course_slug}) {
	return (
		<div className="bg-dark-100 relative pt-[25vh]">
			<div className="absolute top-0 w-full min-h-[80vh] bg-gradient-to-b from-[rgba(55,58,77,0.6)] to-dark-100 z-0">
			</div>
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 2xl:px-0 relative">
				<div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen text-white pb-[80px]">
					<div className="col-span-8 md:pe-12 xl:pe-24">
						<DetailSide course_slug={course_slug} />
					</div>
					<div className="col-span-4 hidden md:block">
						<div className="sticky top-[20vh] ps-6 flex justify-end">
							<CourseCard course_slug={course_slug} />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

const CourseCard = ({course_slug}) => {
	const Course = CourseListData.find(course => course.slug === course_slug);
	const location = useLocation();
	
	// Get the current URL from the window location
	const currentUrl = typeof window !== 'undefined' ? `${window.location.origin}${location.pathname}` : '';
	
	// Function to copy the current URL to clipboard
	const copyToClipboard = () => {
		if (navigator.clipboard && window.isSecureContext) {
			navigator.clipboard.writeText(currentUrl).then(() => {
				toast.success('URL copied to clipboard!');
			});
		} else {
			// Fallback for older browsers
			const textArea = document.createElement("textarea");
			textArea.value = currentUrl;
			textArea.style.position = "fixed";
			document.body.appendChild(textArea);
			textArea.focus();
			textArea.select();
			try {
				document.execCommand('copy');
				toast.success('URL copied to clipboard!');
			} catch (err) {
				console.error('Failed to copy: ', err);
			}
			document.body.removeChild(textArea);
		}
	};

	// Social media share URLs
	const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
	const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(`Check out this course: ${Course.title}`)}`;
	const emailShareUrl = `mailto:?subject=${encodeURIComponent(`Check out this course: ${Course.title}`)}&body=${encodeURIComponent(`I thought you might be interested in this course: ${currentUrl}`)}`;
	const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`Check out this course: ${Course.title} ${currentUrl}`)}`;

	// Function to open share URLs in a new window
	// const openShareWindow = (url) => {
	// 	window.open(url, '_blank', 'width=600,height=400');
	// };

	const openShareWindow = (url) => {
		window.open(url, '_blank');
	};

	return (
		<div className="text-white max-w-[400px] w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(134,182,255,0.3)]">
			<div className="rounded-2xl h-full w-full bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 p-4 md:p-4 shadow-lg flex flex-col items-center">
				<img
					src={Course.imgSrc}
					alt={Course.title}
					className="rounded-xl w-full h-40 object-cover mb-4"
				/>
				<div className="w-full flex items-center justify-between mb-2 px-3">
					<div className="flex items-center gap-2">
						<div className="text-2xl font-bold">${Course.price}</div>
						<div className="text-dark-40 line-through text-sm opacity-70">$675</div>
					</div>
					<div className="bg-white text-dark-100 text-xs font-bold px-3 py-1 rounded-full">56% OFF</div>
				</div>
				<div className="px-3 w-full text-left text-xs text-red-500 font-medium mb-4 flex items-center gap-2 border-b pb-4 border-gray-700">
					<svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="inline-block"><path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/></svg>
					6 seats available at this price!
				</div>
				{/* <div className="px-3 w-full flex items-center justify-between text-sm mb-4">
					<div className="flex items-center gap-1 text-white/80">
						<IconUsers size={16} className="!text-white" />
						<span>Students Enrolled</span>
					</div>
					<span className="font-medium">69,419,618</span>
				</div> */}
				<div className="px-3 w-full flex items-center justify-between text-sm mb-6">
					<div className="flex items-center gap-2 text-white/80">
						<IconLanguage size={16} className="!text-white" />
						<span>Language</span>
					</div>
					<span className="font-medium">English</span>
				</div>
				<div className="px-3 w-full flex flex-col gap-3 border-b pb-5 border-gray-700">
					<Link to={`/order/${Course._id}`} prefetch="intent"><Button text="Buy Now" size="small" customclassName="w-full" /></Link>
					{/* <button className="overflow-hidden bg-white/10 border border-white/10 text-white py-3 2xl:py-4 px-5 2xl:px-7 rounded-full font-semibold text-xs 2xl:!text-[14px] transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
						Add to Cart
					</button> */}
				</div>
				<div className="w-full pt-4 mt-2 px-3">
					<div className="text-white/70 text-sm mb-2">Share this course:</div>
					<div className="flex items-center gap-3">
						<button 
							onClick={copyToClipboard}
							className="bg-white/10 py-2 px-4 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						>
							<IconCopy size={16} />
							Copy link
						</button>
						<button 
							onClick={() => openShareWindow(facebookShareUrl)}
							className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						>
							<IconBrandFacebookFilled size={16} />
						</button>
						<button 
							onClick={() => openShareWindow(twitterShareUrl)}
							className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						>
							<IconBrandXFilled size={16} />
						</button>
						<button 
							onClick={() => window.location.href = emailShareUrl}
							className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						>
							<IconMailFilled size={16} />
						</button>
						<button 
							onClick={() => openShareWindow(whatsappShareUrl)}
							className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15"
						>
							<IconBrandWhatsappFilled size={16} />
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

const DetailSide = ({course_slug}) => {
	const lenis = useLenis();

	const courseIndex = CourseListData.findIndex(course => course.slug === course_slug)+1;
	// console.log(courseIndex);
	const [activeTab, setActiveTab] = useState('overview');
	const [openIndices, setOpenIndices] = useState([]);

	const toggleAccordion = (index) => {
		// Wait a bit for the content to render
		const timer = setTimeout(() => {
			restartLenis(lenis);
		}, 100);
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
		return () => clearTimeout(timer);
	};

	return <div>
		<div className="flex flex-col gap-[16px] md:gap-8 mb-24">
			<h1 className="uppercase heading-class sf-inter-heading text-3xl md:text-5xl font-bold leading-none md:leading-[56px]"
				style={headingShadowSecondStyle}
			>
			{courseIndex == 1 && (
				<>
					The LinkedIn personal<br/>branding masterclass
				</>
			)}
			{courseIndex == 2 && (
				<>
					Global Brand Trends<br/>Mini Course
				</>
			)}
			{courseIndex == 3 && (
				<>
					The Brand Playbook<br/>Course
				</>
			)}
			{courseIndex == 4 && (
				<>
					Sales Mastery<br/>E-Learning Module
				</>
			)}
			</h1>
			{courseIndex == 1 && (
				<>
					<div className="text-sm md:text-xl text-white/60 font-normal max-w-[40rem]">
						How to Increase Your Visibility and Grow Your Business through The LinkedIn Personal Branding Masterclass with Dr. Jerome Joseph
					</div>
				</>
			)}
			{courseIndex == 2 && (
				<>
					<div className="text-sm md:text-xl text-white/60 font-normal max-w-[40rem]">
						<p>Get Ready for your Brand to Perform!</p>
						<p>Filled with 20 powerful strategies and ideas this year and beyond!</p>
					</div>
				</>
			)}
			{courseIndex == 4 && (
				<>
					<div className="text-sm md:text-xl text-white/60 font-normal max-w-[40rem]">
						<p>Sales Mastery Blueprint: A Complete 360° System to Become a Top 1% Sales Performer</p>
					</div>
				</>
			)}
		</div>
		<div className="md:hidden mb-8">
			<CourseCard course_slug={course_slug} />
		</div>
		<div>
			<div className="flex flex-col overflow-x-auto hide-scrollbar mb-0">
				{['Overview'].map((tab) => (
					<div
						key={tab}
						className={`w-full text-start py-3 text-3xl font-bold uppercase whitespace-nowrap ${
							activeTab === tab.toLowerCase()
								? ''
								: ''
						}`}
						style={headingShadowSecondStyle}
					>
						{tab}
					</div>
				))}
			</div>
			<div className="pt-20">
				{activeTab === 'overview' && (
					<>
						{courseIndex == 1 && (
							<>
							<div className="mb-20">
									<div className="flex justify-between items-center mb-6">
										<h2 className="text-xl font-bold">Course Description</h2>
									</div>
									<p className="text-white/60">
										Build your Personal Brand to tap into a wider audience and generate more business for yourself, and your organisation on the LinkedIn platform. Join Dr. Jerome Joseph, ranked No. 2 Global Brand Guru (2020 & 2022), as he shares his insights from 30+ years of experience, in 41 countries with 1,000+ brands. In his 25 years of coaching, he noticed that when it comes to LinkedIn, his clients faced the following challenges
									</p>
							</div>
							</>
						)}
						{courseIndex == 2 && (
							<>
							<div className="mb-20">
									<div className="flex justify-between items-center mb-6">
										<h2 className="text-xl font-bold">Course Description</h2>
									</div>
								<p className="text-white/60">
									We have interviewed 100s of organisations and spent countless hours on research to give you some of the most important branding trends and developments. From brand strategy to brand communication, from powerful branded cultures to brand impacted technology, we have lined-up all the information you need to keep up with your competitors and stand out in your industry. Remember, trends mean nothing if you don’t use them to make what you do – and the world – better. So absorb these trends, take them to your team, share, discuss, argue and conspire.
								</p>
							</div>
							</>
						)}
						{courseIndex == 4 && (
							<>
							<div className="mb-20">
									<div className="flex justify-between items-center mb-6">
										<h2 className="text-xl font-bold">Course Description</h2>
									</div>
								<p className="text-white/60 mb-4">
									The Sales Mastery Blueprint is a complete, end-to-end system designed for anyone who wants to sell smarter, close faster, and build a powerful personal brand that attracts opportunities. Whether you&apos;re a beginner or an experienced professional, this course gives you a structured roadmap covering goal setting, lead generation, social selling, personal branding, negotiation, AIpowered sales, and long-term client loyalty.
								</p>
								<p className="text-white/60 mb-4">
									Built with real-world strategies, proven frameworks, and step-by-step execution plans, this program doesn&apos;t just teach you theory, it transforms the way you sell.
								</p>
								<p className="text-white/60">
									You&apos;ll walk away with a complete sales blueprint you can implement immediately to close more deals, build deeper client relationships, and position yourself as a top 1% performer in your industry.
								</p>
							</div>
							</>
						)}
						{courseIndex == 1 && (
							<>
								<div className="mb-20">
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">Challenges</h2>
										</div>
										<p className="text-white/60 mb-4">In his 25 years of coaching, he noticed that when it comes to LinkedIn, his clients faced the following challenges</p>
										<ul>
											{challenges.map((step, index) => (
												<li key={`list_tick_${index}`} className='text-md flex gap-3 mb-3'>
													<div>
														<div className='h-1.5 w-1.5 bg-white rounded-full mt-2'></div>
													</div>
													<div className=''>
														<span className='font-medium opacity-85 me-1'>{step.subject}</span>
														<span className='opacity-60'>{step.description}</span>
													</div>
												</li>
											))}
										</ul>
								</div>
							</>
						)}
						{courseIndex == 2 && (
							<>
								<div className="mb-20">
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">What You&apos;ll Learn</h2>
										</div>
										<ul>
											{whatYoullLearn.map((step, index) => (
												<li key={`list_tick_${index}`} className='text-md flex gap-3 mb-3'>
													<div>
														<div className='h-1.5 w-1.5 bg-white rounded-full mt-2'></div>
													</div>
													<div className='flex flex-col gap-1'>
														<span className='font-medium opacity-85 me-1'>{step.subject}: </span>
														<span className='opacity-60'>{step.description}</span>
													</div>
												</li>
											))}
										</ul>
								</div>
							</>
						)}
						{courseIndex == 4 && (
							<>
								<div className="mb-20">
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">What You&apos;ll Learn</h2>
										</div>
										<ul>
											{whatYoullLearn2.map((step, index) => (
												<li key={`list_tick2_${index}`} className='text-md flex gap-3 mb-3'>
													<div>
														<div className='h-1.5 w-1.5 bg-white rounded-full mt-2'></div>
													</div>
													<div className='flex flex-col gap-1'>
														<span className='font-medium opacity-85 me-1'>{step.subject}</span>
														{/* <span className='opacity-60'>{step.description}</span> */}
													</div>
												</li>
											))}
										</ul>
								</div>
							</>
						)}
						{courseIndex == 3 && (
							<>
								<div className="mb-20">
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">Put your hand up if you are facing the following challenges.</h2>
										</div>
										<p className="text-white/60 mb-4">Imagine if you can have a programme that provides you with strategies and ideas to help you solve these challenges. Today you can! Get The Brand Playbook Course, all our Templates and Our Signature Book at our Launch Price!</p>
										<ul>
											{challenges2.map((step, index) => (
												<li key={`list1_tick_${index}`} className='text-md flex gap-3 mb-3'>
													<div>
														<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
													</div>
													<div className=''>
														<span className='opacity-60'>{step.item}</span>
													</div>
												</li>
											))}
										</ul>
								</div>
							</>
						)}
						{courseIndex == 1 && (
							<>
								<div className="mb-20">
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">Raise your hand if this is what you&apos;ve been looking for!</h2>
										</div>
										<ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
											{Lookingfor.map((item, i) => (
												<li key={`list_tick_${i}`} className={`text-md flex gap-1.5`} >
													<div>
														<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
													</div>
													<span className='text-white/60 me-1'>{item}</span>
												</li>
											))}
										</ul>
								</div>
							</>
						)}
						<div className="mb-20">
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">This course includes:</h2>
								</div>
								{(courseIndex == 1 || courseIndex == 2 || courseIndex == 3) && (
									<ul className="flex flex-col gap-3 text-white/60">
										<li className="flex gap-2 items-center">
											<IconClockHour3 size={20} className="text-[#A6B2EB]" />
											Lifetime access and future updates
										</li>
										<li className="flex gap-2 items-center">
											<IconFileDescription size={20} className="text-[#A6B2EB]" />
											Free exercises file & downloadable resources
										</li>
										<li className="flex gap-2 items-center">
											<IconDeviceDesktop size={20} className="text-[#A6B2EB]" />
											Access on mobile , tablet and TV
										</li>
										<li className="flex gap-2 items-center">
											<IconBrandParsinta size={20} className="text-[#A6B2EB]" />
											100% online course
										</li>   
									</ul>
								)}
								{courseIndex == 4 && (
									<ul className="flex flex-col gap-3 text-white/60">
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											10 chapters and 38 structured, easy-to-follow in-depth video modules.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Downloadable PDF playbooks.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Ready-to-use templates & scripts.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Worksheets, checklists & action plans.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											A complete 30-day sales mastery program.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Real-world examples, case studies & frameworks.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Lifetime access and future updates.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Mobile & desktop friendly learning.
										</li>
										<li className="flex gap-2 items-center">
											<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
											Certificate of Completion.
										</li>
									</ul>
								)}
						</div>
						<div>
						{courseIndex == 1 && 
							<>
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Syllabus</h2>
								</div>
								<p className="text-white/60 mb-6">8 sections • 8 lectures • 2h 44m total length</p>
								<div>
									{CoursesData1.map((item, i)=>(
										<div key={`coursesdata_${i}`} className={`p-4 md:p-6 px-4 border-gray-700 border-b border-l border-r ${i == 0 ? 'border-t rounded-t-xl':''} ${i == CoursesData1.length - 1 ? 'rounded-b-xl':''}`}>
											<button
												onClick={()=>toggleAccordion(`coursesdata_${i}`)}
												className="w-full text-left flex justify-between items-center"
											>
												<div className="flex gap-3">
													<IconChevronDown className={`min-w-7 max-w-7 text-white transition-transform duration-300 ${openIndices.includes(`coursesdata_${i}`) ? "rotate-180" : "rotate-0"}`} />
													<p className="font-semibold">{item.module}</p>
												</div>
												<p className="text-white/60 text-end min-w-[70px]">{item.time}</p>
											</button>
											<div
												className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openIndices.includes(`coursesdata_${i}`) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
											>
												<div className="overflow-hidden">
													{item?.synopsis && (
														<div 
															dangerouslySetInnerHTML={{ __html: item.synopsis }}
														/>
													)}
												</div>
											</div>
										</div>
									))}
								</div>
							</>
						}
						{courseIndex == 2 && 
							<>
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Syllabus</h2>
								</div>
								<p className="text-white/60 mb-6">22 sections • 22 lectures • 2h 44m total length</p>
								<div>
									{CoursesData2.map((item, i)=>(
										<div key={`coursesdata_${i}`} className={`p-4 md:p-6 px-4 border-gray-700 border-b border-l border-r ${i == 0 ? 'border-t rounded-t-xl':''} ${i == CoursesData2.length - 1 ? 'rounded-b-xl':''}`}>
											<button
												onClick={()=>toggleAccordion(`coursesdata_${i}`)}
												className="w-full text-left flex justify-between items-center"
											>
												<div className="flex gap-3">
													<IconChevronDown className={`min-w-7 max-w-7 text-white transition-transform duration-300 ${openIndices.includes(`coursesdata_${i}`) ? "rotate-180" : "rotate-0"}`} />
													<p className="font-semibold">{item.module}</p>
												</div>
												<p className="text-white/60 text-end min-w-[70px]">{item.time}</p>
											</button>
											<div
												className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openIndices.includes(`coursesdata_${i}`) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
											>
												<div className="overflow-hidden">
													{item?.synopsis && (
														<div 
															dangerouslySetInnerHTML={{ __html: item.synopsis }}
														/>
													)}
												</div>
											</div>
										</div>
									))}
								</div>
							</>
						}
						{courseIndex == 3 && 
							<>
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Syllabus</h2>
								</div>
								<p className="text-white/60 mb-6">90 sections • 22 lectures • 2h 44m total length</p>
								<div>
									{CoursesData3.map((item, i)=>(
										<div key={`coursesdata_${i}`} className={`p-4 md:p-6 px-4 border-gray-700 border-b border-l border-r ${i == 0 ? 'border-t rounded-t-xl':''} ${i == CoursesData3.length - 1 ? 'rounded-b-xl':''}`}>
											<button
												onClick={()=>toggleAccordion(`coursesdata_${i}`)}
												className="w-full text-left flex justify-between items-center"
											>
												<div className="flex gap-3">
													<IconChevronDown className={`min-w-7 max-w-7 text-white transition-transform duration-300 ${openIndices.includes(`coursesdata_${i}`) ? "rotate-180" : "rotate-0"}`} />
													<p className="font-semibold">{item.module}</p>
												</div>
												<p className="text-white/60 text-end min-w-[70px]">{item.time}</p>
											</button>
											<div
												className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openIndices.includes(`coursesdata_${i}`) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
											>
												<div className="overflow-hidden">
													{item?.synopsis && (
														<div 
															dangerouslySetInnerHTML={{ __html: item.synopsis }}
														/>
													)}
												</div>
											</div>
										</div>
									))}
								</div>
							</>
						}
						{courseIndex == 4 &&
							<>
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Syllabus</h2>
								</div>
								<p className="text-white/60 mb-6">10 chapters • 42 lectures • 2h 44m total length</p>
								<div>
									{CoursesData4.map((item, i)=>(
										<div key={`coursesdata_${i}`} className={`p-4 md:p-6 px-4 border-gray-700 border-b border-l border-r ${i == 0 ? 'border-t rounded-t-xl':''} ${i == CoursesData1.length - 1 ? 'rounded-b-xl':''}`}>
											<button
												onClick={()=>toggleAccordion(`coursesdata_${i}`)}
												className="w-full text-left flex justify-between items-center"
											>
												<div className="flex gap-3">
													<IconChevronDown className={`min-w-7 max-w-7 text-white transition-transform duration-300 ${openIndices.includes(`coursesdata_${i}`) ? "rotate-180" : "rotate-0"}`} />
													<p className="font-semibold">{item.module}</p>
												</div>
												<p className="text-white/60 text-end min-w-[70px]">{item.time}</p>
											</button>
											<div
												className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openIndices.includes(`coursesdata_${i}`) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
											>
												<div className="overflow-hidden">
													{item?.synopsis && (
														<div 
															dangerouslySetInnerHTML={{ __html: item.synopsis }}
														/>
													)}
												</div>
											</div>
										</div>
									))}
								</div>
							</>
						}
						</div>
					</>
				)}
			</div>
		</div>
	</div>
}

const challenges = [
	{
		subject: "Challenge # 1:",
		description: "A lack of a clear personal brand positioning on LinkedIn"
	},
	{
		subject: "Challenge # 2:",
		description: "A poorly filled up profile which is not worthy of your leads or audiences"
	},
	{
		subject: "Challenge # 3:",
		description: "Lack of know-how on how to utilise LinkedIn as a strategic advantage to climbing the corporate ladder or growing your leads"
	},
	{
		subject: "Challenge # 4:",
		description: "Incorrect usage of the platform and a lack of understanding on how to use LinkedIn as a business tool"
	},
	{
		subject: "Challenge # 5:",
		description: "Not understanding the best practices when it comes to using the platform"
	},
]

const challenges2 = [
	{
		item: "We need to build a brand that can get us more business and sales.",
	},
	{
		item: "We need ideas and strategies that we can use against our competition.",
	},
	{
		item: "We are overwhelmed by the thought of Branding.",
	},
	{
		item: "We need to Win and Stand Out in our cluttered marketplace.",
	},
	{
		item: "Our team is lacking ideas to get started when it comes to Brand Building.",
	},
	{
		item: "We need a powerful resource that can help the marketing team get started.",
	},
]


const whatYoullLearn = [
	{
		subject: "Developing Technologies are Changing the Game" ,
		description: "The world is changing and so are brands. Digital Transformation and the impact of Social Media is reshaping how marketers work everyday."
	},
	{
		subject: "Customer Relationship is More Important than Ever Before" ,
		description: "Customers are connected and have the world at their fingertips. If a brand fails to pique their interest or continue to earn their loyalty, they can dismiss it with a click and move on."
	},
	{
		subject: "Branding is not just External, it has to be Internal" ,
		description: "Branding is proven to be a key strategy in winning in the marketplace. However it is not just what you do on the outside but also how you create a branded culture from within."
	},
]

const whatYoullLearn2 = [
	{
		subject: "Set clear sales goals using frameworks that actually work.",
	},
	{
		subject: "Build a personal brand that attracts inbound opportunities.",
	},
	{
		subject: "Master visibility through content, social selling & offline systems.",
	},
	{
		subject: "Create a complete lead generation engine with 20+ proven strategies.",
	},
	{
		subject: "Close more deals using psychology, objection-handling & negotiation.",
	},
	{
		subject: "Track key revenue metrics and build a data-driven sales system.",
	},
	{
		subject: "Use AI tools to speed up content, scoring, forecasting & follow-ups.",
	},
	{
		subject: "Build long-term client loyalty and increase customer lifetime value.",
	},
	{
		subject: "Follow a structured 30-day action plan to implement everything.",
	},
	{
		subject: "Become a more confident, consistent, high-performing sales professional.",
	},
]

const Lookingfor = [
	"A proven formula to help you Increase your visibility in LinkedIn!",
	"A strategy that helps you Create a powerful profile that positions your personal brand and attracts prospects to you",
	"A Strategic approach to building your network",
	"High level content and best practices to help you Position your personal brand to engage your stakeholders",
	"Learn how to Build powerful communities that you can leverage on your network and loyalty",
	"Learn how to use the paid version of LinkedIn such as Sales Navigator that allow you to Acquire new leads and build a powerful network.",
	"If you've raised your hand to any of these, join the LinkedIn Personal Branding Masterclass to Increase your Visibility and Grow Your Business NOW!"
]

const CoursesData1 = [
	{
		module: "Module 1: Welcome to the LinkedIn Personal Branding Masterclass",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>What is your strategy today? What could you be missing out on? In this module, you will meet Jordan and find out what he needs to change to realise that he is the CEO of his OWN brand. Don't make the same mistakes he did!</p>",
		time: "17 min",
	},
	{
		module: "Module 2: Intro to Turn Me On LinkedIn Approach Model",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>In this module, you will find out how to TURN ON your PERSONAL BRAND in LinkedIn. Here, we introduce you to the Turn Me On LinkedIn Approach Model and how it can significantly make your LinkedIn journey easier. You will also learn what the 5Cs are and how it can pave the path to a successful Personal Brand on LinkedIn.</p>",
		time: "7 min",
	},
	{
		module: "Module 3: Create",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>\"Use your LinkedIn to tell Your Story.\" The first thing that you need to do is to Create- the foundation of every successful strategy in LinkedIn. In this module, you will learn how to create the Look, Language and the Love EFFECTIVELY!</p>",
		time: "24 min",
	},
	{
		module: "Module 4: Connect",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>In this module, you will learn how to make the connections, keep the connections and grow the connections. Connect with prospects and sustain the relationship with a few simple, habitual steps.</p>",
		time: "27 min",
	},
	{
		module: "Module 5: Content",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>We all know that CONTENT is KING, but what content can propel your personal brand in the LinkedIn space? What content are most relevant to LinkedIn's audiences? How do you begin and launch your content?</p>",
		time: "43 min",
	},
	{
		module: "Module 6: Community",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>Collaboration is just one of the THREE things that you need to do to make the LinkedIn community work to your advantage. In this module, you will learn about the difference of the three and how to make each of it work for your personal brand.</p>",
		time: "22 min",
	},
	{
		module: "Module 7: Catch",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Why invest in paid features of LinkedIn? Find out how to use these features to gain advantage over your competitors. In this module, you will learn that spending for these added features can benefit you in many ways.</p>",
		time: "18 min",
	},
	{
		module: "Module 8: Conclusion to the Course",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'><span class='font-semibold text-white'>Synopsis: </span>Congratulations! You are almost done! Are you ready to apply your learnings on LinkedIn? Here are some key points to remember when building and launching your Personal Brand!</p>",
		time: "6 min",
	},
]

const CoursesData2 = [
	{
		module: "Introduction to the Global Brand Trends Mini Course",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>In this module, we will introduce to you our Brand Storming Map to use with you as you journey in the course. The Brand Storming maps will help you look at these key trends through a critical lens, giving you a platform to brandstorm how the trends will fit with you and your brand.</p>",
		time: "5 min",
	},
	{
		module: "Trend 1: The Rise of Personalisation",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Your audiences are looking for a personalised experience.</p><p class='pt-2 px-2 text-white/60 text-sm'>Boostify conducted research and found that 90% of consumers report positively towards Brands who treat them as individuals, but only 20% feel there are any Brands that understand and care about them. If your customers can relate to your Brand in a more personalised way, they are more likely to trust it and hence, interact with your Brand.</p>",
		time: "4 min",
	},
	{
		module: "Trend 2: Press Play - Why the Future is Video",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Social platforms are constantly churning out new video formats to improve engagement across their sites and apps, which could yield new opportunities for Brands. Cisco Systems projects video will comprise 82% of consumer internet traffic in the U.S. in just a few years. Learn how you can incorporate Video for your Brand.</p>",
		time: "3 min",
	},
	{
		module: "Trend 3: Marketing Automation is a MUST",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Marketing Automation helps you to maintain a consistent schedule of contact with your customer base. This strengthens your Brand presence across your platforms while consuming lesser resources.</p><p class='pt-2 px-2 text-white/60 text-sm'>Marketing Automation tools help companies to be efficient with their marketing resources due to its low maintenance requirement.</p><p class='pt-2 px-2 text-white/60 text-sm'>However, more than just automating marketing efforts, these tools also help companies to analyse and forecast customer behaviours so that companies can get better at generating relevant and engaging content to them without being too obtrusive.</p>",
		time: "3 min",
	},
	{
		module: "Trend 4: Content Marketing is Crucial",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Content marketing today is crucial for any brand. Content marketing revolves around the creation, publication, and distribution of content across key channels to a target audience in order to bring new traffic (and therefore new customers) to your business.</p><p class='pt-2 px-2 text-white/60 text-sm'>As one of the most effective methods of growing audience engagement, developing your brand presence, and driving sales, content marketing is a mission-critical growth method for most businesses.</p>",
		time: "6 min",
	},
	{
		module: "Trend 5: The Power of Branded Movements",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Today, the success of your brand is no longer measured by your product, service, or how much money you are willing to pump into your next marketing campaign. The adage that the 'customer is king' hasn't changed.</p><p class='pt-2 px-2 text-white/60 text-sm'>But the world has.</p><p class='pt-2 px-2 text-white/60 text-sm'>Environmental issues, social upheaval, game-changing new technologies, and turbulent global markets are changing the way consumers think, act and behave.</p><p class='pt-2 px-2 text-white/60 text-sm'>Not only are customers highly-connected, smarter, and more aware of social issues plaguing the world, they are scrutinizing businesses like never before. With the rise of social movements over the past 2-3 years, notably Me Too, Black Lives Matter and now the Climate Change movements which have shaped consumer perception on Brands.</p><p class='pt-2 px-2 text-white/60 text-sm'>The important question is: Can brands keep up?</p>",
		time: "5 min",
	},
	{
		module: "Trend 6: The Coming of the Phigital Generation",
		synopsis: `<p class='pt-2 px-2 text-white/60 text-sm'>"Phigital" literally is defined as Physical + Digital. It is an interactive and engaging means of building and enhancing customer experience. Technology has been constantly blurring the boundaries between physical and digital worlds, and the generation Z is hooked to this phigital world that is a combination of the physical as well as the digital experiences providing the customer with blended experience.</p><p class='pt-2 px-2 text-white/60 text-sm'>Striking a balance between digital and physical customer experiences is the key to successful Brand building.</p><p class='pt-2 px-2 text-white/60 text-sm'>This is what makes "Phigital" experiences such an integral part of modern Branding strategies.</p>`,
		time: "4 min",
	},
	{
		module: "Trend 7: Online Communities are not just for Big Brands",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Online communities are not just for big brands. Every company wants to be customer-centric.</p><p class='pt-2 px-2 text-white/60 text-sm'>From emerging start-ups to established conglomerates, Brands of all sizes now recognise that getting closer to customers is key to long-term business success. Various types of online communities have now become an essential tool to harness customer feedback and insights.</p><p class='pt-2 px-2 text-white/60 text-sm'>In the last decade, online communities have taken over the business world. The online community market is now approaching $1 billion in value, and it is a space that is projected to continue to grow.</p>",
		time: "7 min",
	},
	{
		module: "Trend 8: Brand Trust is more important than ever",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Today's consumers have more options than ever when it comes to choosing a cluttered marketplace of products and services. In such a fiercely competitive environment, brand trust has become an important competitive differentiator. Brands need to do a better job at winning a consumer's trust in the era where data breaches to fake news to corporate failures are all too common. Increasingly the issues of trust and transparency are ruling the headlines more often than not. Brands must do better at treating customers as individuals focusing on building trust and relationships with them.</p>",
		time: "4 min",
	},
	{
		module: "Trend 9: The Art of Staging a Branded Experience",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Branded Experience gives customers in-depth experiences with products, environments, staff, communications and other Brand touchpoints in order to give them enough information to make the purchase decision.</p><p class='pt-2 px-2 text-white/60 text-sm'>A Branded experience provides intimate, engaging and unique customer experiences or interactions with the Brand.</p><p class='pt-2 px-2 text-white/60 text-sm'>As a driver for the future, what are you doing to Stage a Branded Experience for your customers?</p>",
		time: "5 min",
	},
	{
		module: "Trend 10: Having a Responsive Brand Identity",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>With shrinking screen sizes and new channels for advertising, something about branding is becoming increasingly apparent to business owners: logos are no longer \"one size fits all.\"</p><p class='pt-2 px-2 text-white/60 text-sm'>Responsive identity are shape-shifting elements of the brand that change in size, complexity or even color to accommodate and adapt to wherever they are placed.</p>",
		time: "3 min",
	},
	{
		module: "Trend 11: Employee Advocacy is the New Sales Engine",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Are you using your staff strategically to advocate and market your Brand? Amplifying your Brand through your employees can dramatically boost visibility, potentially capturing the attention of many new prospective customers. When you have an employee advocacy program in place, employees are often encouraged to share content that will appeal to the types of people or organisations you seek to do. Imagine the potential reach and influence that your employees can have with their social networks for your brand.</p>",
		time: "6 min",
	},
	{
		module: "Trend 12: Brand Consistency",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Consistent Branding across all platforms has been shown to increase revenue by up to 23% where organisations have shown a greater focus on Brand consistency and compliance across their touchpoints.</p><p class='pt-2 px-2 text-white/60 text-sm'>There has been increased adoption of Brand manuals and Brand education to help teams be compliant with their business' latest style guidelines and on top of their Brand identity.</p><p class='pt-2 px-2 text-white/60 text-sm'>Brands will also start to see that consistency is not just visual elements but also verbal and vocal elements. Meaning not just how the Brand looks but what it says and how it says it across its touchpoints.</p>",
		time: "4 min",
	},
	{
		module: "Trend 13: B2B Brands Investing in Brand Building",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Many B2B organisations have recently realised the effectiveness of brand building. It has been observed that the way people interact with B2B brands are incredibly similar to how they engage with B2C brands. Most B2B organisations do not realise how essential building long-term Brand awareness is for B2B companies as growing sales usually depends on successfully building relationships and customer loyalty.</p>",
		time: "4 min",
	},
	{
		module: "Trend 14: The Decline of Online Reviews",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Online reviews are less trustworthy than we think which makes customers extremely sceptical. The rise of fake reviews and mindless keyboard warriors have shaken the core of online trust. The only way around this is to ensure your Brand has authentic reviews that can be shared strategically. Every review needs to show to your customers that they can trust you.</p>",
		time: "3 min",
	},
	{
		module: "Trend 15: The Rise of Minimalism",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>In recent years, everybody has been trying to remove clutter from their day-to-day lives a la Marie Kondo. This shows that Minimalism has taken over the globe in many areas. The movement seems to have caught up even in the business industry as many companies started stripping down their Branding to the simplest possible form. Have a look to see if Minimalism is an approach your brand can take.</p>",
		time: "3 min",
	},
	{
		module: "Trend 16: The Importance of Focused Targeting",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Focused Targeting is a strategy that targets very defined and specific segments of your markets.</p><p class='pt-2 px-2 text-white/60 text-sm'>Identifying and gaining the loyalty of your target audience is the necessary means of reaching your Brand objectives.</p><p class='pt-2 px-2 text-white/60 text-sm'>Knowing your target market inside and out will help provide information that is needed to achieve your Brand marketing goals and provide you with a focused approach to Branding.</p>",
		time: "3 min",
	},
	{
		module: "Trend 17: The Importance of Brand Storytelling",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Storytelling is one of the most powerful ways to breathe life into your brand and is also one of the main components of a solid content marketing approach. Storytelling, when done right, will pull a consumer into the world of a brand to see a different perspective, showing them the bigger picture. The story is an invitation for someone to participate in something bigger than themselves, something they believe in and something they can relate to.</p>",
		time: "4 min",
	},
	{
		module: "Trend 18: Branded Leaders",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>What do Steve Jobs, Michael Dell and Richard Branson have in common? They are leaders who have built a strong personal brand for themselves that ties in with that of their organisation. The premise is that leaders' behaviours will have an impact on the behaviours of everyone within the organisation, which in turn has an impact on customers' perceptions and experience... and, ultimately, the success and growth of the organisational brand.</p>",
		time: "3 min",
	},
	{
		module: "Trend 19: Creativity will Cut Clutter",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Creativity simply allows a message to be remembered, which can lead to higher brand recognition and sales. Creativity is not just about inventing things. It is also about looking at new ways or tackling problems/needs in a manner that no one else has considered.</p>",
		time: "4 min",
	},
	{
		module: "Trend 20: Creating Branded Cultures Drives Performance Inside and Outside",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>A research by PWC on customer experience indicated, 46% of customers will leave the Brand if employees are unknowledgeable about the brand and close to 65% of customers will do the same if they encounter a bad employee attitude.</p><p class='pt-2 px-2 text-white/60 text-sm'>Employees are extremely important in lifting your Brand. You will need to work on building a solid foundation for employee engagement that is driven by what your brand stands for. Achieving a high level of internal brand engagement, will drive brand performance outside.</p>",
		time: "4 min",
	},
	{
		module: "Congrats! Here's what's next...",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>To find out more information about what we do, please click the links below:</p><p class='pt-2 px-2 text-white/60 text-sm'>To connect with our CEO Dr. Jerome Joseph: www.jeromejoseph.com</p><p class='pt-2 px-2 text-white/60 text-sm'>We will be creating a lot more courses for you. Stay tuned for our programs in Personal Branding, Brand Mastery & Internal Branding</p>",
		time: "2 min",
	},
]

const CoursesData3 = [
	{
		module: "Play 1: Use Time as a Differentiator",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about using Time as an advantage over your competition. Time can be a very strong strategy to position your brand effectively in the marketplace. In this module, we will look at several key ways to use Time as a differentiator.</p>",
		time: "3 min",
	},
	{
		module: "Play 2: Create a Distinctive Logo",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss about a very cluttered marketplace and how visually speaking, a brand needs to rise above that clutter. One of the ways to rise above the clutter is to create a very distinctive logo. In this lesson, we take a look at brands that have used this tactic very well and enumerate the benefits of creating a distinctive logo.</p>",
		time: "2 min",
	},
	{
		module: "Play 3: Push Yourself to be Better (and make sure people know it!)",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about pushing your brand to excel than the rest in the marketplace. But more than that, prospects and customers need to know. In this lesson, we share ways for brands to let their audience know that their brand is the best option out there.</p>",
		time: "3 min",
	},
	{
		module: "Play 4: Use your Product's Country of Origin to Your Advantage",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about how to use your brand's geography origin to boost brand reputation. Certain countries are known fondly for something. When you know what your country of origin stands for, you can leverage on its reputation to create a similar positive perception of your brand.</p>",
		time: "4 min",
	},
	{
		module: "Play 5: Be the Underdog",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>What's so great about being an underdog? In this module, we talk about why being an underdog does not necessarily mean you are the loser. We share in this module tips on how having the underdog status can be used as an advantage when done right.</p>",
		time: "2 min",
	},
	{
		module: "Play 6: Be Shocking or Unusual",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we share why doing something shocking or unusual can get a brand the attention that it needs. With this strategy, brands will stand out and be memorable. In this lesson, we take a look back at famous examples of brands being shocking or unusual.</p>",
		time: "3 min",
	},
	{
		module: "Play 7: Own Your Category",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss what it means to own a category and some tips on how to do it. This strategy aims to help businesses with wallet share and top-of-mind perception. We take a look at brands that have used this strategy as a learning model.</p>",
		time: "2 min",
	},
	{
		module: "Play 8: Create Your Very Own Category",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In the previous module in Play 7, we discussed about owning a category. This time in this module, we take a look at how you can create your own category. This is especially useful in a crowded marketplace. In this lesson, we look at the benefits of creating your own category as well as brands that have used this play to pave the way for new things.</p>",
		time: "3 min",
	},
	{
		module: "Play 9: Tell Your Unique Brand Story",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Storytelling is a powerful tool to bond with your customers. In this module, we discuss how Storytelling can help you build a relationship with your audience. You will learn about some of the best brand storytellers in the market and how they used their stories to resonate with their audiences.</p>",
		time: "2 min",
	},
	{
		module: "Play 10: Humanise Your Corporate Brand with Your Founder or Leader's Personal Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about great leadership and how a leader's personality can also \"rub-off\" on the corporate brand. We'll take a look at some of the most charismatic leaders out there to give you an idea on how to do it. Moreover, we also consider the downsides to this tactic.</p>",
		time: "2 min",
	},
	{
		module: "Play 11: Use History to Define Your Brand's Future",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Does your brand have a painful past? Forget about it and move on. Or should you? In this module, we discuss how your past can guide your future. It means, your past can be a valuable set of information to help you decide your future. In addition, you can turn any negative history into a positive future for your brand. In this lesson, you will learn the benefits of resilience in your brand story.</p>",
		time: "3 min",
	},
	{
		module: "Play 12: Own an Everlasting Idea",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss finding an everlasting idea. An everlasting idea is something that transcends time, something that will never go out of style. In your case, you will need to think about your customers and market's needs when brainstorming about your everlasting idea. In this lesson, we look at ideas of everlasting ideas and their benefits to a brand.</p>",
		time: "2 min",
	},
	{
		module: "Play 13: Break the Traditional Rules and Be Disruptive",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>What does it mean to be disruptive in the market? In this module, we explore how organisations can create opportunities to be disruptive in the market. We also analyse what makes a disruptive idea by looking at the ingredients and examples of brands who have been disruptive.</p>",
		time: "2 min",
	},
	{
		module: "Play 14: Stop Cutting Corners & Put Your Customers First",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss about the dangers of cutting corners and how this can make or break your brand. Your customers should always be the highest priority and when you put them first, you will be rewarded with their loyalty. We look at examples of brands who instead of corners, raised their game and improved their services.</p>",
		time: "2 min",
	},
	{
		module: "Play 15: Find a Solution to a Global Problem",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss solving global problems to help imprint your brand in the market. However, brands should be made aware that a problem that is of a global scale can take time. We analyse a particular industry and how it continuously seeks to solve global problems and how this benefits a brand to further understand this play.</p>",
		time: "1 min",
	},
	{
		module: "Play 16: Create a Real Buzz",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>How do you create buzz for your brand? Not just any buzz, but a relevant one. In this module, we discuss how brands can create buzz. The buzz or attention has to be selective as well and tie up to what your market needs. We'll take a look at some examples on how to create buzz as well as why this play works.</p>",
		time: "3 min",
	},
	{
		module: "Play 17: Change the Way Your Customers Buy",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we take a look at how technology helps buyers share experiences with a larger audience. As a result, your brand has to consider this as a part of the new buying process. In this lesson, In this lesson, we review the role of technology in tying up to consumer buying behaviour to create a new way in the buying process.</p>",
		time: "3 min",
	},
	{
		module: "Play 18: Make People Feel Better About Themselves and their World",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we tackle feelings, goals and aspirations of customers to help brands understand the connection between their brand and their attachment. A positive connection has to be made between the brand and customer to make the relationship last. In this lesson, we enumerate ideas on how to make customers feel better about themselves and associate this feeling with a brand.</p>",
		time: "2 min",
	},
	{
		module: "Play 19: Make People Feel Better About Themselves and their World",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Today, it's normal for communities to engage with brands that they favour. In this module, we explore building communities and how a partnership with them becomes a part of your brand ecosystem. We take a look at well-known communities to study how they've accomplised the task</p>",
		time: "3 min",
	},
	{
		module: "Play 20: Reinvent Your Customer Experience",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss customer experience as a deciding factor in choosing a brand as well as creating a relationship with your chosen market. Customer experience can be one of the deciding factors why customers choose a brand. We also analyse Uber and how it reinvented the simple ride-sharing service into a preferred way of transport.</p>",
		time: "3 min",
	},
	{
		module: "Play 21: Make your Product Feel More Personal",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we make true the saying \"how you want to be treated is how you should treat others.\" This is certainly true in branding, where we make our customers feel that they are the most important. In this module, we explore ways on how to make brands more personal to customers.</p>",
		time: "3 min",
	},
	{
		module: "Play 22: Link Your Brand to Special Occasions",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss how consumers can get sentimental about milestones in their lives and seasonal occasions, in that they establish an attachment to these. In certain ways, we look at how brands can use life events and seasons as anchors to connect with their audiences.</p>",
		time: "2 min",
	},
	{
		module: "Play 23: License Your Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss about brand licensing. Brands can create a partnership with other brands and issue licenses for it. In this lesson, we analyse the reasons why licensing your brand can help boost your brand image along the way.</p>",
		time: "2 min",
	},
	{
		module: "Play 24: Develop a Breakaway Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explain what a breakaway brand is and how it helps companies attract new customers. How is a breakaway brand developed? You'll find that brands need to stretch their creativity to build a breakaway brand. Moreover, we take a look at an example of a breakaway brand to analyse how they used the play.</p>",
		time: "2 min",
	},
	{
		module: "Play 25: Change Your Brand Name",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>What makes brands change their brand name? In this module, we discuss scenarios where brands decide to change brand names. In some instances, it's a critical change, so we analyse steps that brands need to do before proceeding with the change.</p>",
		time: "2 min",
	},
	{
		module: "Play 26: Use Symbolism",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about ideas on what symbols companies can use to depict their brand. Some famous companies have symbols to associate their brands to. In this lesson, we enumerate brands that have used symbols and why they were successful in it.</p>",
		time: "3 min",
	},
	{
		module: "Play 27: Create Something New",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>The market is always on the look out for that fresh idea. In this module, we explore new ideas that can be picked up by the market and help brands sell either their products or services. We also look at examples that demonstrated this tactic.</p>",
		time: "3 min",
	},
	{
		module: "Play 28: Have a Strong Brand Identification",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss identifying elements that can improve a brand's recall. Companies choose a specific element that is easily recognisable and identifiable with their brand. In this lesson, we answer the question on why brand identification is important and enumerate examples to explain this.</p>",
		time: "2 min",
	},
	{
		module: "Play 29: Establish that You are an Expert in What You Do",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>How can you become the go-to brand because of an expertise or specialty? In this module, we discuss ideas on how to establish that expertise or specialty that a brand wants to be known for. We also look at companies who have established themselves as experts in their field.</p>",
		time: "4 min",
	},
	{
		module: "Play 30: Use Ingredient Branding",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss attributes or characteristics that are metaphors for your brand image. These metaphors become essential components in a brand that enables them to be what they claim to be. We also cite examples and identify steps to demonstrate how the play is used successfully.</p>",
		time: "3 min",
	},
	{
		module: "Play 31: Target a Market Strategically to Create Your Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss about positioning your brand for a specific target market. In this case, you will need to understand the market you want to be in. In this lesson, we identify characteristics of a market and cite examples to analyse.</p>",
		time: "2 min",
	},
	{
		module: "Play 32: Offer VIP-Only Access",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we tackle using exclusivity as a strategy to get more people to view a brand in a certain way, usually a high-end product or service. A VIP-Only label gives off the impression that only certain and limited number of people can buy that product, hence, becoming more coveted. Moreover, we share some ideas on how VIP access can be done and enumerate examples and how they've used the tactic.</p>",
		time: "3 min",
	},
	{
		module: "Play 33: Reflect Your Company Values in Your Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about why and how organisations can project their values in their branding. Values are seen as positive endeavours that customers associate with your brand. What values can you show through branding? And what are the characteristics of good brand values? We answer all these questions in this module.</p>",
		time: "3 min",
	},
	{
		module: "Play 34: Take a Stand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Today, customers can be emotionally invested on a social issue. How can this affect your brand? In this module, we take a look at certain issues and companies that stood behind it and their effects on their brands.</p>",
		time: "3 min",
	},
	{
		module: "Play 35: Widen Your Reach",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we enumerate and discuss tips on how to expand your market. Widening your reach might be a fitting tactic especially when you are ready to offer your products and services to new markets. We also cite examples of brands that have used this strategy successfully.</p>",
		time: "3 min",
	},
	{
		module: "Play 36: Engage All Senses",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about the 5 senses and its essential role in creating a brand experience. There are countless ways you can engage your customers' senses to your brand's advantage. In this lesson, we name a few ideas that you can immediately use to improve customer experience for yoour brand.</p>",
		time: "5 min",
	},
	{
		module: "Play 37: Use a Famous Face",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss the pros and cons of having a famous personality endorse your brand. Endorsements can boost your brand image but your choice will be very crucial. In this lesson, we name famous faces endorsing brands and that have done this successfully.</p>",
		time: "3 min",
	},
	{
		module: "Play 38: Promote Simplicity & Purity",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>There is a way to use simplicity and purity in your brand. In this module, we look at scenarios on when purity and simplicity has worked well for a brand. Moreover, we identify reasons on when you can use this play.</p>",
		time: "3 min",
	},
	{
		module: "Play 39: Unleash the Power of Emotions",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Emotions are so powerful. So much so that it helps buyers decide on what to buy. In this module, we discuss how brands can capitalise on emotions to connect with their target audiences. In this lesson, we share how you can create a branding strategy that focuses on customers' emotions.</p>",
		time: "3 min",
	},
	{
		module: "Play 40: Have Great Aesthetics & Design",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Aesthetics and design is part and parcel of a brand. In this module, we talk about how aesthetics and design can help customers gravitate towards your brand. Whether it's a product or a physical location, design should always be carefully planned.</p>",
		time: "2 min",
	},
	{
		module: "Play 41: Optimise Social Media Posts",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explore the world of social media and what you should do to maintain that online connection with your customers. Today, it's advisable to have online presence to increase brand recognition. In this lesson, we explore the world of social media to heighten your advantage with your customers. We analyse Starbucks as a successful social media user to help us learn this tactic.</p>",
		time: "3 min",
	},
	{
		module: "Play 42: Create a Unique Buying Experience",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we take you through examples of brands that gave one-of-a-kind experiences for their customers. We also discuss why creating a different experience for customers helps brands.</p>",
		time: "3 min",
	},
	{
		module: "Play 43: Treat Your Customers Better than Anyone",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we tackle the importance of your step by step engagement with your customers. Are you treating them better than your competitors? Knowing this makes the difference on how you can design how your customers are treated. In this lesson, we explore ideas on how to create a better experience for your customers.</p>",
		time: "3 min",
	},
	{
		module: "Play 44: Share Your Success Stories",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Success stories make great marketing tool. In this module, we discuss how your customers' stories help shape your brand as a winning ally that everyone would want to be associated with. In this lesson, we enumerate ideas where you can derive stories from and share them with your audience.</p>",
		time: "4 min",
	},
	{
		module: "Play 45: Keep Moving Forward During Adversity",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Given that markets are vulnerable in this time of pandemic, this module couldn't be more timely. In this module, we discuss about what companies can do to help rise above adversity, like how things are now. It is imperative that certain actions be taken by companies in these times, and that is to move forward. Moreover, in this lesson, we enumerate ways on how you can move forward and at the same time take a look at how pricing is affected in times of difficult situations.</p>",
		time: "4 min",
	},
	{
		module: "Play 46: Have a Brand Plan (create a brand roadmap)",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss what goes into a brand plan and why these elements matter. A brand plan is essential in that it becomes your map that gives you direction and purpose. In this lesson, we enumerate and explain these elements to help build a brand map.</p>",
		time: "3 min",
	},
	{
		module: "Play 47: Use Professional Online Networks",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about the need for brands to engage in social networking. Social Networking is added avenue for your brand to engage the market and connect with like-minded people who can help spread your brand message.</p>",
		time: "2 min",
	},
	{
		module: "Play 48: Change the Conversation",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about the traps in \"following the leader\" (if it is not you) when it comes to brand messaging. There is a different way around this, and that is in focusing on your customers and their needs. In this lesson, you will learn how to change the conversation in your market just like our brand example, Alexander Forbes did.</p>",
		time: "4 min",
	},
	{
		module: "Play 49: Build Your Internal Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about what internal branding is and ways to strengthen it. Branding is not just about customers, but also employees. Internal branding ensures that your employees deliver on the brand promise. In this lesson, you will learn why internal branding is as important as external branding. With this, we enumerate 10 tips on how you can do this.</p>",
		time: "5 min",
	},
	{
		module: "Play 50: Crank up the Volume",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss about ways to increase awareness of your brand. What can companies consider as creating positive noise for your brand? We take a look at characteristics, which we call \"3 golden rules\" on how to crank up your brand's volume. As a case study, we look at how Red Bull did it with Felix Baumgartner' stunt.</p>",
		time: "5 min",
	},
	{
		module: "Play 51: Support a Social Cause",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss brands being involved in social causes. Social causes help you further spread your values to an audience. However, there are downsides as well that you need to consider. In this lesson, we show you 2 case studies that support social causes, how they did it and how it resonated with their brand values as well as to their audiences.</p>",
		time: "4 min",
	},
	{
		module: "Play 52: Keep Tracking Your Brand Through Customer Feedback",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss customer feedback as an essential process to track brand performance. Customer feedback helps you get to know your market and their needs so you can respond appropriately. There are quite a number of ways that you can do this.</p>",
		time: "4 min",
	},
	{
		module: "Play 53: Consistency is the Key",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>What is consistency in brands and why is it so important? In this module, we discuss one of the key metrics of brand implementation. The most successful brands have consistency in their DNA; let us take a look why this is so with some characteristics. In addition, in this lesson, you will learn the elements of what you can include in your brand plan.</p>",
		time: "4 min",
	},
	{
		module: "Play 54: Use a Slogan",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about slogans and why every brand should have one. Slogans are one way of letting the market know about your messages in a concise manner. We review some of the most famous slogans and why they catch on to their customers. In addition, we enumerate some characteristics of a good slogan to help you build or improve on your own as well as steps in creating one.</p>",
		time: "3 min",
	},
	{
		module: "Play 55: Use Small Gestures to Personalise Your Service",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Every gesture counts, even the smallest ones. In this module, we talk about the little things that create an impact on your customers' experiences. We take a look at Starbucks as one of the brands that successfully demonstrate this.</p>",
		time: "3 min",
	},
	{
		module: "Play 56: Study Your Competition",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Competitor research has always been a part of marketing strategy. In this module, we discuss why brands should keep an eye on their competitors to gain valuable information. These information can be used to help you with eliminating, imitating or outperforming your competitors. Moreover, we study these 3 competitive strategies that you can use when it comes to your competitors.</p>",
		time: "4 min",
	},
	{
		module: "Play 57: Prove Your Value",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Earning customer's trust is crucial. In this module, we talk about the need to prove a brand's value to earn the market's trust and at the same time, prove your claims. In this lesson, we will study one of the brands that take this very seriously, Volvo.</p>",
		time: "3 min",
	},
	{
		module: "Play 58: Flank Your Competition",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>What is a flanker brand and how do you use it? In this module, we explain what flanker brands do to help companies retain their position in the market or even block competitors in entering it. Both large and small enterprises use flanker brand strategy for their purposes. In this lesson, we also look at Virgin Australia as a case study to understand this play.</p>",
		time: "3 min",
	},
	{
		module: "Play 59: Show Social Proof",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about customer testimonials as a way to prove you can be a trusted brand. Customers, when they are happy with your brand, will show their appreciation and go out of their way to help get the word out, that you are a reputable brand. This is a form of social proof, that you can use to market your brand. In this lesson, we look at ways on how you can do this as well as study two famous brands who use this play efficiently.</p>",
		time: "3 min",
	},
	{
		module: "Play 60: Become a Product Leader",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>How do you become a product leader? In this module, we enumerate and discuss the makings of a product leader. Various factors can influence your goal of being a product leader. We take a look at characteristics of product leaders and learn their ways to give us an idea of what brands can do to be like them.</p>",
		time: "2 min",
	},
	{
		module: "Play 61: Make a Statement with Your Pricing",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about one of the \"P's\" of Marketing, Pricing. Pricing can be tricky but when used correctly, it can become a huge advantage. We review the basics and look at how we adjust pricing to produce the best possible outcome for a brand.</p>",
		time: "3 min",
	},
	{
		module: "Play 62: Innovate",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss about incremental and disruptive innovation. Knowing the difference will help companies understand what is needed to drive a certain kind of innovation. At the same time, there is a culture factor when it comes to innovation. What kind of culture is needed for an organisation to be always innovating? In this lesson, we will aim to answer that question</p>",
		time: "3 min",
	},
	{
		module: "Play 63: Create a Sense of Urgency",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about creating a sense of urgency and why this always works. Late night shows are often seen with announcements with timers on their screens for viewers to see. This has been a classic strategy to get people to buy. How does this work and why does it work? In this lesson, we will aim to look at the reasons why this play always works.</p>",
		time: "3 min",
	},
	{
		module: "Play 64: Be Transparent",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about transparency in brands and why it helps brands align their values with their customers' expectations. When brands open themselves up for vulnerability such as being transparent, this gives the impression that they have the best intentions always for their customers. In this lesson, we learn from two case studies.</p>",
		time: "5 min",
	},
	{
		module: "Play 65: Pour Your Heart Into It",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Believe it or not, passion plays a part in building a brand. In this module, we share with you that a vision needs to materialise by doing all that you can to make it. And what you need is 100% heart and effort combined to make it so. In this lesson, we list down ideas on how you can put your heart into your brand.</p>",
		time: "3 min",
	},
	{
		module: "Play 66: Rebrand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, I discuss about Rebranding and the processes that should fall into it before taking the plunge. Rebranding is not a simple matter, but with it are rigorous processes that help you make a decision on it. Processes such as market research and analysis must be done to justify a rebranding. In this lesson, you will learn how to rebrand effectively.</p>",
		time: "5 min",
	},
	{
		module: "Play 67: Ethical Branding",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss Ethical Branding and why it's a non-negotiable value. Ethical Branding is a must if you want the trust of your customers. Organisations must adhere to ethical practices in order to avoid problems in the future. Companies practising ethical branding also has an advantage in that it helps with positioning brands with values. In this lesson, we will discuss one of the Ethical Branding laws as an example.</p>",
		time: "2 min",
	},
	{
		module: "Play 68: Create a Cult",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about cults, and not the band kind. Brands are lucky if they have a cult. Cult members are true believers of a brand, a following that can help both the bottomline and reputation of the brand. We take a look at cult characteristics as well as teach you how you can create your own brand cult.</p>",
		time: "3 min",
	},
	{
		module: "Play 69: Sex Sells",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, I discuss the depiction of Sex in brands and why it works in certain cases. Sex is a natural need, this is why it appeals to consumers. It targets a primal, human occurrence that is difficult to ignore. However, brands should still be cautious when using it as a strategy. it has its pros, but it also has its cons. We will learn the pros and the possible risks in using this play.</p>",
		time: "5 min",
	},
	{
		module: "Play 70: Collaborate with Online Influencers",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Other than celebrities, brands have taken to collaborating with online influencers. In this module, we talk about collaborating with online influencers and what they can bring to the table once you engage them into your branding initiatives. In this lesson, we teach you steps on how to collaborate with online influencers.</p>",
		time: "2 min",
	},
	{
		module: "Play 71: Know Your Brand Architecture",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explain what Brand Architecture is. Brand Architecture can be a \"brand house\" or a \"house of brands\". These are two ways to build your brand architecture. We walk through the differences and see what fits your brand best.</p>",
		time: "4 min",
	},
	{
		module: "Play 72: Focus on USBs, Not USPs",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Should you be focusing on USP or USB? In this module, we discuss the difference between USP and USB. USB or Unique Selling Benefits focus on customers, unlike in USP, where a feature is the highlight. When you focus on benefits, you are directly addressing a customer concern. We take a look at Samsung who is using USBs instead of USPs, to learn more about this play.</p>",
		time: "3 min",
	},
	{
		module: "Play 73: Stick with What You Know When Leveraging",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss how leveraging can help a brand expand but when doing to it has to be related to the original brand. To play this out successfully, brands need to do research to ensure a connection between the original brand and the new one. Further to this lesson, we look at how you can relate your brand to another plan to ensure that there is still a connection in between the brands.</p>",
		time: "2 min",
	},
	{
		module: "Play 74: Reinforce your Brand Promise",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about reality versus expectation, where brands are expected to live up to their promises and claims. There are disastrous results when there are gaps in the marketing of products and services and the actual offering to customers. Broken promises can damage a brand's reputation. We look at why reinforcing your brand promise is a continuous process and list down ways on how you can do it.</p>",
		time: "3 min",
	},
	{
		module: "Play 75: Give Your Existing Products a Face Lift",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we talk about Brand Rejuvenation. Brand Rejuvenation is giving your brand a face lift, an improvement that you brand needs. Using this strategy gives your audience a fresh look at your brand, especially when the market looks to be bored towards your brand. In this lesson, we take a look at companies who have executed this play successfully.</p>",
		time: "2 min",
	},
	{
		module: "Play 76: Embrace User-Generated Content",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss the value of user-generated content to a brand. Encourage your users to share their experiences with your brand. In these times, there can be many content type that your customers are using to share their experiences with your brand, it can be through social media posts, testimonials, product reviews and the like. In this lesson, we list down ideas for this kind of content and review a case study.</p>",
		time: "6 min",
	},
	{
		module: "Play 77: Build Your Credibility",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>Trust is earned. Customers vote on their trust through their wallets. So, if you don't have their trust, you most likely will not succeed in the market as well. In this module, we talk about building your credibility to earn your customers' trust.</p><p class='pt-2 px-2 text-white/60 text-sm'>There are 4 types of credibility that you can weigh where you are at. In addition, we talk about ways to build your credibility to earn that most coveted trust from your customers.</p>",
		time: "3 min",
	},
	{
		module: "Play 78: Use Crowdsourcing as a Strategy",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss Crowdsourcing as a strategy to promote your brand or get ideas from a \"crowd\". This crowd can later become a part of the community from which you have built your brand on. We take a look at one of the most well-known crowdscourcing community, Wikipedia as a successful Crowdsourcing platform that many users enjoy and depend on.</p>",
		time: "2 min",
	},
	{
		module: "Play 79: Create Brand Rituals",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explain about Brand Rituals and how to create brand rituals. Brand Rituals are a great way to get your customers to interact with your brand aside from creating more awareness for it. As part of this lesson, we enumerate the steps that you can take to give you an idea on when and how to create a ritual for your brand.</p>",
		time: "5 min",
	},
	{
		module: "Play 80: Use Choice to Liberate, Not Complicate",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In some cases, companies come out with too many choices that work against their overall brand. In this module, we discuss how companies can create choices to ensure that it helps simplify the selection process for their customers instead of complicating and eventually lengthening the buying process. We tackle the cons of too many choices to compare it to the simplifying process.</p>",
		time: "3 min",
	},
	{
		module: "Play 81: Activate All Your Senses",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss the importance of activating all the senses when communicating your brand. We know that most brands only rely on visual and auditory stimulation. However, the most memorable brand experiences come from brands that tap into all five senses: sight, smell, taste, touch, and sound. We look at various examples of brands that have successfully used multi-sensory marketing to create stronger emotional connections with their customers.</p>",
		time: "3 min",
	},
	{
		module: "Play 82: Use Packaging to Make a Lasting Impression",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explain how packaging serves as a crucial touchpoint for your brand. It's often the first physical interaction consumers have with your product. We discuss how innovative, sustainable, or visually striking packaging can differentiate your brand in a crowded marketplace. We examine case studies of brands that have used packaging to create memorable unboxing experiences and drive social sharing, turning customers into brand advocates.</p>",
		time: "4 min",
	},
	{
		module: "Play 83: Leverage User-Generated Content",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explore the power of user-generated content (UGC) as a branding tool. When customers create content featuring your products or services, it serves as authentic social proof that resonates with potential buyers. We discuss strategies for encouraging UGC through contests, hashtag campaigns, and community building. We also cover best practices for curating and sharing UGC across your marketing channels while respecting creator rights.</p>",
		time: "4 min",
	},
	{
		module: "Play 84: Create a Brand Experience Map",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we introduce the concept of brand experience mapping. This strategic tool helps you visualize every interaction customers have with your brand—from discovery to purchase and beyond. We walk through the process of creating a comprehensive experience map that identifies pain points, opportunities, and emotional triggers at each touchpoint. This exercise enables you to design consistent, memorable experiences that reinforce your brand promise across the entire customer journey.</p>",
		time: "2 min",
	},
	{
		module: "Play 85: Develop a Brand Voice Guide",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we discuss the importance of a consistent brand voice across all communications. Your brand voice is how your personality comes through in words, whether written or spoken. We cover the essential components of a brand voice guide, including tone attributes, vocabulary, grammar preferences, and examples of do's and don'ts. We show how developing this guide ensures consistency across teams and channels, strengthening brand recognition and trust.</p>",
		time: "3 min",
	},
	{
		module: "Play 86: Collaborate with Complementary Brands",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explore strategic brand collaborations. Partnering with complementary brands allows you to tap into new audiences, add value for existing customers, and create buzz-worthy offerings. We discuss how to identify potential collaboration partners whose values and customer bases align with yours. We examine successful co-branding examples and provide a framework for approaching, negotiating, and executing effective brand partnerships that benefit all parties involved.</p>",
		time: "2 min",
	},
	{
		module: "Play 87: Embrace Transparency",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we examine how transparency has become a non-negotiable brand attribute in today's market. Modern consumers expect honesty about ingredients, manufacturing processes, pricing structures, and company policies.</p><p class='pt-2 px-2 text-white/60 text-sm'>We discuss strategies for incorporating transparency into your brand communications, from supply chain visibility to authentic social media engagement. We also cover how to handle mistakes openly, turning potential reputation damage into opportunities to demonstrate your brand values and build deeper trust with your audience.</p>",
		time: "2 min",
	},
	{
		module: "Play 88: Build a Community Around Your Brand",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm><span class='font-semibold text-white'>Synopsis: </span>In this module, we explore how creating a community transforms customers from passive buyers into active brand participants. Strong brand communities foster loyalty, provide valuable feedback, and turn members into natural advocates. We discuss various approaches to community building, from social media groups to loyalty programs, events, and user forums. We also cover strategies for nurturing community engagement through valuable content, recognition programs, and meaningful interactions.</p>",
		time: "2 min",
	},
	{
		module: "Conclusion: Your Branding Masterplan",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>We've covered 88 plays in this comprehensive branding playbook. Now it's time to integrate these strategies into your own customized branding masterplan. In this conclusion, we'll help you prioritize which plays make the most sense for your specific business context, audience, and resources. We provide a framework for implementation, measuring results, and continuously refining your approach. Remember that effective branding is not about applying every strategy, but rather selecting and executing the right plays that align with your unique brand vision and business objectives.</p>",
		time: "3 min",
	},
]

const CoursesData4 = [
	{
		module: "Chapter 1: Goal Setting and Sales Foundations",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Most people struggle with sales not because they lack talent, but because their goals are unclear, unrealistic, or not backed by a real plan. In this chapter, you’ll learn how top performers set goals, plan their targets, and reverse engineer success. You’ll also build a simple, personalized sales blueprint that becomes your foundation for the entire course.</p>",
		time: "20 min",
	},
	{
		module: "Chapter 2: Personal Branding – Becoming a Sales Magnet",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>This chapter teaches you how to turn your personal brand into a powerful sales asset that attracts opportunities even when you’re not selling. You’ll learn how trust, authority, and visibility work in the modern market, and why customers buy you before they buy the product. By the end, you’ll have a clear brand identity and a repeatable system to maintain it.</p>",
		time: "21 min",
	},
	{
		module: "Chapter 3: Visibility Mastery – Becoming Unignorable",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Attention is the most valuable currency in today’s world. Here, you’ll learn how to grab and hold attention using the C4 Visibility Framework and proven content strategies. Whether online or offline, you’ll understand how to make your presence felt, build recognition, and create consistent visibility that leads to inbound leads.</p>",
		time: "17 min",
	},
	{
		module: "Chapter 4: Turning Attention Into Predictable Leads",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Visibility means nothing without conversion. This chapter gives you the tools, frameworks, and systems to convert attention into high-quality leads. You’ll learn 14 essentials of lead generation, 20 proven strategies, and the execution process needed to create a predictable, scalable lead flow.</p>",
		time: "15 min",
	},
	{
		module: "Chapter 5: Lead Management & Follow-Up Mastery",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Most deals are lost not because of low intent, but because of poor follow-up or weak conversation skills. This chapter covers the psychology of closing, powerful frameworks, objection handling, and the mindset of high-performing closers. You’ll gain clarity on how to guide conversations that convert.</p>",
		time: "16 min",
	},
	{
		module: "Chapter 6: Advanced Salesmanship & Closing Frameworks",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>This chapter goes deeper into high-level closing skills and emotional intelligence in sales. You’ll learn advanced triggers, influence techniques, and refined objection-handling strategies. These modules help you master complex conversations and build confidence in handling any sales situation.</p>",
		time: "28 min",
	},
	{
		module: "Chapter 7: Revenue Management & Growth Systems",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>Beyond closing deals, true sales mastery comes from understanding revenue, data, and longterm growth mechanics. This chapter teaches you how revenue actually flows in a business, the key metrics leaders track, and how to analyze performance using the ACES Framework. You’ll also learn how to avoid costly mistakes and manage key accounts strategically.</p>",
		time: "19 min",
	},
	{
		module: "Chapter 8: Sales Automation & AI-Driven Selling",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>The future of sales is AI-assisted, and this chapter shows you exactly how to use it. From AI scoring and forecasting to automation tools and AI agents, you’ll discover how to speed up your workflow and increase your sales efficiency. These tools help you do more in less time, and sell smarter.</p>",
		time: "23 min",
	},
	{
		module: "Chapter 9: Long-Term Client Relationships & Future-Proofing",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>In the modern market, loyalty equals revenue. This chapter shows you how to build loyal clients who buy repeatedly, refer others, and stay long-term. You’ll learn how to enhance customer experience, increase lifetime value, and build a sales strategy that remains relevant and profitable for years.</p>",
		time: "26 min",
	},
	{
		module: "Chapter 10: The 30-Day Sales Mastery Action Plan",
		synopsis: "<p class='pt-2 px-2 text-white/60 text-sm'>This chapter turns the entire course into a clear, step-by-step 30-day roadmap. You’ll have weekly breakdowns, actionable tasks, and daily routines that help you implement everything you’ve learned. It’s designed to transform your sales performance within one month.</p>",
		time: "30 min",
	},
]