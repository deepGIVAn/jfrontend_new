// import React from 'react'
import { Link } from '@remix-run/react';
import Button from '../Button'
import { Routespath } from '../../lib/routes';

const LearnAboutProgram = () => {
	const data = [
		{ 
			image: "/svg/learncard1.svg",
			discription: "Elevate their online visibility and influence"
		},
		{ 
			image: "/svg/learncard2.svg",
			discription: "Overcome stagnation and unlock career potential"
		},
		{ 
			image: "/svg/learncard3.svg",
			discription: "Build unshakable trust and credibility"
		},
		{ 
			image: "/svg/learncard4.svg",
			discription: "Increase the Sales and Drive Performance"
		},
		{ 
			image: "/svg/learncard5.svg",
			discription: "Use transformative AI Strategies to boost their brand"
		}
	];

	return (
		<div className='w-full bg-dark-100 relative'>
			<img src="/images/strat_program_light.svg" className='absolute top-[-10rem] left-0 z-20' alt="Personal Brand Program Decor" title="Personal Brand Program Decor" />
			<div className='max-w-6xl 2xl:max-w-[1440px] m-auto relative z-30 px-4 xl:px-0'>
				<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
					Combining his proprietary 5D Personal Branding Framework with cutting-edge AI insights, Dr. Jerome helps individuals:
				</div>
				<div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 items-stretch gap-6 md:gap-8 xl:gap-12 mb-10'>
					{data.map((elem, index) => (
					<div key={`strat_program_${index}`} className={`${index == 4 ? 'col-span-2 md:col-span-1 xl:col-span-1':''} ${index == 3 ? '':''}`} >
						<div className={`h-full p-5 py-9 gap-4 flex items-center justify-center flex-col rounded-2xl overflow-hidden ${index == 4 ? '!w-1/2 md:!w-auto xl:!w-auto':''} ${index == 3 ? '':''}`}
								style={{
									border: '1px solid rgba(166, 178, 235, 0.14)',
									background: 'linear-gradient(270deg, rgba(166, 178, 235, 0.08) 10.3%, rgba(166, 178, 235, 0.01) 89.7%)'
								}}
							>
							<img src={elem.image} alt={elem.discription} title={elem.discription} className='h-10 xl:h-12' />
							<p className='text-center font-medium text-white text-xs md:text-sm'>{elem.discription}</p>
						</div>
					</div>
				))}
				</div>
				<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
					Whether you&apos;re a leader looking to inspire, an executive looking at climbing the corporate ladder, an entrepreneur seeking differentiation, or a sales professional striving to stand out, this coaching program is the gateway to achieving your personal and professional goals.
				</div>
				<div className="pb-[20px] flex justify-center flex-col items-center">
					<div className="text-md md:text-xl text-white/80 font-medium text-center mb-6 md:mb-10" id="personal-brand-coaching-section">
						Your personal brand is your greatest asset. Let&apos;s unlock its true potential today.
					</div>
					<Link to={`${Routespath.contact}`} prefetch="intent">
						<Button size="large" text="Learn More About the Program" />
					</Link>
				</div>
			</div>
		</div>
	)
}

export default LearnAboutProgram