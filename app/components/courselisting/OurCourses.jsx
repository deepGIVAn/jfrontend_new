// import React from 'react'

import { Link } from "@remix-run/react";
import AnimatedTitle from "../AnimatedTitle";
import Button from "../Button";
import SectionTitle from "../SectionTitle";
import { CourseListData } from "../../data/courses";

const Course = CourseListData[0];

export default function OurCourses() {
	return (
		<div className="w-full bg-dark-100 text-white">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 2xl:px-0 pt-[40px]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<div className="max-w-4xl mx-auto">
						<SectionTitle
							text="Our courses"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
						<AnimatedTitle
							title="Explore Our Courses Designed to Drive Success"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
						/>
					</div>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10 relative">
						Master the skills you need to excel in branding, leadership, sales, and beyond with self-paced, actionable programs.
					</div>
				</div>
			</div>
			<div className="mt-[20px] md:mt-[60px] max-w-7xl 2xl:max-w-[1600px] m-auto pb-[40px] md:pb-[80px] px-4 2xl:px-0">
				<div className="mt-15 rounded-2xl border border-[#A6B2EB]/20 bg-gradient-to-r from-dark-100 to-[rgba(55,58,77,0.6)] py-6 md:py-8 px-4 md:px-8">
					<div className="flex flex-col-reverse md:flex-row">
						<div className="w-full md:flex-grow flex flex-col justify-between">
						<button className="self-start mb-1 text-xs px-2 py-1 text-[#FF8C66] bg-[#FF8C66]/10 rounded-md border border-[#FF8C66]/20">🔥 Trending</button>
						<p className="text-2xl font-medium mb-4">{Course.title}</p>
						<p className="text-md md:text-lg font-semibold mb-4">${Course.price}
							<br/><span className="opacity-80 text-sm md:text-md">{Course.lessons} Lessons</span>
						</p>
						<p className="text-md md:text-lg mb-6"><span className="opacity-60">Packed with powerful information and case studies, Internal is an very Branding: Building e...</span> <Link to="/courses/the-linkedin-personal-branding-masterclass" prefetch="intent" type="button" className="cursor-pointer">Read more</Link></p>
						<div className="grid grid-cols-2 gap-4 md:gap-6">
							<div className="w-full">
								<Link  to={`/order/${Course._id}`} prefetch="intent"><Button text="Buy now" size="small" customclassName="w-full" /></Link>
							</div>
							<Link to={`/courses/${Course.slug}`} prefetch="intent"  className="w-full">
								<Button text="View detail" size="smallin" customclassName="w-full" />
							</Link>
							{/* <div className="w-full">
								<Button text="Add to Cart" size="smallin" customclassName="w-full" />
							</div> */}
						</div>
						</div>
						<div className="w-full md:w-2/5 md:flex-shrink-0 flex justify-center items-center py-4">
							<div className="image-frame rounded-xl h-[175px] md:h-[260px] w-auto">
								<img src={Course.imgSrc} alt={Course.title} title={Course.title} loading="lazy" decoding="async" className="h-[175px] md:h-[260px] m-auto rounded-xl object-cover" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
