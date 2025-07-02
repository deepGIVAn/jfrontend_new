// import React from 'react'

import { Link } from "@remix-run/react";
import { IconChevronRight } from "@tabler/icons-react";
import Button from "../../Button";
import { CourseListData } from "../../../data/courses";
// import { useEffect, useState } from "react";
// import { useProductService } from "../../../services/productService";
// import { restartLenis, useLenis } from "../../LenisProvider";

export default function Courses({user, enrolledPrograms}) {
	// const { getActiveProducts } = useProductService();
	// const [enrolledPrograms, setEnrolledPrograms] = useState([]);
	// const lenis = useLenis();

	// const fetchActiveCourses = async () => {
	// 	const response = await getActiveProducts({data: { type: 'course' }, user});
	// 	console.log(response);
	// 	if (response.status == 200) {
	// 		setEnrolledPrograms(response?.data?.data || []);
	// 		restartLenis(lenis);
	// 		setTimeout(() => {
	// 			restartLenis(lenis);
	// 		}, 1000);
	// 	}
	// }

	// useEffect(() => {
	// 	if (!user) return;
	// 	if (enrolledPrograms.length > 0) return;
	// 	fetchActiveCourses();
	// },[])
	
	return (
		<div>
			<div className="max-w-7xl mx-auto py-20">
				<h2 className="text-xl font-bold mb-8">Enrolled Courses</h2>
					{enrolledPrograms.length === 0 ? (
						<>
							<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
								<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center w-full">
									<h3 className="font-medium text-lg mb-2">You haven’t enrolled in any courses yet.</h3>
								</div>
							</div>
						</>
					):
					(
						<>
							<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
								{enrolledPrograms.map((course, index) => (
									<div key={`hey-${index}`} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
										<div className="bg-[#F5F9FB] rounded-2xl p-6 h-full">
											<div className="flex flex-col h-full">
												<div className="mb-4 h-48 overflow-hidden rounded-lg">
													<img src={course?.product?.imgSrc} alt={course?.product?.title} className="w-full h-full object-cover" />
												</div>
												<div className="flex-1">
													<h3 className="font-medium text-lg mb-2">{course?.product?.title}</h3>
												</div>
												<div className="flex justify-between items-center">
													<div className="flex gap-1 items-start flex-col">
														<p className="opacity-80 text-sm md:text-md">
															{course?.product?.lessons} Lessons
														</p>
														<p className="text-xs mb-1">Course progress:  <span className="font-bold">{course?.courseProgress?.progressPercentage}%</span></p>
													</div>
													<Link to={`/learning/${course?.product?._id}`}  prefetch="intent" className="w-8 h-8 rounded-full bg-black flex items-center justify-center self-end">
														<IconChevronRight size={18} className="text-white" />
													</Link>
												</div>
											</div>
										</div>
									</div>
								))}
							</div>
						</>
					)}
			</div>
			<div className="max-w-7xl mx-auto pb-20">
				<h2 className="text-xl font-bold mb-8">All Courses</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{CourseListData.map((item, index) => (
						<div key={index} className="p-[1.5px] rounded-2xl py-3">
							<div className=" w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(134,182,255,0.3)]">
								<div className="rounded-2xl h-full p-4 md:p-6 bg-[#F5F9FB] w-full flex flex-col justify-between">
									<div>
										<div className="overflow-hidden mb-4 md:mb-6">
											<img src={item.imgSrc} alt={item.title} className="h-[243px] m-auto object-cover rounded-lg w-full" />
										</div>
										<p className="font-medium text-md md:text-xl mb-2">
											{item.title}
										</p>
									</div>
									<div className="flex justify-between items-center">
										<div className="flex gap-4 items-center">
											<Link to={`/order/${item._id}`} prefetch="intent">
												<Button text="Buy now" size="small" customclassName="shadow-lg" nohover={true} />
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
											<Button text="View detail" size="smallin" customclassName="shadow-lg !bg-black" />
										</Link>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
