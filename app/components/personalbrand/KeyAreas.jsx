// import React from 'react'
import SectionTitle from '../SectionTitle'
import AnimatedTitle from '../AnimatedTitle'
import { useState } from 'react'


const Expertisedata = [
	{
		icon: "/svg/fluent-person-filled.svg",
		title: "Entrepreneurs",
		challenges: [
			"Difficulty differentiating in competitive markets.",
			"Struggling to articulate a compelling value proposition.",
			"Lacking visibility to attract high-value clients and investors.",
		],
		solutions: [
			"A comprehensive brand audit to identify growth opportunities.",
			"Positioning strategies to establish thought leadership.",
			"Tailored messaging and digital strategies for marketplace dominance.",
		],
	},
	{
		icon: "/svg/fluent_people-team-32-filled.svg",
		title: "Executives and Leaders",
		challenges: [
			"Missing out on promotions due to lack of visibility.",
			"Struggling to gain recognition and respect in leadership roles.",
			"Ineffective digital presence.",
		],
		solutions: [
			"Executive branding strategies to position as an industry authority.",
			"Reputation management for trust and credibility.",
			"Online optimization and leadership-focused thought pieces.",
		],
	},
	{
		icon: "/svg/brand_growth.svg",
		title: "Sales Professionals",
		challenges: [
			"Difficulty closing high-value deals due to a lack of trust.",
			"Failing to stand out in saturated sales markets.",
			"Weak personal brand messaging.",
		],
		solutions: [
			"Personalized strategies to enhance credibility and close deals faster.",
			"Targeted messaging workshops for effective communication.",
			"Social media optimization for consistent lead generation.",
		],
	},
]


