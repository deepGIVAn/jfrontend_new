import { useRouteLoaderData } from "react-router";
import { useEffect, useState, useRef } from "react";
import { IconEye, IconFilter, IconChevronDown, IconMail, IconPhone, IconUser, IconCalendar, IconMessageCircle } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import clsx from "clsx";
import { useContactService } from "../../services/contactService";
import { format, parseISO, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays, subWeeks, subMonths, isWithinInterval } from "date-fns";
import { API_URL } from "../../env";

export default function AdminEnquiresPage() {
	// Define enquiry type arrays first
	const enquiryAll = ['default', 'enquiry', 'keynotes_form', 'masterclass_form', 'coaching_form', 'advisory_form', 'ultimate_brand_checklist', 'personal_brand_blueprint', 'ai_use_cases', 'ai_use_cases_landing', 'ultimate_personal_brand_checklist', 'ultimate_personal_brand_checklist_landing', 'cara_chat'];
	const enquiryContact = ['default'];
	const enquiryMetting = ['enquiry'];
	const enquiryCaraAi = ['keynotes_form', 'masterclass_form', 'coaching_form', 'advisory_form'];
	const enquiryFreeGifts = ['ultimate_brand_checklist', 'personal_brand_blueprint', 'ai_use_cases', 'ai_use_cases_landing', 'ultimate_personal_brand_checklist', 'ultimate_personal_brand_checklist_landing'];
	const enquiryCaraChat = ['cara_chat'];

	// Readable labels for stored enquiry types (unknown types fall back to the raw value with spaces)
	const ENQUIRY_TYPE_LABELS = {
		default: 'Contact',
		enquiry: 'Meeting Planner',
		keynotes_form: 'CARA Keynotes Form',
		masterclass_form: 'CARA Masterclass Form',
		coaching_form: 'CARA Coaching Form',
		advisory_form: 'CARA Advisory Form',
		all_forms: 'All Forms',
		ultimate_brand_checklist: 'Ultimate Brand Checklist',
		personal_brand_blueprint: 'Personal Brand Blueprint',
		personal_brand_checklist: 'Personal Brand Checklist',
		ai_use_cases: 'AI Use Cases',
		ai_use_cases_landing: 'AI Use Cases (Landing)',
		ultimate_personal_brand_checklist: 'Ultimate Personal Brand Checklist',
		ultimate_personal_brand_checklist_landing: 'Ultimate Personal Brand Checklist (Landing)',
		cara_chat: 'CARA Chat Sign-up',
	};
	const getEnquiryTypeLabel = (type) => {
		if (!type) return 'General';
		return ENQUIRY_TYPE_LABELS[type.toLowerCase().trim()] || type.replace(/_/g, ' ');
	};

	const LIMIT = 10;

	const [enquiries, setEnquiries] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const { getAllEnquiries } = useContactService();
	const { user } = useRouteLoaderData("routes/admin");
	const [selectedEnquiry, setSelectedEnquiry] = useState(null);
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [filterType, setFilterType] = useState(enquiryAll);
	const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
	const [dateFilter, setDateFilter] = useState('all');
	const [isDateFilterDropdownOpen, setIsDateFilterDropdownOpen] = useState(false);
	const [exportLoading, setExportLoading] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [paginationInfo, setPaginationInfo] = useState({ total: 0, totalPages: 0 });

	// A type or date filter has to look at every enquiry, not only the 10 rows of the
	// current page, so while one is active the full list is loaded and paged in the browser.
	const isFiltered = JSON.stringify(filterType) !== JSON.stringify(enquiryAll) || dateFilter !== 'all';
	const loadedAllRef = useRef(false);

	async function fetchEveryEnquiry() {
		const all = [];
		for (let page = 1; page <= 200; page += 1) {
			const response = await getAllEnquiries({ user, page, limit: 100 });
			const rows = response?.data?.data;
			if (response?.status !== 200 || !Array.isArray(rows) || rows.length === 0) break;
			all.push(...rows);
			if (page >= (response.data.pagination?.totalPages ?? 1)) break;
		}
		return all;
	}

	useEffect(() => {
		async function getEnq() {
			// Already holding the full list: changing page or filter needs no new request.
			if (isFiltered && loadedAllRef.current) return;
			setIsLoading(true);
			try {
				if (isFiltered) {
					setEnquiries(await fetchEveryEnquiry());
					loadedAllRef.current = true;
					return;
				}
				loadedAllRef.current = false;
				const response = await getAllEnquiries({ user, page: currentPage, limit: LIMIT });
				if (response?.status === 200) {
					const data = response?.data;
					if (data && Array.isArray(data?.data)) {
						setEnquiries(data.data);
						if (data.pagination) {
							setPaginationInfo(data.pagination);
						}
					} else {
						setEnquiries([]);
					}
				} else {
					setEnquiries([]);
				}
			} catch (error) {
				console.error('Error fetching enquiries:', error);
				setEnquiries([]);
			} finally {
				setIsLoading(false);
			}
		}
		getEnq();
	}, [currentPage, isFiltered]);

	useEffect(() => {
		setCurrentPage(1);
	}, [filterType, dateFilter]);

	// Filter options based on enquiry types
	const filterOptions = [
		{ value: enquiryAll, label: "All Enquiries" },
		{ value: enquiryContact, label: "Contact Enquiries" },
		{ value: enquiryMetting, label: "Meeting Planner Enquiries" },
		{ value: enquiryCaraAi, label: "Cara AI Enquiries" },
		{ value: enquiryFreeGifts, label: "Free Gifts Enquiries" },
		{ value: enquiryCaraChat, label: "CARA Chat Sign-ups" },
	];

	// Date filter options
	const dateFilterOptions = [
		{ value: 'all', label: 'All Time' },
		{ value: 'today', label: 'Today' },
		{ value: 'yesterday', label: 'Yesterday' },
		{ value: 'this_week', label: 'This Week' },
		{ value: 'last_week', label: 'Last Week' },
		{ value: 'this_month', label: 'This Month' },
		{ value: 'last_month', label: 'Last Month' },
		{ value: 'last_7_days', label: 'Last 7 Days' },
		{ value: 'last_30_days', label: 'Last 30 Days' },
		{ value: 'last_90_days', label: 'Last 90 Days' },
	];

	// Helper function to parse dates safely
	const parseDate = (dateString) => {
		if (!dateString) return null;
		try {
			return parseISO(dateString);
		} catch {
			return null;
		}
	};

	// Function to check if a date matches the filter using date-fns
	const isDateInRange = (dateString, filter) => {
		if (filter === 'all') return true;
		
		const date = parseDate(dateString);
		if (!date) return false;
		
		const now = new Date();
		const today = startOfDay(now);
		
		switch (filter) {
			case 'today': {
				return date >= today;
			}
			case 'yesterday': {
				const yesterday = startOfDay(subDays(now, 1));
				const yesterdayEnd = endOfDay(subDays(now, 1));
				return isWithinInterval(date, { start: yesterday, end: yesterdayEnd });
			}
			case 'this_week': {
				const weekStart = startOfWeek(now);
				return date >= weekStart;
			}
			case 'last_week': {
				const lastWeekStart = startOfWeek(subWeeks(now, 1));
				const lastWeekEnd = endOfWeek(subWeeks(now, 1));
				return isWithinInterval(date, { start: lastWeekStart, end: lastWeekEnd });
			}
			case 'this_month': {
				const monthStart = startOfMonth(now);
				return date >= monthStart;
			}
			case 'last_month': {
				const lastMonthStart = startOfMonth(subMonths(now, 1));
				const lastMonthEnd = endOfMonth(subMonths(now, 1));
				return isWithinInterval(date, { start: lastMonthStart, end: lastMonthEnd });
			}
			case 'last_7_days': {
				const sevenDaysAgo = subDays(today, 7);
				return date >= sevenDaysAgo;
			}
			case 'last_30_days': {
				const thirtyDaysAgo = subDays(today, 30);
				return date >= thirtyDaysAgo;
			}
			case 'last_90_days': {
				const ninetyDaysAgo = subDays(today, 90);
				return date >= ninetyDaysAgo;
			}
			default:
				return true;
		}
	};

	// Filter enquiries based on selected type and date
	const matchingEnquiries = Array.isArray(enquiries) ? enquiries.filter(enquiry => {
		// Type filter
		let typeMatch = true;
		if (JSON.stringify(filterType) !== JSON.stringify(enquiryAll)) {
			const enquiryType = enquiry.type || 'default';
			const normalizedType = enquiryType.toLowerCase().trim();
			typeMatch = filterType.includes(normalizedType);
		}
		
		// Date filter
		const dateMatch = isDateInRange(enquiry.createdAt || enquiry.date, dateFilter);
		
		// Debug log to see what's being compared
		// console.log('Filtering:', { 
		// 	enquiryType: enquiry.type, 
		// 	filterType, 
		// 	typeMatch,
		// 	date: enquiry.createdAt || enquiry.date,
		// 	dateFilter,
		// 	dateMatch,
		// 	finalResult: typeMatch && dateMatch
		// });
		
		return typeMatch && dateMatch;
	}) : [];
	const filteredEnquiries = isFiltered
		? matchingEnquiries.slice((currentPage - 1) * LIMIT, currentPage * LIMIT)
		: matchingEnquiries;
	const pageInfo = isFiltered
		? { total: matchingEnquiries.length, totalPages: Math.ceil(matchingEnquiries.length / LIMIT) }
		: paginationInfo;

	const getPageNumbers = () => {
		const { totalPages } = pageInfo;
		if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
		if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
		if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
		return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
	};

	const handleViewDetails = (enquiry) => {
		setSelectedEnquiry(enquiry);
		setIsPopupOpen(true);
	};

	const formatDate = (dateString) => {
		if (!dateString) return "N/A";
		try {
			// Parse the UTC date string and format it to local timezone
			const date = parseISO(dateString);
			return format(date, 'MMM dd, yyyy • hh:mm a');
		} catch {
			return "N/A";
		}
	};

	const getEnquiryTypeColor = (type) => {
		const colors = {
			"keynotes": "bg-blue-100 text-blue-800",
			"masterclasses": "bg-purple-100 text-purple-800",
			"coaching": "bg-green-100 text-green-800",
			"strategic advisory": "bg-orange-100 text-orange-800",
			"meeting": "bg-indigo-100 text-indigo-800",
			"others": "bg-gray-100 text-gray-800",
			"ai_use_cases": "bg-blue-100 text-blue-800",
			"ai_use_cases_landing": "bg-amber-100 text-amber-800",
			"ultimate_personal_brand_checklist": "bg-blue-100 text-blue-800",
			"ultimate_personal_brand_checklist_landing": "bg-amber-100 text-amber-800",
			"cara_chat": "bg-rose-100 text-rose-800"
		};
		return colors[type?.toLowerCase()] || "bg-gray-100 text-gray-800";
	};

	const handleDownloadExcel = async () => {
		setExportLoading(true);
		try {
			const response = await fetch(`${API_URL}/contacts/export-contacts`, {
				method: 'GET',
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			if (!response.ok) throw new Error('Failed to download');
			const blob = await response.blob();
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'enquiries.xlsx';
			document.body.appendChild(a);
			a.click();
			a.remove();
			window.URL.revokeObjectURL(url);
		} catch (error) {
			console.log("Error downloading Excel:", error);
		} finally {
			setExportLoading(false);
		}
	}

	return (
		<div>
			<div className="flex justify-between items-center mb-6">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Enquiries Management</h1>
					<p className="text-gray-600 mt-1">Manage and view all customer enquiries</p>
				</div>
				
				{/* Filter Controls */}
				<div className="flex flex-col md:flex-row gap-3 w-full md:w-auto md:items-center">
					<button
						onClick={() => handleDownloadExcel()}
						className="bg-green-700 hover:bg-green-800 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md transition-colors flex items-center justify-center"
						style={{ minWidth: 120 }}
						disabled={exportLoading}
					>
						{exportLoading ? (
						<span className="flex items-center">
							<svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
							<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
							<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
							</svg>
							Exporting...
						</span>
						) : (
						"Export to Excel"
						)}
					</button>
					{/* Date Filter Dropdown */}
					<div className="relative">
						<button
							onClick={() => setIsDateFilterDropdownOpen(!isDateFilterDropdownOpen)}
							className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
						>
							<IconCalendar size={18} />
							<span className="text-sm font-medium">
								{dateFilterOptions.find(opt => opt.value === dateFilter)?.label || "All Time"}
							</span>
							<IconChevronDown size={16} className={`transition-transform ${isDateFilterDropdownOpen ? 'rotate-180' : ''}`} />
						</button>
						
						{isDateFilterDropdownOpen && (
							<div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
								{dateFilterOptions.map((option) => (
									<button
										key={option.value}
										onClick={() => {
											setDateFilter(option.value);
											setIsDateFilterDropdownOpen(false);
										}}
										className={clsx(
											"w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
											dateFilter === option.value ? "bg-purple-50 text-purple-700 font-medium" : "text-gray-700"
										)}
									>
										{option.label}
									</button>
								))}
							</div>
						)}
					</div>

					{/* Type Filter Dropdown */}
					<div className="relative">
						<button
							onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
							className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
						>
							<IconFilter size={18} />
							<span className="text-sm font-medium">
								{filterOptions.find(opt => JSON.stringify(opt.value) === JSON.stringify(filterType))?.label || "All Enquiries"}
							</span>
							<IconChevronDown size={16} className={`transition-transform ${isFilterDropdownOpen ? 'rotate-180' : ''}`} />
						</button>
						
						{isFilterDropdownOpen && (
							<div className="absolute right-0 mt-2 w-60 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
								{filterOptions.map((option) => (
									<button
										key={JSON.stringify(option.value)}
										onClick={() => {
											setFilterType(option.value);
											setIsFilterDropdownOpen(false);
										}}
										className={clsx(
											"w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
											JSON.stringify(filterType) === JSON.stringify(option.value) ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
										)}
									>
										{option.label}
									</button>
								))}
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Loading State */}
			{isLoading ? (
				<div className="flex items-center justify-center py-12">
					<div className="text-center">
						<div className="relative w-16 h-16 mx-auto mb-4">
							<div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
							<div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
						</div>
						<p className="text-gray-600 font-medium">Loading enquiries...</p>
						<p className="text-sm text-gray-500 mt-1">Please wait while we fetch your data</p>
					</div>
				</div>
			) : (
				<>
			{/* Statistics */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Total Enquiries</p>
							<p className="text-2xl font-bold text-gray-900">{paginationInfo.total || 0}</p>
						</div>
						<IconMail className="text-blue-500" size={24} />
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Filtered Results</p>
							<p className="text-2xl font-bold text-gray-900">{matchingEnquiries.length}</p>
						</div>
						<IconFilter className="text-green-500" size={24} />
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">This Month</p>
							<p className="text-2xl font-bold text-gray-900">
								{Array.isArray(enquiries) ? enquiries.filter(enq => {
									const date = parseDate(enq.createdAt);
									if (!date) return false;
									const now = new Date();
									return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
								}).length : 0}
							</p>
						</div>
						<IconCalendar className="text-purple-500" size={24} />
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Recent (7 days)</p>
							<p className="text-2xl font-bold text-gray-900">
								{Array.isArray(enquiries) ? enquiries.filter(enq => {
									const date = parseDate(enq.createdAt);
									if (!date) return false;
									const weekAgo = new Date();
									weekAgo.setDate(weekAgo.getDate() - 7);
									return date >= weekAgo;
								}).length : 0}
							</p>
						</div>
						<IconUser className="text-orange-500" size={24} />
					</div>
				</div>
			</div>

			{/* Enquiries Table */}
			<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 border-b border-gray-200">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Enquiry Type</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required Help</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{filteredEnquiries.length > 0 ? (
								filteredEnquiries.map((enquiry, index) => (
									<tr key={enquiry._id || index} className="hover:bg-gray-50 transition-colors">
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="flex items-center">
												<div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
													<IconUser size={16} className="text-blue-600" />
												</div>
												<div>
													<div className="text-sm font-medium text-gray-900">
														{enquiry.fullName || enquiry.name || 'N/A'}
													</div>
												</div>
											</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm text-gray-900">{enquiry.email || 'N/A'}</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm text-gray-900">{enquiry.phoneNumber || enquiry.phone || 'N/A'}</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<span className={clsx(
												"inline-flex px-2 py-1 text-xs font-semibold rounded-full",
												getEnquiryTypeColor(enquiry.type)
											)}>
												{getEnquiryTypeLabel(enquiry.type)}
											</span>
										</td>
										<td className="px-6 py-4">
											<div className="text-sm text-gray-900 max-w-xs truncate">
												{enquiry.message || enquiry.subject || 'No details provided'}
											</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
											{formatDate(enquiry.createdAt || enquiry.date)}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
											<button
												onClick={() => handleViewDetails(enquiry)}
												className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors"
											>
												<IconEye size={16} />
												View Details
											</button>
										</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan="7" className="px-6 py-12 text-center text-gray-500">
										<div className="flex flex-col items-center">
											<IconMail size={48} className="text-gray-300 mb-4" />
											<p className="text-lg font-medium">No enquiries found</p>
											<p className="text-sm">
												{JSON.stringify(filterType) === JSON.stringify(enquiryAll) && dateFilter === 'all'
													? "No enquiries have been submitted yet." 
													: `No enquiries found for the selected filters.`
												}
											</p>
										</div>
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{pageInfo.totalPages > 1 && (
				<div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-gray-200 bg-white rounded-b-lg gap-3">
					<p className="text-sm text-gray-700">
						Showing <span className="font-medium">{((currentPage - 1) * LIMIT) + 1}</span>–<span className="font-medium">{Math.min(currentPage * LIMIT, pageInfo.total)}</span> of <span className="font-medium">{pageInfo.total}</span> results
					</p>
					<div className="flex items-center gap-1">
						<button
							onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
							disabled={currentPage === 1}
							className="px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
						>
							Previous
						</button>
						{getPageNumbers().map((pageNum, idx) => (
							pageNum === '...' ? (
								<span key={`ellipsis-${idx}`} className="px-2 text-gray-500 text-sm">...</span>
							) : (
								<button
									key={pageNum}
									onClick={() => setCurrentPage(pageNum)}
									className={clsx(
										"px-3 py-1.5 text-sm border rounded-md transition-colors",
										currentPage === pageNum
											? "bg-blue-600 text-white border-blue-600 font-medium"
											: "border-gray-300 hover:bg-gray-50 text-gray-700"
									)}
								>
									{pageNum}
								</button>
							)
						))}
						<button
							onClick={() => setCurrentPage(p => Math.min(pageInfo.totalPages, p + 1))}
							disabled={currentPage === pageInfo.totalPages}
							className="px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
						>
							Next
						</button>
					</div>
				</div>
			)}

			{/* Popup Overlay for Details */}
			<PopupOverlayWhite isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} fullScreen={true}>
				{selectedEnquiry && (
					<div className="max-w-2xl w-full">
						<div className="mb-6">
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Enquiry Details</h2>
							<div className="flex items-center gap-2">
								<span className={clsx(
									"inline-flex px-3 py-1 text-sm font-semibold rounded-full",
									getEnquiryTypeColor(selectedEnquiry.type)
								)}>
									{getEnquiryTypeLabel(selectedEnquiry.type)}
								</span>
								<span className="text-sm text-gray-500">
									{formatDate(selectedEnquiry.createdAt || selectedEnquiry.date)}
								</span>
							</div>
						</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
	<div className="space-y-4">
	{selectedEnquiry.fullName || selectedEnquiry.name ? (
		<div className="flex items-start gap-3">
		<IconUser size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Full Name</p>
			<p className="text-gray-900">{selectedEnquiry.fullName || selectedEnquiry.name}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.email ? (
		<div className="flex items-start gap-3">
		<IconMail size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Email</p>
			<p className="text-gray-900">{selectedEnquiry.email}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.phoneNumber || selectedEnquiry.phone ? (
		<div className="flex items-start gap-3">
		<IconPhone size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Phone Number</p>
			<p className="text-gray-900">{selectedEnquiry.phoneNumber || selectedEnquiry.phone}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.event_type ? (
		<div className="flex items-start gap-3">
		<IconMessageCircle size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Event Type</p>
			<p className="text-gray-900">{selectedEnquiry.event_type}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.event_date ? (
		<div className="flex items-start gap-3">
		<IconCalendar size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Event Date</p>
			<p className="text-gray-900">
			{(() => {
				try {
				return format(parseISO(selectedEnquiry.event_date), 'MMM dd, yyyy');
				} catch {
				return selectedEnquiry.event_date;
				}
			})()}
			</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.event_location ? (
		<div className="flex items-start gap-3">
		<IconMessageCircle size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Event Location</p>
			<p className="text-gray-900">{selectedEnquiry.event_location}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.event_description ? (
		<div className="flex items-start gap-3">
		<IconMessageCircle size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Event Description</p>
			<p className="text-gray-900">{selectedEnquiry.event_description}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.organisation ? (
		<div className="flex items-start gap-3">
		<IconUser size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Organisation</p>
			<p className="text-gray-900">{selectedEnquiry.organisation}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.profile ? (
		<div className="flex items-start gap-3">
		<IconUser size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Profile</p>
			<p className="text-gray-900">{selectedEnquiry.profile}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.projectdetails ? (
		<div className="flex items-start gap-3">
		<IconMessageCircle size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Project Details</p>
			<p className="text-gray-900">{selectedEnquiry.projectdetails}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.audience_size ? (
		<div className="flex items-start gap-3">
		<IconUser size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Audience Size</p>
			<p className="text-gray-900">{selectedEnquiry.audience_size}</p>
		</div>
		</div>
	) : null}

	{selectedEnquiry.budget ? (
		<div className="flex items-start gap-3">
		<IconMessageCircle size={20} className="text-gray-400 mt-0.5" />
		<div>
			<p className="text-sm font-medium text-gray-500">Budget</p>
			<p className="text-gray-900">{selectedEnquiry.budget}</p>
		</div>
		</div>
	) : null}
	</div>
</div>

						{selectedEnquiry.message && (
							<div className="mb-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-3">Message</h3>
								<div className="bg-gray-50 rounded-lg p-4">
									<p className="text-gray-700 whitespace-pre-wrap">{selectedEnquiry.message}</p>
								</div>
							</div>
						)}

						{selectedEnquiry.attachmentUrl && (
							<div className="mb-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-3">Attachment</h3>
								<div className="bg-gray-50 rounded-lg p-4">
									<a 
										href={selectedEnquiry.attachmentUrl} 
										target="_blank" 
										rel="noopener noreferrer"
										className="text-blue-600 hover:text-blue-800 underline"
									>
										View Attachment
									</a>
								</div>
							</div>
						)}

						{/* <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
							<button
								onClick={() => setIsPopupOpen(false)}
								className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
							>
								Close
							</button>
							<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
								Mark as Handled
							</button>
						</div> */}
					</div>
				)}
			</PopupOverlayWhite>
			</>
			)}
		</div>
	)
}
