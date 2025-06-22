import { useState, useEffect, useRef } from 'react';
import { IconArrowBarToDown, IconChevronLeft, IconChevronRight, IconCirclePlus, IconSearch, IconCircleChevronDownFilled, IconBook2, IconUserSquare, IconCircleCaretRight } from '@tabler/icons-react';
import { useSearchParams, Link } from '@remix-run/react';
// import SettingsPage from './SettingsPage';
import clsx from 'clsx';
import { inputFloatingClasses, labelFloatingClasses } from '../../lib/utils';
import { useLenis, restartLenis } from '../LenisProvider';
import Button from '../Button';

export default function AdminDashboard({user}) {
	const [searchParams] = useSearchParams();
	const pageParam = searchParams.get('page');
	const lenis = useLenis();
	const [isAddNewOpen, setIsAddNewOpen] = useState(false);
	const addNewRef = useRef(null);

	const [activeTab, setActiveTab] = useState(pageParam || 'insights');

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

	// Handle click outside to close dropdown
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (addNewRef.current && !addNewRef.current.contains(event.target)) {
				setIsAddNewOpen(false);
			}
		};

		document.addEventListener('click', handleClickOutside);
		return () => document.removeEventListener('click', handleClickOutside);
	}, []);

	const stats = [
		{ value: 15, label: "New Sign ups", icon: "/svg/book_icon.svg", color: "#33231E" },
		{ value: 6, label: "Ongoing", icon: "/svg/ongoing_icon.svg", color: "#302F52" },
		{ value: 9, label: "Completed", icon: "/svg/completed_icon.svg", color: "#1E3320" },
		{ value: 241, label: "Hours spent", icon: "/svg/hours_icon.svg", color: "#33281E" }
	];

	// Mock data for the dashboard
	const recentCourse = {
		title: "The LinkedIn personal branding masterclass",
		progress: 67,
		image: "/images/course-instructor.jpg"
	};

	return (
		<div className="min-h-screen pt-24">
			<div>
					<div className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
						<div className='flex flex-row justify-between items-start mb-4'>
							<h1 className="text-3xl md:text-4xl font-bold mb-8">Overview</h1>
							<div className="relative" ref={addNewRef}>
								<Button 
									text={
										<div className='flex gap-2 items-center'>
											<IconCirclePlus size={18} />
											Add new
										</div>
									} 
									size="small"
									onClick={() => setIsAddNewOpen(!isAddNewOpen)}
								/>
								{isAddNewOpen && (
									<div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white border border-gray-100 overflow-hidden z-50">
										<div className="py-1">
											<button
												className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50"
												onClick={() => setIsAddNewOpen(false)}
											>
												<IconBook2 size={16} className="text-gray-600" />
												Book
											</button>
											<button
												className=" w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50"
												onClick={() => setIsAddNewOpen(false)}
											>
												<IconUserSquare size={16} className="text-gray-600" />
												Program
											</button>
											<button
												className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50"
												onClick={() => setIsAddNewOpen(false)}
											>
												<IconCircleCaretRight size={16} className="text-gray-600" />
												Course
											</button>
										</div>
									</div>
								)}
							</div>
						</div>
						<div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-2">
							<div className="col-span-1 md:col-span-5 bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-xl">
								<div className="bg-white/10 backdrop-blur-[44px] rounded-xl p-4 h-full">
									<div className="flex items-center gap-4 mt-auto h-full">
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
									</div>
								</div>
							</div>
							{/* Stats Cards */}
							<div className="col-span-1 md:col-span-7 grid grid-cols-2 gap-4">
								{stats.map((stat, index) => (
									<div key={index} className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-xl">
										<div className="bg-white/10 backdrop-blur-[44px] rounded-xl p-6 py-4 h-full flex items-center">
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
				<div className='bg-dark-100 pt-28 sticky top-0 z-[10]'>
					<div className="max-w-7xl mx-auto px-4 md:px-8">
						<div className="flex overflow-x-auto hide-scrollbar">
							{['Insights', 'Orders', 'Users', 'Product', 'Purchase history', 'Settings'].map((tab) => (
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
				
				<div className="mb-12 bg-white text-black pb-48">
				
				</div>
			</div>
		</div>
	)
}
