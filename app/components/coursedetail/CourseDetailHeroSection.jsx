import { IconBrandFacebookFilled, IconBrandParsinta, IconBrandWhatsappFilled, IconBrandXFilled, IconChevronDown, IconCircleCheckFilled, IconClockHour3, IconCopy, IconDeviceDesktop, IconFileDescription, IconLanguage, IconMailFilled, IconUsers } from "@tabler/icons-react"
import Button from "../Button"
import { headingShadowSecondStyle } from "../../lib/utils"
import { Link } from "@remix-run/react"
import { useState } from "react"
import { CourseListData } from "../../data/courses"

export default function CourseDetailHeroSection() {
	return (
		<div className="bg-dark-100 relative pt-[25vh]">
			<div className="absolute top-0 w-full min-h-[80vh] bg-gradient-to-b from-[rgba(55,58,77,0.6)] to-dark-100 z-0">
			</div>
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto relative">
				<div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen text-white pb-[80px]">
					<div className="col-span-8 pe-24">
						<DetailSide />
					</div>
					<div className="col-span-4">
						<div className="sticky top-[20vh] ps-6 flex justify-end">
							<CourseCard />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

const Course = CourseListData[0];

const CourseCard = () => {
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
					<Link to={`/order/${Course.id}`} prefetch="intent"><Button text="Buy Now" size="small" customclassName="w-full" /></Link>
					{/* <button className="overflow-hidden bg-white/10 border border-white/10 text-white py-3 2xl:py-4 px-5 2xl:px-7 rounded-full font-semibold text-xs 2xl:!text-[14px] transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
						Add to Cart
					</button> */}
				</div>
				<div className="w-full pt-4 mt-2 px-3">
					<div className="text-white/70 text-sm mb-2">Share this course:</div>
					<div className="flex items-center gap-3">
						<button className="bg-white/10 py-2 px-4 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
							<IconCopy size={16} />
							Copy link
						</button>
						<button className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
							<IconBrandFacebookFilled size={16} />
						</button>
						<button className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
							<IconBrandXFilled size={16} />
						</button>
						<button className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
							<IconMailFilled size={16} />
						</button>
						<button className="bg-white/10 py-2 px-2 rounded-full text-xs flex items-center gap-2 transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">
							<IconBrandWhatsappFilled size={16} />
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

const DetailSide = () => {

	const [activeTab, setActiveTab] = useState('overview');
	const [openIndices, setOpenIndices] = useState([]);

	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};

	return <div>
		<div className="flex flex-col gap-[16px] md:gap-8 px-4 xl:px-0 mb-24">
			<div className="uppercase heading-class sf-inter-heading text-3xl md:text-5xl font-bold leading-none md:leading-[56px]"
				style={headingShadowSecondStyle}
			>
			The LinkedIn personal<br/>branding masterclass
			</div>
			<div className="text-sm md:text-xl text-white/60 font-normal max-w-[40rem]">
				How to Increase Your Visibility and Grow Your Business through The LinkedIn Personal Branding Masterclass with Dr. Jerome Joseph
			</div>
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
						<div className="mb-20">
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Course Description</h2>
								</div>
								<p className="text-white/60">Build your Personal Brand to tap into a wider audience and generate more business for yourself, and your organisation on the LinkedIn platform. Join Dr. Jerome Joseph, World No. 2 (2022) in Branding, as he shares his insights from 28 years of experience, in over 37 countries with more than 1,000 brands.
									In his 25 years of coaching, he noticed that when it comes to LinkedIn, his clients faced the following challenges</p>
						</div>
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
						<div className="mb-20">
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Raise your hand if this is what you&apos;ve been looking for!</h2>
								</div>
								<ul className="grid grid-cols-2 gap-4">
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
						<div className="mb-20">
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">This course includes:</h2>
								</div>
								<ul className="flex flex-col gap-3 text-white/60">
									<li className="flex gap-2 items-center">
										<IconClockHour3 size={20} className="text-[#A6B2EB]" />
										Lifetime access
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
						</div>
						<div>
								<div className="flex justify-between items-center mb-6">
									<h2 className="text-xl font-bold">Syllabus</h2>
								</div>
								<p className="text-white/60 mb-6">8 sections • 8 lectures • 2h 44m total length</p>
								<div>
									{CoursesData.map((item, i)=>(
										<div key={`coursesdata_${i}`} className={`p-4 md:p-6 px-4 border-gray-700 border-b border-l border-r ${i == 0 ? 'border-t rounded-t-xl':''} ${i == CoursesData.length - 1 ? 'rounded-b-xl':''}`}>
											<button
												onClick={()=>toggleAccordion(`coursesdata_${i}`)}
												className="w-full text-left flex justify-between items-center"
											>
												<div className="flex gap-3">
													<IconChevronDown className={`min-w-7 max-w-7 text-white transition-transform duration-300 ${openIndices.includes(`coursesdata_${i}`) ? "rotate-180" : "rotate-0"}`} />
													<p className="font-semibold">{item.module}</p>
												</div>
												<p className="text-white/60">{item.time}</p>
											</button>
											<div
												className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openIndices.includes(`coursesdata_${i}`) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
											>
												<div className="overflow-hidden">
													<p className="pt-2 px-2 text-white/60 text-sm"><span className="font-semibold text-white">Synopsis: </span>{item.synopsis}</p>
												</div>
											</div>
										</div>
									))}
								</div>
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

const Lookingfor = [
	"A proven formula to help you Increase your visibility in LinkedIn!",
	"A strategy that helps you Create a powerful profile that positions your personal brand and attracts prospects to you",
	"A Strategic approach to building your network",
	"High level content and best practices to help you Position your personal brand to engage your stakeholders",
	"Learn how to Build powerful communities that you can leverage on your network and loyalty",
	"Learn how to use the paid version of LinkedIn such as Sales Navigator that allow you to Acquire new leads and build a powerful network.",
	"If you've raised your hand to any of these, join the LinkedIn Personal Branding Masterclass to Increase your Visibility and Grow Your Business NOW!"
]

const CoursesData = [
	{
		module: "Module 1: Welcome to the LinkedIn Personal Branding Masterclass",
		synopsis: "What is your strategy today? What could you be missing out on? In this module, you will meet Jordan and find out what he needs to change to realise that he is the CEO of his OWN brand. Don't make the same mistakes he did!",
		time: "17 min",
	},
	{
		module: "Module 2: Intro to Turn Me On LinkedIn Approach Model",
		synopsis: "In this module, you will find out how to TURN ON your PERSONAL BRAND in LinkedIn. Here, we introduce you to the Turn Me On LinkedIn Approach Model and how it can significantly make your LinkedIn journey easier. You will also learn what the 5Cs are and how it can pave the path to a successful Personal Brand on LinkedIn.",
		time: "7 min",
	},
	{
		module: "Module 3: Create",
		synopsis: `"Use your LinkedIn to tell Your Story." The first thing that you need to do is to Create- the foundation of every successful strategy in LinkedIn. In this module, you will learn how to create the Look, Language and the Love EFFECTIVELY!`,
		time: "24 min",
	},
	{
		module: "Module 4: Connect",
		synopsis: "In this module, you will learn how to make the connections, keep the connections and grow the connections. Connect with prospects and sustain the relationship with a few simple, habitual steps.",
		time: "27 min",
	},
	{
		module: "Module 5: Content",
		synopsis: "We all know that CONTENT is KING, but what content can propel your personal brand in the LinkedIn space? What content are most relevant to LinkedIn's audiences? How do you begin and launch your content?",
		time: "43 min",
	},
	{
		module: "Module 6: Community",
		synopsis: "Collaboration is just one of the THREE things that you need to do to make the LinkedIn community work to your advantage. In this module, you will learn about the difference of the three and how to make each of it work for your personal brand.",
		time: "22 min",
	},
	{
		module: "Module 7: Catch",
		synopsis: "Why invest in paid features of LinkedIn? Find out how to use these features to gain advantage over your competitors. In this module, you will learn that spending for these added features can benefit you in many ways.",
		time: "18 min",
	},
	{
		module: "Module 8: Conclusion to the Course",
		synopsis: `Congratulations! You are almost done!Are you ready to apply your learnings on LinkedIn? Here are some key points to remember when building and launching your Personal Brand!`,
		time: "6 min",
	},
]