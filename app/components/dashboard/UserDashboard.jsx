import { useState, useEffect } from 'react';
import { IconArrowBarToDown, IconChevronLeft, IconChevronRight, IconFolderOpen, IconSearch } from '@tabler/icons-react';
import { useSearchParams, Link } from '@remix-run/react';
import SettingsPage from './SettingsPage';
import clsx from 'clsx';
import { inputFloatingClasses, labelFloatingClasses } from '../../lib/utils';
import { useLenis, restartLenis } from '../LenisProvider';
import { CourseListData } from '../../data/courses';
import Button from '../Button';
import { BooksData } from '../../data/books';
import PopupOverlay from '../common/PopupOverlay';
import BookDescriptionPopup from '../common/BookDescriptionPopup';

export default function UserDashboard({user, profile, setProfile}) {
	const [searchParams] = useSearchParams();
	const pageParam = searchParams.get('page');
	const lenis = useLenis();

	const [popupData, setPopupData] = useState(false);
	const [isPopupOpen, setIsPopupOpen] = useState(false);

	const openPopup = (book) => {
		if (!book) return;
		setPopupData(book);
		setIsPopupOpen(true);
	}

	const closePopup = () => {
		setPopupData(false)
		setIsPopupOpen(false);
	}

	// Initialize activeTab from URL query parameter or default to 'overview'
	const [activeTab, setActiveTab] = useState(pageParam || 'overview');

	// Update activeTab when URL changes
	useEffect(() => {
		if (pageParam) {
			setActiveTab(pageParam);
		}
	}, [pageParam]);

	// Restart Lenis when tab changes to recalculate scroll dimensions
	useEffect(() => {
		// Wait a bit for the content to render
		const timer = setTimeout(() => {
			restartLenis(lenis);
		}, 100);

		return () => clearTimeout(timer);
	}, [activeTab, lenis]);
	
	useEffect(() => {
		const handleClickOutside = (event) => {
		const dropdown = document.getElementById('filterDropdown');
		const filterButton = document.querySelector('[data-filter-button]');
		if (dropdown && !dropdown.contains(event.target) && !filterButton.contains(event.target)) {
			dropdown.classList.add('hidden');
		}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);
	
	// Mock data for the dashboard
	const recentCourse = {
		title: "The LinkedIn personal branding masterclass",
		progress: 67,
		image: "/images/course-instructor.jpg"
	};

	const stats = [
		{ value: 0, label: "Enrolled Courses", icon: "/svg/book_icon.svg", color: "#33231E" },
		{ value: 0, label: "Ongoing", icon: "/svg/ongoing_icon.svg", color: "#302F52" },
		{ value: 0, label: "Completed", icon: "/svg/completed_icon.svg", color: "#1E3320" },
		{ value: 0, label: "Hours spent", icon: "/svg/hours_icon.svg", color: "#33281E" }
	];

	const recentPrograms = [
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
	];

	const purchasedBooks = [
		// { title: "Money Masters ®", author: "Lorem ipsum", image: "/images/Cover Get Aligned_page-0001.jpg" },
		// { title: "Money Masters ®", author: "Lorem ipsum", image: "/images/Cover Internal Branding_page-0001.jpg" },
		// { title: "Money Masters ®", author: "Lorem ipsum", image: "/images/Ultimate Personal Brand Checklist.jpg" }
	];

	// Mock data for enrolled programs (for Programs tab)
	const enrolledPrograms = [
		// {
		// 	title: "The LinkedIn personal branding masterclass",
		// 	description: "Lorem ipsum",
		// 	image: "/images/course_image.jpg"
		// },
		// {
		// 	title: "Global Brand Trends: A Mini Course",
		// 	description: "Lorem ipsum",
		// 	image: "/images/program_image.png"
		// },
		// {
		// 	title: "The Brand Playbook",
		// 	description: "Lorem ipsum",
		// 	image: "/images/Cover Internal Branding_page-0001.jpg"
		// }
	];

	// Mock data for purchase history
	const purchaseHistory = [
		// {
		// 	id: "#1532",
		// 	date: "12/04/2024",
		// 	product: "Jon Doe",
		// 	type: "Book",
		// 	amount: "$95.00"
		// },
		// {
		// 	id: "#1531",
		// 	date: "12/04/2024",
		// 	product: "Jon Doe",
		// 	type: "Book",
		// 	amount: "$95.00"
		// },
		// {
		// 	id: "#1530",
		// 	date: "12/04/2024",
		// 	product: "The LinkedIn personal branding masterclass",
		// 	type: "Program",
		// 	amount: "$95.00"
		// },
	];

	// Use an array to track multiple selected filter types
	const [selectedFilters, setSelectedFilters] = useState([]);
	const [searchTerm, setSearchTerm] = useState('');

	// Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(10);

	// Function to handle filter selection - allows multiple selections
	const toggleFilter = (type) => {
		if (selectedFilters.includes(type)) {
			// If already selected, remove it
			setSelectedFilters(selectedFilters.filter(filter => filter !== type));
		} else {
			// If not selected, add it
			setSelectedFilters([...selectedFilters, type]);
		}
		// Reset to first page when filters change
		setCurrentPage(1);
	};

	// Function to get filtered items
	const getFilteredItems = () => {
		return purchaseHistory
			.filter(item => {
				if (selectedFilters.length === 0) return true;
				return selectedFilters.includes(item.type.toLowerCase());
			})
			.filter(item => {
				if (!searchTerm) return true;
				return (
					item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item.id.toLowerCase().includes(searchTerm.toLowerCase())
				);
			});
	};

	// Function to handle page change
	const goToNextPage = () => {
		const filteredItems = getFilteredItems();
		const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
		if (currentPage < totalPages) {
			setCurrentPage(currentPage + 1);
		}
	};

	const goToPreviousPage = () => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1);
		}
	};

	// Function to handle items per page change
	const handleItemsPerPageChange = (e) => {
		setItemsPerPage(Number(e.target.value));
		setCurrentPage(1); // Reset to first page when changing items per page
	};

	const Courses = CourseListData;
	const Books = BooksData;

	return (
		<div className="min-h-screen pt-24">
			<div>
				<div className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
					<h1 className="text-3xl md:text-4xl font-bold mb-8">My learnings</h1>
					<div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-2">
						<div className="col-span-1 md:col-span-5 bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-xl">
							<div className="bg-white/10 backdrop-blur-[44px] rounded-xl p-4 h-full">
								<div>
  <div className="text-center">
    <div className="mb-2">
      <IconFolderOpen size={40} className='mx-auto font-light' />
      {/* <img 
        src="/svg/folder_icon.svg" 
        alt="No courses" 
        className="w-20 h-20 mx-auto opacity-30"
      /> */}
    </div>
    <h2 className="text-1xl font-medium mb-4">
      You haven&apos;t enrolled in any courses yet.
    </h2>
    <Link
      to="/dashboard?page=courses"
      className="inline-flex items-center px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      Browse Courses
      <IconChevronRight size={18} className="ml-2" />
    </Link>
  </div>
</div>
								{false && <div className="flex items-center gap-4 mt-auto h-full">
									<div className="min-w-[140px] aspect-square rounded-lg overflow-hidden flex-shrink-0">
										<img src="/images/course_image.jpg" alt="Course" className="w-full h-full object-cover" />
									</div>
									<div className="flex-1 h-full flex flex-col justify-between">
										<div className='flex justify-between items-center gap-6'>
											<div className="mb-4">
												<p className="text-sm text-white/60 mb-1">Recently played</p>
												<h3 className="font-medium text-lg">{recentCourse.title}</h3>
											</div>
											<button className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
												<IconChevronRight size={18} className="text-black" />
											</button>
										</div>
										<div>
											<p className="text-sm text-white/60 mb-2">Course progress</p>
											<div className="h-2 bg-white/10 rounded-full overflow-hidden mb-1">
												<div
													className="h-full bg-blue-500"
													style={{ width: `${recentCourse.progress}%` }}
												></div>
											</div>
											<p className="text-xs text-white/60">{recentCourse.progress}% completed</p>
										</div>
									</div>
								</div>}
							</div>
						</div>
						{/* Stats Cards */}
						<div className="col-span-1 md:col-span-7 grid grid-cols-2 gap-4">
							{stats.map((stat, index) => (
								<div key={index} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-xl">
									<div className="bg-white/10 backdrop-blur-[44px] rounded-xl p-6 py-4 h-full flex md:items-center flex-col gap-3 md:flex-row">
										<div className="mr-4">
											<div
												className={`w-12 h-12 rounded-lg flex items-center justify-center`}
												style={{ backgroundColor: stat.color }}
											>
												<img src={stat.icon} alt={stat.label} className="w-6 h-6" />
											</div>
										</div>
										<div>
											<h3 className="font-bold text-2xl">{stat.value}</h3>
											<p className="text-sm text-white/60">{stat.label}</p>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Dashboard Tabs */}
				<div className='bg-dark-100 pt-12 md:pt-28 sticky top-0 z-[10]'>
					<div className="max-w-7xl mx-auto px-4 md:px-8">
						<div className="flex overflow-x-auto hide-scrollbar">
							{['Overview', 'Courses', 'Books', 'Purchase History', 'Settings'].map((tab) => (
								<Link
									key={tab}
									to={`/dashboard?page=${tab.toLowerCase()}`}
									prefetch="intent"
									className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
										activeTab === tab.toLowerCase()
											? 'text-white border-b-4 border-white bg-white/10'
											: 'text-white/60 hover:text-white/80'
									}`}
								>
									{tab}
								</Link>
							))}
						</div>
					</div>
				</div>

				<div className="mb-12 bg-white text-black pb-24 px-4 md:px-8">
					{/* Overview Tab */}
					{activeTab === 'overview' && (
						<>
							{/* Recently Viewed Programs */}
							<div className="max-w-7xl mx-auto py-20">
									{recentPrograms.length === 0 ? (
										<>
											<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
												<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center">
													<h3 className="font-medium text-lg mb-2">Start Your Learning Journey Today!</h3>
													<p className="text-gray-600 mb-4">
														Ready to expand your skills and elevate your brand? Explore our programs and take the first step in your professional growth journey with Dr. Jerome Joseph.													</p>
													<Link 
														to="/dashboard?page=courses" 
														className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
													>
														Browse Courses
														<IconChevronRight size={18} />
													</Link>
												</div>
											</div>
										</>
									):
									(
										<>
											<div className="flex justify-between items-center mb-6">
												<h2 className="text-xl font-bold">Recently viewed programs</h2>
												<Link to="/dashboard?page=programs" prefetch="intent" className="text-sm">View all programs</Link>
											</div>
											<div className="space-y-6">
												{recentPrograms.map((program, index) => (
													<div key={index} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
														<div className="bg-[#F5F9FB] rounded-2xl p-6">
															<div className="flex items-center gap-4">
																<div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0">
																	<img src={program.image} alt={program.title} className="w-full h-full object-cover" />
																</div>
																<div className="flex-1">
																	<div className='flex items-start justify-between'>
																		<div>
																			<p className="text-xs mb-1">Started: {program.startDate}</p>
																			<h3 className="font-medium text-base mb-2">{program.title}</h3>
																		</div>
																		<div>
																			<button className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
																				<IconChevronRight size={18} className="text-white" />
																			</button>
																		</div>
																	</div>
																	<p className="text-xs mb-1">Course progress</p>
																	<div className='flex gap-4 items-center'>
																		<div className="h-1.5 bg-[#0066CC1A] rounded-full overflow-hidden flex-1">
																			<div
																				className="h-full bg-blue-500"
																				style={{ width: `${program.progress}%` }}
																			></div>
																		</div>
																		<div className="text-right flex-shrink-0 w-[90px]">
																			{program.progress > 0 ? (
																				<p className="text-xs">{program.progress}% completed</p>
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
										</>
									)}
							</div>

						</>
					)}

					{/* Programs Tab */}
					{activeTab === 'courses' && (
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
												{Courses.map((course, index) => (
													<div key={index} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
														<div className="bg-[#F5F9FB] rounded-2xl p-6 h-full">
															<div className="flex flex-col h-full">
																<div className="mb-4 h-48 overflow-hidden rounded-lg">
																	<img src={course.imgSrc} alt={course.title} className="w-full h-full object-cover" />
																</div>
																<div className="flex-1">
																	<h3 className="font-medium text-lg mb-2">{course.title}</h3>
																	<p className="text-sm text-gray-600 mb-4">{course.description}</p>
																</div>
																<button className="w-8 h-8 rounded-full bg-black flex items-center justify-center self-end">
																	<IconChevronRight size={18} className="text-white" />
																</button>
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
									{Courses.map((item, index) => (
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
															<Link to={`/order/${item.id}`} prefetch="intent">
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
					)}

					{/* Books Tab */}
					{activeTab === 'books' && (
						<div>
							<div className="max-w-7xl mx-auto py-20">
								<h2 className="text-xl font-bold mb-8">Your Books</h2>
								{purchasedBooks.length === 0 ? (
									<>
										<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
											<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center w-full">
												<h3 className="font-medium text-lg mb-2">You haven’t purchased in any books yet.</h3>
											</div>
										</div>
									</>
								):(
									<>
										<div>
											<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
												{purchasedBooks.map((book, index) => (
													<div key={index} className="p-[1.5px] rounded-2xl">
														<div className="bg-[#F5F9FB] rounded-2xl p-6 h-full">
															<div className="flex justify-center mb-4">
																<img src={book.image} alt={book.title} className="h-48 object-contain" />
															</div>
															<div className='flex justify-between items-center'>
																<div>
																	<h3 className="font-medium text-lg mb-1">{book.title}</h3>
																	<p className="">{book.author}</p>
																</div>
																<div className="mt-4 flex justify-end">
																	<button className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
																		<IconArrowBarToDown color="white" size={18} />
																	</button>
																</div>
															</div>
														</div>
													</div>
												))}
											</div>
										</div>
									</>
								)}
							</div>
							<div className="max-w-7xl mx-auto pb-20">
								<h2 className="text-xl font-bold mb-8">All Books</h2>
								<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
									{Books.map((item, index) => (
										<div key={index} className="p-[1.5px] rounded-2xl py-3">
											<div className=" w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(134,182,255,0.3)]">
												<div className="rounded-2xl h-full p-4 md:p-6 bg-[#F5F9FB] w-full flex flex-col justify-between">
													<div>
														<div className="overflow-hidden mb-4 md:mb-6">
															<img src={item.imgSrc} alt={item.title} className="h-[243px] m-auto" />
														</div>
														<p className="font-medium text-md md:text-xl mb-2">
															{item.title}
														</p>
													</div>
													<div className="flex justify-between items-center">
														<div className="flex gap-4 items-center">
															{item?.soldOut ? <>
																<Button text="Buy now" size="small" customclassName="opacity-50 cursor-not-allowed disabled no-pointer-events" />
															</>:<>
																<Link to={`/order/${item.id}`} prefetch="intent">
																	<Button text="Buy now" size="small" />
																</Link>
															</>}
															{item?.soldOut ? <>
															</>:<>
																<div>
																	<p className="font-semibold text-md md:text-lg">
																		${item.price}
																	</p>
																</div>
															</>}
														</div>
														{item?.soldOut ? <>
															<div className="text-yellow-500 text-sm">New editions in progress</div>
														</>:<>
															<Button text="View detail" size="smallin" onClick={() => openPopup(item)} />
														</>}
													</div>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
					)}

					{/* Purchase History Tab */}
					{activeTab === 'purchase history' && (
						<div className="max-w-7xl mx-auto py-20">
							<h2 className="text-xl font-bold mb-8">Purchase history</h2>
							{purchaseHistory.length === 0 ? (
								<>
									<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
										<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center w-full">
											<h3 className="font-medium text-lg mb-2">You don't have any payment history yet.</h3>
										</div>
									</div>
								</>
								):(
								<>
									{/* Search and Filter */}
									<div className="flex items-center mb-6 gap-6">
										<div className="relative min-w-[36%]">
											<input type="text"
												value={searchTerm}
												onChange={(e) => setSearchTerm(e.target.value)}
												id="hs-floating-underline-input-search"
												className={clsx(inputFloatingClasses, 'pe-7 !border-black')} placeholder="Search transactions"/>
											<label htmlFor="hs-floating-underline-input-search" className={clsx(labelFloatingClasses, "!text-black")}>Search transactions</label>
											<IconSearch className="absolute right-0 top-0 translate-y-2/3 opacity-80 cursor-pointer" width={18} />
										</div>
										<div className="relative">
											<button
												data-filter-button
												onClick={(e) => {
													e.stopPropagation();
													document.getElementById('filterDropdown').classList.toggle('hidden');
												}}
											>
											<div className="flex flex-row items-center gap-6">
												<div className="opacity-60 text-sm">
													Filter
												</div>
												<img src="/svg/filter_icon_black.svg" alt="" className="cursor-pointer" />
											</div>
											</button>
											<div id="filterDropdown" className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-[5] hidden dropdown-menu">
												<div className="p-4 text-gray-500">
													<label className="flex items-center space-x-2 mb-2">
														<input
															type="checkbox"
															checked={selectedFilters.includes('book')}
															onChange={() => toggleFilter('book')}
															className="h-4 w-4 text-blue-600"
														/>
														<span>Book</span>
													</label>
													<label className="flex items-center space-x-2 mb-2">
														<input
															type="checkbox"
															checked={selectedFilters.includes('program')}
															onChange={() => toggleFilter('program')}
															className="h-4 w-4 text-blue-600"
														/>
														<span>Program</span>
													</label>
													<label className="flex items-center space-x-2">
														<input
															type="checkbox"
															checked={selectedFilters.includes('course')}
															onChange={() => toggleFilter('course')}
															className="h-4 w-4 text-blue-600"
														/>
														<span>Course</span>
													</label>
												</div>
											</div>
										</div>
									</div>
									{/* Purchase History Table */}
									<div className="overflow-x-auto">
										<table className="min-w-full bg-white">
											<thead>
												<tr className="bg-blue-600 text-white">
													<th className="py-4 px-6 text-left font-medium">
														Product name
													</th>
													<th className="py-4 px-6 text-left font-medium">Product type</th>
													<th className="py-4 px-6 text-left font-medium">Date</th>
													<th className="py-4 px-6 text-left font-medium">
														Amount
													</th>
													<th className="py-4 px-6 text-left font-medium">
														Order ID
													</th>
													<th className="py-4 px-6 text-left font-medium">Receipt</th>
												</tr>
											</thead>
											<tbody>
												{(() => {
													// Get filtered items using the shared function
													const filteredItems = getFilteredItems();
													// Get current page items
													const indexOfLastItem = currentPage * itemsPerPage;
													const indexOfFirstItem = indexOfLastItem - itemsPerPage;
													const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
													return currentItems.map((item, index) => (
														<tr
															key={index}
															className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
														>
															<td className="py-4 px-6 border-t">{item.product}</td>
															<td className="py-4 px-6 border-t">{item.type}</td>
															<td className="py-4 px-6 border-t">{item.date}</td>
															<td className="py-4 px-6 border-t">{item.amount}</td>
															<td className="py-4 px-6 border-t">{item.id}</td>
															<td className="py-4 px-6 border-t">
																<button
																	onClick={() => console.log(`Download receipt for ${item.id}`)}
																	className="text-blue-600 hover:underline"
																>
																	Download
																</button>
															</td>
														</tr>
													));
												})()}
											</tbody>
										</table>
									</div>
									{/* Pagination */}
									<div className="flex justify-between items-center mt-6">
										<div className="text-sm text-gray-600">
											{(() => {
												const filteredItems = getFilteredItems();
												if (filteredItems.length > 0) {
													const start = (currentPage - 1) * itemsPerPage + 1;
													const end = Math.min(currentPage * itemsPerPage, filteredItems.length);
													return `${start} - ${end} of ${filteredItems.length}`;
												} else {
													return "0 - 0 of 0";
												}
											})()}
										</div>
										<div className="flex items-center gap-4">
											<select
												className={clsx(inputFloatingClasses, '!text-black !border-black')}
												value={itemsPerPage}
												onChange={handleItemsPerPageChange}
											>
												<option value={10}>10</option>
												<option value={20}>20</option>
												<option value={50}>50</option>
											</select>
											<div className="flex gap-4">
												<button
													className="relative h-9 w-9 rounded-full bg-dark-100/10 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
													onClick={goToPreviousPage}
													disabled={currentPage === 1}
													style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
												>
													<IconChevronLeft className="h-4 w-4 text-black" />
												</button>
												<button
													className="relative h-9 w-9 rounded-full bg-dark-100/10 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
													onClick={goToNextPage}
													disabled={(() => {
														const filteredItems = getFilteredItems();
														return currentPage >= Math.ceil(filteredItems.length / itemsPerPage);
													})()}
													style={{ opacity: (() => {
														const filteredItems = getFilteredItems();
														return currentPage >= Math.ceil(filteredItems.length / itemsPerPage) ? 0.5 : 1;
													})() }}
												>
													<IconChevronRight className="h-4 w-4 text-black" />
												</button>
											</div>
										</div>
									</div>
								</>
							)}
						</div>
					)}

					{/* Settings Tab */}
					{activeTab === 'settings' && (
						<div className="bg-white">
							<SettingsPage user={user} profile={profile} setProfile={setProfile} />
						</div>
					)}
				</div>

			</div>
				<PopupOverlay isOpen={isPopupOpen} onClose={() => closePopup()}>
					<BookDescriptionPopup book={popupData} />
				</PopupOverlay>
		</div>
	);
}
