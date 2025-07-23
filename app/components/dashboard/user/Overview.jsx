import { Link } from "@remix-run/react";
import { IconChevronRight } from "@tabler/icons-react";
// import { useProductService } from "../../../services/productService";
// import { restartLenis, useLenis } from "../../LenisProvider";
// import { useEffect, useState } from "react";
import { format, parseISO } from "date-fns";

export default function Overview({user, enrolledPrograms, purchasedBooks}) {
	// const { getActiveProducts } = useProductService();
	// const [recentPrograms, setRecentPrograms] = useState([]);
	// const lenis = useLenis();
	
	// const fetchActiveCourses = async () => {
	// 	const response = await getActiveProducts({data: { type: 'course' }, user});
	// 	console.log(response);
	// 	if (response.status == 200) {
	// 		setRecentPrograms(response?.data?.data || []);
	// 		restartLenis(lenis);
	// 		setTimeout(() => {
	// 			restartLenis(lenis);
	// 		}, 1000);
	// 	}
	// }
	
	// useEffect(() => {
	// 	if (!user) return;
	// 	if (recentPrograms.length > 0) return;
	// 	fetchActiveCourses();
	// },[])
	
	// const recentPrograms = [
		// {
		// 	title: "Foundations of User Experience (UX) Design",
		// 	progress: 67,
		// 	startDate: "1st October 2023",
		// 	image: "/images/program_image.png"
		// },
		// {
		// 	title: "Foundations of User Experience (UX) Design",
		// 	progress: 23,
		// 	startDate: "1st October 2023",
		// 	image: "/images/program_image.png"
		// },
		// {
		// 	title: "Foundations of User Experience (UX) Design",
		// 	progress: 0,
		// 	startDate: "1st October 2023",
		// 	image: "/images/program_image.png"
		// }
	// ];
	
	return (
		<>
				{/* Recently Viewed Programs & Purchased Books */}
				<div className="max-w-7xl mx-auto py-20">
						{enrolledPrograms.length === 0 && purchasedBooks.length === 0 ? (
							<>
								<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
									<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center">
										<h3 className="font-medium text-lg mb-2">Start Your Learning Journey Today!</h3>
										<p className="text-gray-600 mb-6">
											Ready to expand your skills and elevate your brand? Explore our programs and books to take the first step in your professional growth journey with Dr. Jerome Joseph.
										</p>
										<div className="flex gap-4 justify-center">
											<Link 
												to="/dashboard?page=courses" 
												className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
											>
												Browse Courses
												<IconChevronRight size={18} />
											</Link>
											<Link 
												to="/dashboard?page=books"
												className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
											>
												Browse Books
												<IconChevronRight size={18} />
											</Link>
										</div>
									</div>
								</div>
							</>
						):
						(
							<>
								{/* Recently Viewed Programs */}
								{enrolledPrograms.length > 0 && (
									<div className="mb-12">
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">Recently viewed programs</h2>
											<Link to="/dashboard?page=courses" prefetch="intent" className="text-sm">View all programs</Link>
										</div>
										<div className="space-y-6">
											{enrolledPrograms.map((program, index) => (
												<div key={index} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
													<div className="bg-[#F5F9FB] rounded-2xl p-6">
														<div className="flex items-center gap-4">
															<div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0">
																<img src={program?.product?.imgSrc} alt={program?.product?.title} className="w-full h-full object-cover" />
															</div>
															<div className="flex-1">
																<div className='flex items-start justify-between'>
																	<div>
																		<p className="text-xs mb-1">Started: {format(parseISO(program?.createdAt), 'MMMM dd, yyyy')}</p>
																		<h3 className="font-medium text-base mb-2">{program?.product?.title}</h3>
																	</div>
																	<div>
																		<Link to={`/learning/${program?.product?._id}`} prefetch="intent" className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
																			<IconChevronRight size={18} className="text-white" />
																		</Link>
																	</div>
																</div>
																<p className="text-xs mb-1">Course progress:  <span className="font-bold">{program?.courseProgress?.progressPercentage}%</span></p>
																<div className='flex gap-4 items-center'>
																	<div className="h-1.5 bg-[#0066CC1A] rounded-full overflow-hidden flex-1">
																		<div
																			className="h-full bg-blue-500 rounded-full"
																			style={{ width: `${program?.courseProgress?.progressPercentage}%` }}
																		></div>
																	</div>
																	<div className="text-right flex-shrink-0 w-[105px]">
																		{program?.courseProgress?.progressPercentage > 0 ? (
																			<p className="text-xs">{program?.courseProgress?.progressPercentage}% completed</p>
																		) : (
																			<p className="text-xs">Not started</p>
																		)}
																	</div>
																</div>
															</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}

								{/* Purchased Books */}
								{purchasedBooks.length > 0 && (
									<div>
										<div className="flex justify-between items-center mb-6">
											<h2 className="text-xl font-bold">Purchased books</h2>
											<Link to="/dashboard?page=books" prefetch="intent" className="text-sm">View all books</Link>
										</div>
										<div className="space-y-6">
											{purchasedBooks.map((book, index) => (
												<div key={index} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
													<div className="bg-[#F5F9FB] rounded-2xl p-6">
														<div className="flex items-center gap-4">
															<div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0">
																<img src={book?.product?.imgSrc} alt={book?.product?.title} className="w-full h-full object-cover" />
															</div>
															<div className="flex-1">
																<div className='flex items-start justify-between'>
																	<div>
																		<p className="text-xs mb-1">Purchased: {format(parseISO(book?.createdAt), 'MMMM dd, yyyy')}</p>
																		<h3 className="font-medium text-base mb-2">{book?.product?.title}</h3>
																	</div>
																	<div>
																		<Link to={`/read-book/${book?.product?._id}`} prefetch="intent" className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
																			<IconChevronRight size={18} className="text-white" />
																		</Link>
																	</div>
																</div>
																<div className="flex items-center justify-between">
																	<p className="text-xs">Status: 
																		{book?.ebookAccess?.isCompleted ? (
																			<span className="font-bold text-green-600"> Completed</span>
																		):(
																			<span className="font-bold text-green-600"> Ongoing</span>
																		)}
																	</p>
																</div>
															</div>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}
							</>
						)}
				</div>
		</>
	)
}
