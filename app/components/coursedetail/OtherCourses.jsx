// import React from 'react'
import { CourseListData } from "../../data/courses";
import SectionTitle from "../SectionTitle";
import { CourseCard } from "../courselisting/AllCourse";

const Courses = CourseListData;

export default function OtherCourses() {
	return (
		<div className="bg-dark-100">
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 2xl:px-0 pb-[20px] md:pb-[60px] ">
				<SectionTitle
					text="Other courses you might like"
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
	)
}
