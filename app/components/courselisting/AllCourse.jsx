// import React from 'react'

import { Link } from "@remix-run/react";
import Button from "../Button";
import SectionTitle from "../SectionTitle";
import { CourseListData } from "../../data/courses";

export default function AllCourse() {
	return (
		<div className="bg-dark-100">
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 2xl:px-0 pb-[20px] md:pb-[60px] ">
				<SectionTitle
					text="All Courses"
					className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
				/>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4">
					{Courses.map((item, index)=>(
						<div key={`vc_${index}`}>
							<CourseCard item={item} />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export const CourseCard = ({item}) => {
	return (
		<div className="text-white w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(134,182,255,0.3)]">
			<div className="rounded-2xl h-full p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full flex flex-col justify-between">
				<div>
					<div className="overflow-hidden mb-4 md:mb-6">
						<img loading="lazy" decoding="async" src={item.imgSrc} alt={item.title} title={item.title} className="md:h-[243px] m-auto object-cover rounded-lg w-full" />
					</div>
					<p className="font-medium text-md md:text-xl mb-2">
						{item.title}
					</p>
				</div>
				<div className="flex justify-between items-center">
					<div className="flex gap-4 items-center">
						<Link to={`/order/${item._id}`} prefetch="intent">
							<Button text="Buy now" size="small" />
						</Link>
						<div>
							<p className="font-semibold text-md md:text-lg">
								${item.price}
							</p>
							<p className="opacity-80 text-sm md:text-md">
								{item.lessons} Lessons
							</p>
						</div>
					</div>
					<Link to={`/courses/${item.slug}`} prefetch="intent">
						<Button text="View detail" size="smallin" />
					</Link>
				</div>
			</div>
		</div>
	)
}

const Courses = CourseListData;