const KeyAreas = () => {
	const [area, setArea] = useState(0);

	return (
		<div className='w-full bg-dark-100 text-white relative'>
			<div className='max-w-6xl 2xl:max-w-[1440px] m-auto py-[30px] md:py-[70px] pb-[40px] relative z-20 px-4 xl:px-0'>
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<SectionTitle
						text="Key Areas of Expertise"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-3 md:mb-4"
					/>
					<AnimatedTitle
						title="Tailored Solutions for Professionals at Every Level"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold text-md md:!text-2xl !mb-4 leading-none"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
						Dr. Jerome Joseph&apos;s coaching program is designed to address the unique challenges faced by
					</div>
				</div>
				<div className='flex flex-col md:flex-row  justify-between gap-6 xl:gap-12 items-stretch'>
						<div className='overflow-auto no-scrollbar'>
							<div className='flex gap-4 md:gap-8 flex-row md:flex-col justify-between'>
								{Expertisedata.map((item, index) => (
									<button key={`expertise_data_${index}`}
										onClick={()=>setArea(index)}
										className={`px-3 md:px-6 py-3 md:py-4 rounded-xl xl:rounded-2xl min-w-[250px] flex gap-4 ${area == index ? "" : "opacity-60"}`}
										style={{
											border: '1.5px solid rgba(166, 178, 235, 0.40)',
											background: 'linear-gradient(270deg, rgba(166, 178, 235, 0.32) 10.3%, rgba(166, 178, 235, 0.04) 89.7%)'
										}}
									>
										<img loading="lazy" decoding="async" src={item.icon} alt={item.title} title={item.title} className='h-6 xl:h-8' />
										<div className='font-medium text-md md:text-lg'>{item.title}</div>
									</button>
								))}
							</div>
						</div>
						<div className='w-[1px] bg-gradient-to-b from-white/0 via-white to-white/0 hidden md:block'></div>
						{/* mobile view challenges */}
						<div className='flex-1 overflow-hidden rounded-2xl relative md:hidden'
							style={{
								border: '1.5px solid rgba(166, 178, 235, 0.40)',
								background: 'linear-gradient(270deg, rgba(166, 178, 235, 0.08) 10.3%, rgba(166, 178, 235, 0.01) 89.7%)',
							}}
						>
							<div
								className='absolute rounded-[497px] opacity-80 right-[-281px] bottom-[-142px] w-[812px] h-[405px]'
								style={{
									background: 'radial-gradient(43.41% 32.01% at 50% 50%, rgba(255, 124, 147, 0.20) 0%, rgba(255, 124, 147, 0.00) 100%)'
								}}
							>
							</div>
							<div className='relative z-[5] top-0 left-0 w-full h-full p-8'>
								<div className='text-white font-medium text-md md:text-xl mb-3 md:mb-4'>Challenges</div>

								<div className=''>
									{Expertisedata[area].challenges.map((item,index)=>(
										<div className='mb-2 xl:mb-3 text-xs md:text-sm text-white/60' key={`challenges_${index}`}>
											{item}
										</div>
									))}
								</div>
							</div>
						</div>
						
						{/* mobile view sollutions */}
						<div className='flex-1 overflow-hidden rounded-2xl relative md:hidden'
							style={{
								border: '1.5px solid rgba(166, 178, 235, 0.40)',
								background: 'linear-gradient(270deg, rgba(166, 178, 235, 0.08) 10.3%, rgba(166, 178, 235, 0.01) 89.7%)',
							}}
						>
							<div
								className='absolute rounded-[497px] opacity-80 right-[-281px] bottom-[-142px] w-[812px] h-[405px]'
								style={{
									background: 'radial-gradient(43.41% 32.01% at 50% 50%, rgba(131, 191, 79, 0.30) 0%, rgba(255, 124, 147, 0.00) 100%)'
								}}
							>
							</div>
							<div className='relative z-[5] top-0 left-0 w-full h-full p-8'>
								<div className='text-white font-medium text-md md:text-xl mb-3 md:mb-4'>Solutions</div>

								<div className=''>
									{Expertisedata[area].solutions.map((item,index)=>(
										<div className='mb-2 xl:mb-3 text-xs md:text-sm text-white/60' key={`challenges_${index}`}>
											{item}
										</div>
									))}
								</div>
							</div>
						</div>
						
						<div className='flex-1 overflow-hidden rounded-2xl relative group hidden md:block'
							style={{
								border: '1.5px solid rgba(166, 178, 235, 0.40)',
								background: 'linear-gradient(270deg, rgba(166, 178, 235, 0.08) 10.3%, rgba(166, 178, 235, 0.01) 89.7%)',
							}}
						>
							<div
								className='absolute rounded-[497px] opacity-80 right-[-281px] bottom-[-142px] w-[812px] h-[405px] group-hover:hidden'
								style={{
									background: 'radial-gradient(43.41% 32.01% at 50% 50%, rgba(255, 124, 147, 0.20) 0%, rgba(255, 124, 147, 0.00) 100%)'
								}}
							>
							</div>
							<div
								className='absolute rounded-[497px] opacity-80 right-[-281px] bottom-[-142px] w-[812px] h-[405px] hidden group-hover:block'
								style={{
									background: 'radial-gradient(43.41% 32.01% at 50% 50%, rgba(131, 191, 79, 0.30) 0%, rgba(255, 124, 147, 0.00) 100%)'
								}}
							>
							</div>
							{/* <img src="/images/strat_expertise_back.png" alt="" className='object-cover w-full h-full absolute top-0 z-[1]' /> */}
							<div className='relative z-[5] top-0 left-0 w-full h-full p-8'>
								<div className='text-white font-medium text-md md:text-xl mb-3 md:mb-4 group-hover:hidden'>Challenges</div>
								<div className='text-white font-medium text-md md:text-xl mb-3 md:mb-4 hidden group-hover:block'>Solutions</div>
								
								<div className='group-hover:hidden'>
									{Expertisedata[area].challenges.map((item,index)=>(
										<div className='mb-2 xl:mb-3 text-xs md:text-sm text-white/60' key={`challenges_${index}`}>
											{item}
										</div>
									))}
								</div>
								<div className='hidden group-hover:block'>
									{Expertisedata[area].solutions.map((item,index)=>(
										<div className='mb-2 xl:mb-3 text-xs md:text-sm text-white/60' key={`challenges_${index}`}>
											{item}
										</div>
									))}
								</div>
							</div>
						</div>
				</div>
			</div>
		</div>
	)
}

export default KeyAreas