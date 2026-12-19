import { useRouteLoaderData } from "react-router";
import { useEffect, useState, useMemo, useRef } from "react";
import {
	IconEye,
	IconFilter,
	IconChevronDown,
	IconMail,
	IconPhone,
	IconUser,
	IconCalendar,
	IconBriefcase,
	IconSearch,
	IconWorld,
	IconCheck,
	IconDownload
} from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import clsx from "clsx";
import { useGsaEnquiryService } from "../../services/gsaEnquiryService";
import {
	format,
	parseISO,
	startOfDay,
	endOfDay,
	startOfWeek,
	endOfWeek,
	startOfMonth,
	endOfMonth,
	subDays,
	subWeeks,
	subMonths,
	isWithinInterval
} from "date-fns";
import { API_URL } from "../../env";

export default function AdminGsaEnquiriesPage() {
	const LIMIT = 10;

	const [enquiries, setEnquiries] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const { getAllGsaEnquiries } = useGsaEnquiryService();
	const { user } = useRouteLoaderData("routes/admin");

	const [selectedEnquiry, setSelectedEnquiry] = useState(null);
	const [isPopupOpen, setIsPopupOpen] = useState(false);

	const [formTypeFilter, setFormTypeFilter] = useState('all');
	const [isFormTypeDropdownOpen, setIsFormTypeDropdownOpen] = useState(false);

	const [dateFilter, setDateFilter] = useState('all');
	const [isDateFilterDropdownOpen, setIsDateFilterDropdownOpen] = useState(false);

	const [searchTerm, setSearchTerm] = useState('');
	const [exportLoading, setExportLoading] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [paginationInfo, setPaginationInfo] = useState({ total: 0, totalPages: 0 });

	// The date filter and the search box have to look at every enquiry, not only the rows
	// of the current page, so while one is active the full list is loaded and paged here.
	const isFiltered = dateFilter !== 'all' || searchTerm.trim() !== '';
	const loadedAllRef = useRef(null);

	async function fetchEveryEnquiry() {
		const all = [];
		for (let page = 1; page <= 200; page += 1) {
			const response = await getAllGsaEnquiries({ user, page, limit: 100, form_type: formTypeFilter });
			const rows = response?.data?.data;
			if (response?.status !== 200 || !Array.isArray(rows) || rows.length === 0) break;
			all.push(...rows);
			if (page >= (response.data.pagination?.totalPages ?? 1)) break;
		}
		return all;
	}

	useEffect(() => {
		async function fetchEnquiries() {
			// Already holding the full list for this form type: no new request needed.
			if (isFiltered && loadedAllRef.current === formTypeFilter) return;
			setIsLoading(true);
			try {
				if (isFiltered) {
					setEnquiries(await fetchEveryEnquiry());
					loadedAllRef.current = formTypeFilter;
					return;
				}
				loadedAllRef.current = null;
				const response = await getAllGsaEnquiries({
					user,
					page: currentPage,
					limit: LIMIT,
					form_type: formTypeFilter
				});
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
				console.error('Error fetching GSA enquiries:', error);
				setEnquiries([]);
			} finally {
				setIsLoading(false);
			}
		}

		fetchEnquiries();
	}, [currentPage, formTypeFilter, isFiltered]);

	useEffect(() => {
		setCurrentPage(1);
	}, [formTypeFilter, dateFilter, searchTerm]);

	const formTypeOptions = [
		{ value: 'all', label: 'All Forms' },
		{ value: 'programmes', label: 'Programmes Enquiry' },
		{ value: 'contact', label: 'Contact Enquiry' },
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
			case 'today':
				return date >= today;
			case 'yesterday': {
				const yesterday = startOfDay(subDays(now, 1));
				const yesterdayEnd = endOfDay(subDays(now, 1));
				return isWithinInterval(date, { start: yesterday, end: yesterdayEnd });
			}
			case 'this_week':
				return date >= startOfWeek(now);
			case 'last_week': {
				const lastWeekStart = startOfWeek(subWeeks(now, 1));
				const lastWeekEnd = endOfWeek(subWeeks(now, 1));
				return isWithinInterval(date, { start: lastWeekStart, end: lastWeekEnd });
			}
			case 'this_month':
				return date >= startOfMonth(now);
			case 'last_month': {
				const lastMonthStart = startOfMonth(subMonths(now, 1));
				const lastMonthEnd = endOfMonth(subMonths(now, 1));
				return isWithinInterval(date, { start: lastMonthStart, end: lastMonthEnd });
			}
			case 'last_7_days':
				return date >= subDays(today, 7);
			case 'last_30_days':
				return date >= subDays(today, 30);
			case 'last_90_days':
				return date >= subDays(today, 90);
			default:
				return true;
		}
	};

	const matchingEnquiries = useMemo(() => {
		if (!Array.isArray(enquiries)) return [];

		return enquiries.filter((enquiry) => {
			// Type match
			const typeMatch = formTypeFilter === 'all' || (enquiry.form_type || '').toLowerCase() === formTypeFilter.toLowerCase();

			// Date match
			const dateMatch = isDateInRange(enquiry.createdAt, dateFilter);

			// Search match
			let searchMatch = true;
			if (searchTerm.trim()) {
				const term = searchTerm.toLowerCase().trim();
				const name = (enquiry.fullName || '').toLowerCase();
				const email = (enquiry.email || '').toLowerCase();
				const company = (enquiry.company || '').toLowerCase();
				const phone = (enquiry.phoneNumber || '').toLowerCase();
				const subject = (enquiry.subject || '').toLowerCase();
				const jobTitle = (enquiry.jobTitle || '').toLowerCase();
				searchMatch = name.includes(term) || email.includes(term) || company.includes(term) || phone.includes(term) || subject.includes(term) || jobTitle.includes(term);
			}

			return typeMatch && dateMatch && searchMatch;
		});
	}, [enquiries, formTypeFilter, dateFilter, searchTerm]);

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

	const formatDateTime = (dateString) => {
		if (!dateString) return "N/A";
		try {
			const date = parseISO(dateString);
			return format(date, 'MMM dd, yyyy · hh:mm a');
		} catch {
			return "N/A";
		}
	};

	const getFormTypeBadge = (type) => {
		if (type === 'programmes') {
			return {
				label: "Programmes",
				classes: "bg-blue-100 text-blue-800 border border-blue-200"
			};
		}
		return {
			label: "Contact",
			classes: "bg-emerald-100 text-emerald-800 border border-emerald-200"
		};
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
			const filterQuery = formTypeFilter !== 'all' ? `?form_type=${formTypeFilter}` : '';
			const response = await fetch(`${API_URL}/gsacontacts/export-enquiries${filterQuery}`, {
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
			a.download = 'gsa_enquiries.xlsx';
			document.body.appendChild(a);
			a.click();
			a.remove();
			window.URL.revokeObjectURL(url);
		} catch (error) {
			console.error("Error downloading GSA Excel:", error);
		} finally {
			setExportLoading(false);
		}
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
				<div>
					<div className="flex items-center gap-3">
						<h1 className="text-2xl font-bold text-gray-900">Global Sales Academy Enquiries</h1>
						<span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200">
							GSA
						</span>
					</div>
					<p className="text-gray-600 mt-1 text-sm flex items-center gap-1.5 flex-wrap">
						<span>Manage and view all incoming enquiries from</span>
						<a
							href="https://theglobalsalesacademy.com"
							target="_blank"
							rel="noopener noreferrer"
							className="text-blue-600 hover:text-blue-800 font-medium underline inline-flex items-center gap-1"
						>
							theglobalsalesacademy.com
							<IconWorld size={14} />
						</a>
					</p>
				</div>

				{/* Header Actions */}
				<div className="flex flex-wrap items-center gap-3">
					{/* Search input */}
					<div className="relative">
						<IconSearch size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
						<input
							type="text"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							placeholder="Search name, email, company..."
							className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 bg-white"
						/>
					</div>

					{/* Export Button */}
					<button
						onClick={handleDownloadExcel}
						disabled={exportLoading}
						className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
					>
						{exportLoading ? (
							<>
								<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
									<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
									<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
								</svg>
								<span>Exporting...</span>
							</>
						) : (
							<>
								<IconDownload size={18} />
								<span>Export to Excel</span>
							</>
						)}
					</button>

					{/* Date Filter Dropdown */}
					<div className="relative">
						<button
							onClick={() => setIsDateFilterDropdownOpen(!isDateFilterDropdownOpen)}
							className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
						>
							<IconCalendar size={18} className="text-gray-500" />
							<span className="font-medium text-gray-700">
								{dateFilterOptions.find((opt) => opt.value === dateFilter)?.label || "All Time"}
							</span>
							<IconChevronDown size={16} className={`transition-transform text-gray-500 ${isDateFilterDropdownOpen ? 'rotate-180' : ''}`} />
						</button>

						{isDateFilterDropdownOpen && (
							<div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-64 overflow-y-auto">
								{dateFilterOptions.map((option) => (
									<button
										key={option.value}
										onClick={() => {
											setDateFilter(option.value);
											setIsDateFilterDropdownOpen(false);
										}}
										className={clsx(
											"w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
											dateFilter === option.value ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-700"
										)}
									>
										{option.label}
									</button>
								))}
							</div>
						)}
					</div>

					{/* Form Type Filter Dropdown */}
					<div className="relative">
						<button
							onClick={() => setIsFormTypeDropdownOpen(!isFormTypeDropdownOpen)}
							className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
						>
							<IconFilter size={18} className="text-gray-500" />
							<span className="font-medium text-gray-700">
								{formTypeOptions.find((opt) => opt.value === formTypeFilter)?.label || "All Forms"}
							</span>
							<IconChevronDown size={16} className={`transition-transform text-gray-500 ${isFormTypeDropdownOpen ? 'rotate-180' : ''}`} />
						</button>

						{isFormTypeDropdownOpen && (
							<div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
								{formTypeOptions.map((option) => (
									<button
										key={option.value}
										onClick={() => {
											setFormTypeFilter(option.value);
											setIsFormTypeDropdownOpen(false);
										}}
										className={clsx(
											"w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
											formTypeFilter === option.value ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-700"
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

			{/* KPI Summary Cards */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				<div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Total Enquiries</p>
							<p className="text-3xl font-bold text-gray-900 mt-1">{paginationInfo.total || 0}</p>
						</div>
						<div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
							<IconMail size={24} />
						</div>
					</div>
				</div>

				<div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Filtered Results</p>
							<p className="text-3xl font-bold text-gray-900 mt-1">{matchingEnquiries.length}</p>
						</div>
						<div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
							<IconFilter size={24} />
						</div>
					</div>
				</div>

				<div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-wider text-gray-500">This Month</p>
							<p className="text-3xl font-bold text-gray-900 mt-1">
								{Array.isArray(enquiries)
									? enquiries.filter((enq) => {
											const date = parseDate(enq.createdAt);
											if (!date) return false;
											const now = new Date();
											return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
									  }).length
									: 0}
							</p>
						</div>
						<div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
							<IconCalendar size={24} />
						</div>
					</div>
				</div>

				<div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Recent (7 Days)</p>
							<p className="text-3xl font-bold text-gray-900 mt-1">
								{Array.isArray(enquiries)
									? enquiries.filter((enq) => {
											const date = parseDate(enq.createdAt);
											if (!date) return false;
											const weekAgo = new Date();
											weekAgo.setDate(weekAgo.getDate() - 7);
											return date >= weekAgo;
									  }).length
									: 0}
							</p>
						</div>
						<div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
							<IconUser size={24} />
						</div>
					</div>
				</div>
			</div>

			{/* Main Content Area */}
			{isLoading ? (
				<div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
					<div className="relative w-14 h-14 mx-auto mb-4">
						<div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
						<div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
					</div>
					<p className="text-gray-700 font-semibold text-base">Loading GSA enquiries...</p>
					<p className="text-sm text-gray-500 mt-1">Fetching latest submissions from Global Sales Academy</p>
				</div>
			) : (
				<div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
					<div className="overflow-x-auto">
						<table className="w-full text-left">
							<thead className="bg-gray-50 border-b border-gray-200">
								<tr>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider">Prospect / Name</th>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider">Email</th>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider">Organisation</th>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider">Phone / WhatsApp</th>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider">Form Type</th>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider">Date</th>
									<th className="px-6 py-3.5 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">Actions</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-200 bg-white">
								{filteredEnquiries.length > 0 ? (
									filteredEnquiries.map((enquiry) => {
										const badge = getFormTypeBadge(enquiry.form_type);
										return (
											<tr key={enquiry._id} className="hover:bg-gray-50/80 transition-colors">
												<td className="px-6 py-4 whitespace-nowrap">
													<div className="flex items-center gap-3">
														<div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
															{enquiry.fullName ? enquiry.fullName.charAt(0).toUpperCase() : 'G'}
														</div>
														<div>
															<div className="text-sm font-semibold text-gray-900">{enquiry.fullName || 'N/A'}</div>
															{enquiry.jobTitle && (
																<div className="text-xs text-gray-500">{enquiry.jobTitle}</div>
															)}
														</div>
													</div>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
													<a href={`mailto:${enquiry.email}`} className="text-blue-600 hover:underline">
														{enquiry.email || 'N/A'}
													</a>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
													{enquiry.company || <span className="text-gray-400 italic">Not specified</span>}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
													{enquiry.phoneNumber || <span className="text-gray-400 italic">N/A</span>}
												</td>
												<td className="px-6 py-4 whitespace-nowrap">
													<span className={clsx("inline-flex px-2.5 py-1 text-xs font-semibold rounded-full", badge.classes)}>
														{badge.label}
													</span>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
													{formatDate(enquiry.createdAt)}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-right text-sm">
													<button
														onClick={() => handleViewDetails(enquiry)}
														className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold transition-colors shadow-sm"
													>
														<IconEye size={15} />
														View Details
													</button>
												</td>
											</tr>
										);
									})
								) : (
									<tr>
										<td colSpan="7" className="px-6 py-14 text-center">
											<div className="flex flex-col items-center">
												<div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-3">
													<IconMail size={32} />
												</div>
												<p className="text-base font-semibold text-gray-900">No enquiries found</p>
												<p className="text-sm text-gray-500 mt-1 max-w-sm">
													{searchTerm.trim() || formTypeFilter !== 'all' || dateFilter !== 'all'
														? "Try clearing or modifying your search and filter criteria."
														: "No Global Sales Academy enquiries have been submitted yet."}
												</p>
											</div>
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>

					{/* Pagination Footer */}
					{pageInfo.totalPages > 1 && (
						<div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50 gap-3">
							<p className="text-sm text-gray-600">
								Showing <span className="font-semibold">{((currentPage - 1) * LIMIT) + 1}</span>–<span className="font-semibold">{Math.min(currentPage * LIMIT, pageInfo.total)}</span> of <span className="font-semibold">{pageInfo.total}</span> enquiries
							</p>
							<div className="flex items-center gap-1">
								<button
									onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
									disabled={currentPage === 1}
									className="px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-medium text-gray-700"
								>
									Previous
								</button>
								{getPageNumbers().map((pageNum, idx) =>
									pageNum === '...' ? (
										<span key={`ellipsis-${idx}`} className="px-2 text-gray-500 text-sm">
											...
										</span>
									) : (
										<button
											key={pageNum}
											onClick={() => setCurrentPage(pageNum)}
											className={clsx(
												"px-3 py-1.5 text-sm rounded-md transition-colors",
												currentPage === pageNum
													? "bg-blue-600 text-white font-semibold shadow-sm"
													: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700"
											)}
										>
											{pageNum}
										</button>
									)
								)}
								<button
									onClick={() => setCurrentPage((p) => Math.min(pageInfo.totalPages, p + 1))}
									disabled={currentPage === pageInfo.totalPages}
									className="px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-medium text-gray-700"
								>
									Next
								</button>
							</div>
						</div>
					)}
				</div>
			)}

			{/* Detail View Modal */}
			<PopupOverlayWhite isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} fullScreen={true}>
				{selectedEnquiry && (
					<div className="max-w-2xl w-full p-2">
						{/* Modal Header */}
						<div className="border-b border-gray-200 pb-4 mb-6">
							<div className="flex items-center justify-between gap-3">
								<h2 className="text-xl font-bold text-gray-900">Enquiry Details</h2>
								<div className="flex items-center gap-2">
									<span className={clsx("inline-flex px-3 py-1 text-xs font-semibold rounded-full", getFormTypeBadge(selectedEnquiry.form_type).classes)}>
										{getFormTypeBadge(selectedEnquiry.form_type).label} Enquiry
									</span>
								</div>
							</div>
							<p className="text-xs text-gray-500 mt-1">
								Received on {formatDateTime(selectedEnquiry.createdAt)}
							</p>
						</div>

						{/* Contact Information Grid */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
							<div className="bg-gray-50 p-4 rounded-xl space-y-4 border border-gray-200">
								<div className="flex items-start gap-3">
									<IconUser size={18} className="text-gray-400 mt-0.5" />
									<div>
										<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name</p>
										<p className="text-sm font-semibold text-gray-900 mt-0.5">{selectedEnquiry.fullName || 'N/A'}</p>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<IconMail size={18} className="text-gray-400 mt-0.5" />
									<div>
										<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Address</p>
										<a href={`mailto:${selectedEnquiry.email}`} className="text-sm text-blue-600 hover:underline mt-0.5 block break-all font-medium">
											{selectedEnquiry.email || 'N/A'}
										</a>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<IconPhone size={18} className="text-gray-400 mt-0.5" />
									<div>
										<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone / WhatsApp</p>
										<p className="text-sm text-gray-900 mt-0.5 font-medium">{selectedEnquiry.phoneNumber || 'N/A'}</p>
									</div>
								</div>
							</div>

							<div className="bg-gray-50 p-4 rounded-xl space-y-4 border border-gray-200">
								<div className="flex items-start gap-3">
									<IconBriefcase size={18} className="text-gray-400 mt-0.5" />
									<div>
										<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Organisation / Company</p>
										<p className="text-sm font-semibold text-gray-900 mt-0.5">{selectedEnquiry.company || 'N/A'}</p>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<IconBriefcase size={18} className="text-gray-400 mt-0.5" />
									<div>
										<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Job Title</p>
										<p className="text-sm text-gray-900 mt-0.5 font-medium">{selectedEnquiry.jobTitle || 'N/A'}</p>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<IconWorld size={18} className="text-gray-400 mt-0.5" />
									<div>
										<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Country / Market</p>
										<p className="text-sm text-gray-900 mt-0.5 font-medium">{selectedEnquiry.country || 'N/A'}</p>
									</div>
								</div>
							</div>
						</div>

						{/* Interested In Tags (Contact Form) */}
						{Array.isArray(selectedEnquiry.interestedIn) && selectedEnquiry.interestedIn.length > 0 && (
							<div className="mb-6">
								<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Interested In</p>
								<div className="flex flex-wrap gap-2">
									{selectedEnquiry.interestedIn.map((item, idx) => (
										<span
											key={idx}
											className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-medium"
										>
											<IconCheck size={14} />
											{item}
										</span>
									))}
								</div>
							</div>
						)}

						{/* Subject (Programmes Form) */}
						{selectedEnquiry.subject && (
							<div className="mb-6">
								<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Subject</p>
								<div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-medium text-gray-900">
									{selectedEnquiry.subject}
								</div>
							</div>
						)}

						{/* Message / Requirements */}
						{selectedEnquiry.message && (
							<div className="mb-6">
								<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
									{selectedEnquiry.form_type === 'programmes' ? "Message / Timing" : "What They Are Looking For"}
								</p>
								<div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
									{selectedEnquiry.message}
								</div>
							</div>
						)}

						{/* Attachment */}
						{selectedEnquiry.attachmentUrl && (
							<div className="mt-4 pt-4 border-t border-gray-200">
								<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Attachment</p>
								<a
									href={selectedEnquiry.attachmentUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 underline font-medium"
								>
									<IconDownload size={16} />
									View / Download Attachment
								</a>
							</div>
						)}
					</div>
				)}
			</PopupOverlayWhite>
		</div>
	);
}
