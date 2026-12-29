import { useRouteLoaderData } from "react-router";
import { useEffect, useState, useRef } from "react";
import { IconEye, IconFilter, IconChevronDown, IconMail, IconPhone, IconUser, IconCalendar, IconMessageCircle, IconBriefcase } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import clsx from "clsx";
import { useGbaEnquiryService } from "../../services/gbaEnquiryService";
import { format, parseISO, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays, subWeeks, subMonths, isWithinInterval } from "date-fns";
import { API_URL } from "../../env";

export default function AdminGbaEnquiresPage() {
	const formTypeAll = ['brand_mastery', 'contact', 'ai_driven_digital', 'future_of_leadership', 'ai_sales_mastery', 'ai_infused_content', 'corporate_training_singapore', 'sales_training_singapore', 'lara_chat', 'lara_chat_enquiry'];
	const formTypeBrandMastery = ['brand_mastery'];
	const formTypeContact = ['contact'];
	const formTypeAiDrivenDigital = ['ai_driven_digital'];
	const formTypeFutureOfLeadership = ['future_of_leadership'];
	const formTypeAiSalesMastery = ['ai_sales_mastery'];
	const formTypeAiInfusedContent = ['ai_infused_content'];
	const formTypeCorporateTrainingSingapore = ['corporate_training_singapore'];
	const formTypeSalesTrainingSingapore = ['sales_training_singapore'];
	const formTypeLaraChat = ['lara_chat'];
	const formTypeLaraChatEnquiry = ['lara_chat_enquiry'];

	// Readable labels for stored form types (unknown types fall back to the raw value with spaces)
	const FORM_TYPE_LABELS = {
		lara_chat: 'LARA Chat Sign-up',
		lara_chat_enquiry: 'LARA Chat Enquiry',
	};
	const getFormTypeLabel = (type) => {
		if (!type) return 'N/A';
		return FORM_TYPE_LABELS[type.toLowerCase().trim()] || type.replace(/_/g, ' ');
	};

	const LIMIT = 10;

	const [enquiries, setEnquiries] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const { getAllGbaEnquiries } = useGbaEnquiryService();
	const { user } = useRouteLoaderData("routes/admin");
	const [selectedEnquiry, setSelectedEnquiry] = useState(null);
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [filterType, setFilterType] = useState(formTypeAll);
	const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
	const [dateFilter, setDateFilter] = useState('all');
	const [isDateFilterDropdownOpen, setIsDateFilterDropdownOpen] = useState(false);
	const [exportLoading, setExportLoading] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [paginationInfo, setPaginationInfo] = useState({ total: 0, totalPages: 0 });

	// A type or date filter has to look at every enquiry, not only the 10 rows of the
	// current page, so while one is active the full list is loaded and paged in the browser.
	const isFiltered = JSON.stringify(filterType) !== JSON.stringify(formTypeAll) || dateFilter !== 'all';
	const loadedAllRef = useRef(false);

	async function fetchEveryEnquiry() {
		const all = [];
		for (let page = 1; page <= 200; page += 1) {
			const response = await getAllGbaEnquiries({ user, page, limit: 100 });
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
				const response = await getAllGbaEnquiries({ user, page: currentPage, limit: LIMIT });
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

	const filterOptions = [
		{ value: formTypeAll, label: "All Enquiries" },
		{ value: formTypeBrandMastery, label: "Brand Mastery" },
		{ value: formTypeContact, label: "Contact" },
		{ value: formTypeAiDrivenDigital, label: "AI Driven Digital" },
		{ value: formTypeFutureOfLeadership, label: "Future of Leadership" },
		{ value: formTypeAiSalesMastery, label: "AI Sales Mastery" },
		{ value: formTypeAiInfusedContent, label: "AI Infused Content" },
		{ value: formTypeCorporateTrainingSingapore, label: "Corporate Training Singapore" },
		{ value: formTypeSalesTrainingSingapore, label: "Sales Training Singapore" },
		{ value: formTypeLaraChat, label: "LARA Chat Sign-ups" },
		{ value: formTypeLaraChatEnquiry, label: "LARA Chat Enquiries" },
	];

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

	const parseDate = (dateString) => {
		if (!dateString) return null;
		try {
			return parseISO(dateString);
		} catch {
			return null;
		}
	};

	const isDateInRange = (dateString, filter) => {
		if (filter === 'all') return true;
		
		const date = parseDate(dateString);
		if (!date) return false;
		
		const now = new Date();
		const today = startOfDay(now);
		
		switch (filter) {
			case 'today': return date >= today;
			case 'yesterday': {
				const yesterday = startOfDay(subDays(now, 1));
				const yesterdayEnd = endOfDay(subDays(now, 1));
				return isWithinInterval(date, { start: yesterday, end: yesterdayEnd });
			}
			case 'this_week': return date >= startOfWeek(now);
			case 'last_week': {
				const lastWeekStart = startOfWeek(subWeeks(now, 1));
				const lastWeekEnd = endOfWeek(subWeeks(now, 1));
				return isWithinInterval(date, { start: lastWeekStart, end: lastWeekEnd });
			}
			case 'this_month': return date >= startOfMonth(now);
			case 'last_month': {
				const lastMonthStart = startOfMonth(subMonths(now, 1));
				const lastMonthEnd = endOfMonth(subMonths(now, 1));
				return isWithinInterval(date, { start: lastMonthStart, end: lastMonthEnd });
			}
			case 'last_7_days': return date >= subDays(today, 7);
			case 'last_30_days': return date >= subDays(today, 30);
			case 'last_90_days': return date >= subDays(today, 90);
			default: return true;
		}
	};

	const matchingEnquiries = Array.isArray(enquiries) ? enquiries.filter(enquiry => {
		let typeMatch = true;
		if (JSON.stringify(filterType) !== JSON.stringify(formTypeAll)) {
			const enquiryType = enquiry.form_type || '';
			const normalizedType = enquiryType.toLowerCase().trim();
			typeMatch = filterType.includes(normalizedType);
		}
		
		const dateMatch = isDateInRange(enquiry.createdAt, dateFilter);
		
		return typeMatch && dateMatch;
	}) : [];
	const filteredEnquiries = isFiltered
		? matchingEnquiries.slice((currentPage - 1) * LIMIT, currentPage * LIMIT)
		: matchingEnquiries;
	const pageInfo = isFiltered
		? { total: matchingEnquiries.length, totalPages: Math.ceil(matchingEnquiries.length / LIMIT) }
		: paginationInfo;

	const handleViewDetails = (enquiry) => {
		setSelectedEnquiry(enquiry);
		setIsPopupOpen(true);
	};

	const formatDate = (dateString) => {
		if (!dateString) return "N/A";
		try {
			const date = parseISO(dateString);
			return format(date, 'MMM dd, yyyy');
		} catch {
			return "N/A";
		}
	};

	const getFormTypeColor = (type) => {
		const colors = {
			"brand_mastery": "bg-blue-100 text-blue-800",
			"contact": "bg-gray-100 text-gray-800",
			"ai_driven_digital": "bg-purple-100 text-purple-800",
			"future_of_leadership": "bg-green-100 text-green-800",
			"ai_sales_mastery": "bg-orange-100 text-orange-800",
			"ai_infused_content": "bg-indigo-100 text-indigo-800",
			"corporate_training_singapore": "bg-emerald-100 text-emerald-800",
			"sales_training_singapore": "bg-sky-100 text-sky-800",
			"lara_chat": "bg-rose-100 text-rose-800",
			"lara_chat_enquiry": "bg-pink-100 text-pink-800"
		};
		return colors[type?.toLowerCase()] || "bg-gray-100 text-gray-800";
	};

	const getInquiryTypeColor = (type) => {
		const colors = {
			"individual": "bg-teal-100 text-teal-800",
			"corporate": "bg-rose-100 text-rose-800",
			"contact": "bg-gray-100 text-gray-800"
		};
		return colors[type?.toLowerCase()] || "bg-gray-100 text-gray-800";
	};

	const getPageNumbers = () => {
		const { totalPages } = pageInfo;
		if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
		if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
		if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
		return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
	};

	const handleDownloadExcel = async () => {
		setExportLoading(true);
		try {
			const response = await fetch(`${API_URL}/gbacontacts/export-enquiries`, {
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
			a.download = 'gba_enquiries.xlsx';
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
					<h1 className="text-2xl font-bold text-gray-900">GBA Enquiries</h1>
					<p className="text-gray-600 mt-1">Manage and view all GBA customer enquiries</p>
				</div>
				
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

			<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 border-b border-gray-200">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Form Type</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inquiry Type</th>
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
														{enquiry.fullName || 'N/A'}
													</div>
												</div>
											</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm text-gray-900">{enquiry.email || 'N/A'}</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm text-gray-900">{enquiry.phoneNumber || 'N/A'}</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<span className={clsx(
												"inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize",
												getFormTypeColor(enquiry.form_type)
											)}>
												{getFormTypeLabel(enquiry.form_type)}
											</span>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<span className={clsx(
												"inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize",
												getInquiryTypeColor(enquiry.inquiryType)
											)}>
												{enquiry.inquiryType || 'N/A'}
											</span>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
											{formatDate(enquiry.createdAt)}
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
												{JSON.stringify(filterType) === JSON.stringify(formTypeAll) && dateFilter === 'all'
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

			<PopupOverlayWhite isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} fullScreen={true}>
				{selectedEnquiry && (
					<div className="max-w-2xl w-full">
						<div className="mb-6">
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Enquiry Details</h2>
							<div className="flex items-center gap-2">
								<span className={clsx(
									"inline-flex px-3 py-1 text-sm font-semibold rounded-full capitalize",
									getFormTypeColor(selectedEnquiry.form_type)
								)}>
									{getFormTypeLabel(selectedEnquiry.form_type)}
								</span>
								{selectedEnquiry.inquiryType && (
								<span className={clsx(
									"inline-flex px-3 py-1 text-sm font-semibold rounded-full capitalize",
									getInquiryTypeColor(selectedEnquiry.inquiryType)
								)}>
									{selectedEnquiry.inquiryType}
								</span>
								)}
								<span className="text-sm text-gray-500">
									{formatDate(selectedEnquiry.createdAt)}
								</span>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
							<div className="space-y-4">
								{selectedEnquiry.fullName ? (
									<div className="flex items-start gap-3">
										<IconUser size={20} className="text-gray-400 mt-0.5" />
										<div>
											<p className="text-sm font-medium text-gray-500">Full Name</p>
											<p className="text-gray-900">{selectedEnquiry.fullName}</p>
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

								{selectedEnquiry.phoneNumber ? (
									<div className="flex items-start gap-3">
										<IconPhone size={20} className="text-gray-400 mt-0.5" />
										<div>
											<p className="text-sm font-medium text-gray-500">Phone Number</p>
											<p className="text-gray-900">{selectedEnquiry.phoneNumber}</p>
										</div>
									</div>
								) : null}
							</div>
							
							<div className="space-y-4">
								{selectedEnquiry.company ? (
									<div className="flex items-start gap-3">
										<IconBriefcase size={20} className="text-gray-400 mt-0.5" />
										<div>
											<p className="text-sm font-medium text-gray-500">Company</p>
											<p className="text-gray-900">{selectedEnquiry.company}</p>
										</div>
									</div>
								) : null}

								{selectedEnquiry.participants ? (
									<div className="flex items-start gap-3">
										<IconUser size={20} className="text-gray-400 mt-0.5" />
										<div>
											<p className="text-sm font-medium text-gray-500">Participants</p>
											<p className="text-gray-900">{selectedEnquiry.participants}</p>
										</div>
									</div>
								) : null}
							</div>
						</div>

						{selectedEnquiry.subject && (
							<div className="mb-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-3">Subject</h3>
								<div className="bg-gray-50 rounded-lg p-4">
									<p className="text-gray-700 whitespace-pre-wrap">{selectedEnquiry.subject}</p>
								</div>
							</div>
						)}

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
										className="text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
									>
										<IconEye size={16} /> View Attachment
									</a>
								</div>
							</div>
						)}
					</div>
				)}
			</PopupOverlayWhite>
			</>
			)}
		</div>
	)
}
