import { useState, useEffect } from 'react';
import { IconChevronRight, IconFolderOpen } from '@tabler/icons-react';
import { useSearchParams, Link } from '@remix-run/react';
import SettingsPage from './user/SettingsPage';
import { useLenis, restartLenis } from '../LenisProvider';
import PopupOverlay from '../common/PopupOverlay';
import BookDescriptionPopup from '../common/BookDescriptionPopup';
import Overview from './user/Overview';
import Courses from './user/Courses';
import Books from './user/Books';
import PurchaseHistory from './user/PurchaseHistory';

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
			restartLenis(lenis);
		}
	}, [pageParam]);

	// Restart Lenis when tab changes to recalculate scroll dimensions
	useEffect(() => {
		// Wait a bit for the content to render
		const timer = setTimeout(() => {
			restartLenis(lenis);
		}, 1000);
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
						<Overview user={user} />
					)}

					{/* Programs Tab */}
					{activeTab === 'courses' && (
						<Courses user={user} />
					)}

					{/* Books Tab */}
					{activeTab === 'books' && (
						<Books openPopup={openPopup} user={user} />
					)}

					{/* Purchase History Tab */}
					{activeTab === 'purchase history' && (
						<PurchaseHistory user={user} />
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
