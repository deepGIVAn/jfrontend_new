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
import { useProductService } from '../../services/productService';
import { formatDuration } from '../../lib/utils';
import { usePurchaseService } from '../../services/purchaseService';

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

	// useEffect(() => {
	// 	const handleClickOutside = (event) => {
	// 	const dropdown = document.getElementById('filterDropdown');
	// 	const filterButton = document.querySelector('[data-filter-button]');
	// 	if (dropdown && !dropdown.contains(event.target) && !filterButton.contains(event.target)) {
	// 		dropdown.classList.add('hidden');
	// 	}
	// 	};
	// 	document.addEventListener('mousedown', handleClickOutside);
	// 	return () => document.removeEventListener('mousedown', handleClickOutside);
	// }, []);

	// Books
	const { getActiveProducts } = useProductService();
	const [purchasedBooks, setPurchasedBooks] = useState([]);

	const fetchActiveBooks = async () => {
		if (purchasedBooks.length > 0) return;
		const response = await getActiveProducts({data: { type: 'book' }, user});
		// console.log(response);
		if (response.status == 200) {
			setPurchasedBooks(response?.data?.data || []);
			restartLenis(lenis);
			setTimeout(() => {
				restartLenis(lenis);
			}, 1000);
		}
	}

	useEffect(() => {
		if (!user) return;
		if (purchasedBooks.length > 0) return;
		fetchActiveBooks();
	},[])

	// Courses
	const [enrolledPrograms, setEnrolledPrograms] = useState([]);

	const fetchActiveCourses = async () => {
		if (enrolledPrograms.length > 0) return;
		const response = await getActiveProducts({data: { type: 'course' }, user});
		// console.log(response?.data?.data,  "found");
		if (response.status == 200) {
			setEnrolledPrograms(response?.data?.data || []);
			restartLenis(lenis);
			setTimeout(() => {
				restartLenis(lenis);
			}, 1000);
		}
	}

	useEffect(() => {
		if (!user) return;
		if (enrolledPrograms.length > 0) return;
		fetchActiveCourses();
	},[])

	const { getUserPurchases } = usePurchaseService();
	const [purchaseHistory, setPurchaseHistory] = useState([]);

	const fetchUserPurchases = async () => {
		if (purchaseHistory.length > 0) return;
		const response = await getUserPurchases({ user });
		if (response.status == 200) {
			setPurchaseHistory(response?.data?.data || []);
			restartLenis(lenis);
			setTimeout(() => {
				restartLenis(lenis);
			}, 1000);
		}
	}

	useEffect(() => {
		if (!user) return;
		if (purchaseHistory.length > 0) return;
		fetchUserPurchases();
	},[])

	// Mock data for the dashboard
	// const recentCourse = {
	// 	title: "The LinkedIn personal branding masterclass",
	// 	progress: 67,
	// 	image: "/images/course-instructor.jpg"
	// };

	const stats = [
		{ value: enrolledPrograms.length, label: "Enrolled Courses", icon: "/svg/book_icon.svg", color: "#33231E" },
		{ value: enrolledPrograms.filter(program => program?.courseProgress?.progressPercentage > 0 && program?.courseProgress?.progressPercentage < 99.8).length, label: "Ongoing", icon: "/svg/ongoing_icon.svg", color: "#302F52" },
		{ value: enrolledPrograms.filter(program => program?.courseProgress?.progressPercentage > 99.8).length, label: "Completed", icon: "/svg/completed_icon.svg", color: "#1E3320" },
		{ value: formatDuration(enrolledPrograms.reduce((acc, program) => acc + (program?.courseProgress?.timeSpent || 0), 0)), label: "Hours spent", icon: "/svg/hours_icon.svg", color: "#33281E" }
	];

	return (
		<div className="min-h-screen bg-white">
			<div>
				<div className='bg-dark-100 pt-24'>
					<div className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
						<h1 className="text-3xl md:text-4xl font-bold mb-8">My learnings</h1>
						<div className="grid grid-cols-1 md:grid-cols-12 gap-4">
							<div className="col-span-1 md:col-span-5 bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-xl">
								<div className="bg-white/10 backdrop-blur-[44px] rounded-xl p-4 h-full">
									{enrolledPrograms.length > 0 ? <>
									<div className="flex items-center gap-4 mt-auto h-full">
										<div className="min-w-[140px] aspect-square rounded-lg overflow-hidden flex-shrink-0">
											<img src={`${enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0] && enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0]?.product?.imgSrc}`} alt="Course" className="w-full h-full object-cover max-w-[160px]" />
										</div>
										<div className="flex-1 h-full flex flex-col justify-between">
											<div className='flex justify-between items-center gap-6'>
												<div className="mb-4">
													<p className="text-sm text-white/60 mb-1">Recently played</p>
													{enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0] && <h3 className="font-medium text-lg">{enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0]?.product?.title}</h3>}
												</div>
												<Link to={`/learning/${enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0] && enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0]?.product?._id}`} prefetch="intent" className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
													<IconChevronRight size={18} className="text-black" />
												</Link>
											</div>
											<div>
												<p className="text-sm text-white/60 mb-2">Course progress</p>
												<div className="h-2 bg-white/10 rounded-full overflow-hidden mb-1">
													<div
														className="h-full bg-blue-500"
														style={{ width: `${enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0] && enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0]?.courseProgress?.progressPercentage}%` }}
													></div>
												</div>
												<p className="text-xs text-white/60"><span className='text-white font-bold'>{enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0] && enrolledPrograms.sort((a, b) => new Date(b.courseProgress.lastAccessedAt) - new Date(a.courseProgress.lastAccessedAt))[0]?.courseProgress?.progressPercentage}%</span> completed</p>
											</div>
										</div>
									</div>
					
									</>:<>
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
									</>}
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
									className={`px-6 py-3 text-lg font-semibold whitespace-nowrap ${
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
						<Overview user={user} enrolledPrograms={enrolledPrograms} purchasedBooks={purchasedBooks} />
					)}

					{/* Programs Tab */}
					{activeTab === 'courses' && (
						<Courses user={user} enrolledPrograms={enrolledPrograms} />
					)}

					{/* Books Tab */}
					{activeTab === 'books' && (
						<Books openPopup={openPopup} user={user} purchasedBooks={purchasedBooks} />
					)}

					{/* Purchase History Tab */}
					{activeTab === 'purchase history' && (
						<PurchaseHistory user={user} purchaseHistory={purchaseHistory} />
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
