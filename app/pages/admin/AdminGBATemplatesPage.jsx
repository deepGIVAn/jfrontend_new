import { useEffect, useRef, useState } from "react";
import { IconSearch, IconEdit, IconPlus, IconTemplate, IconCopy } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import { format, parseISO } from "date-fns";
import { Link, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import service from "../../utils/httpservice";

export default function AdminGBATemplatesPage() {
	const [templates, setTemplates] = useState([]);
	const templatesFetched = useRef(false);
	const [isLoading, setIsLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const [page, setPage] = useState(1);
	const [limit] = useState(15);
	const [totalPages, setTotalPages] = useState(1);
	const [totalItems, setTotalItems] = useState(0);
	const { user } = useRouteLoaderData("routes/admin");

	const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
	const [templateToDelete, setTemplateToDelete] = useState(null);
	const [duplicatingId, setDuplicatingId] = useState(null);

	const authHeaders = {
		"Content-Type": "application/json",
		"Authorization": user?.token ? `Bearer ${user.token}` : "",
	};

	const fetchTemplates = async (currentPage = page, search = searchQuery) => {
		setIsLoading(true);
		try {
			const response = await service.get(
				`/blogs/gba-pages?page=${currentPage}&limit=${limit}&search=${search}`,
				{ headers: authHeaders }
			);
			const data = response.data;

			if (data.success) {
				setTemplates(data.data || []);
				setTotalPages(data.pagination?.pages || 1);
				setTotalItems(data.pagination?.total || 0);
				setPage(data.pagination?.page || 1);
			} else {
				console.error("Failed to fetch GBA templates:", data.message);
				setTemplates([]);
			}
		} catch (error) {
			console.error("Error fetching GBA templates:", error);
			setTemplates([]);
		} finally {
			templatesFetched.current = true;
			setIsLoading(false);
		}
	};

	useEffect(() => {
		const debounceTimer = setTimeout(() => {
			fetchTemplates(1, searchQuery);
		}, 500);

		return () => clearTimeout(debounceTimer);
	}, [searchQuery]);

	const openDeletePopup = (template) => {
		setTemplateToDelete(template);
		setIsDeletePopupOpen(true);
	};

	const handleDeleteConfirm = async () => {
		if (!templateToDelete) return;
		try {
			const endpoint = templateToDelete.templateType === "TemplateTwo"
				? `/blogs/delete-gba-page-two/${templateToDelete._id}`
				: `/blogs/delete-gba-page/${templateToDelete._id}`;
			const response = await service.delete(
				endpoint,
				{ headers: authHeaders }
			);
			const data = response.data;

			if (data.success) {
				setTemplates((prev) => prev.filter((t) => t._id !== templateToDelete._id));
				setTotalItems((prev) => Math.max(0, prev - 1));
			} else {
				alert(data.message || "Failed to delete page. Please try again.");
			}
		} catch {
			alert("Failed to delete page. Please try again.");
		} finally {
			setIsDeletePopupOpen(false);
			setTemplateToDelete(null);
		}
	};

	const handleDeleteCancel = () => {
		setIsDeletePopupOpen(false);
		setTemplateToDelete(null);
	};

	const handleDuplicate = async (template) => {
		setDuplicatingId(template._id);
		try {
			const endpoint = template.templateType === "TemplateTwo"
				? `/blogs/duplicate-gba-page-two/${template._id}`
				: `/blogs/duplicate-gba-page/${template._id}`;
			const response = await service.get(
				endpoint,
				{ headers: authHeaders }
			);
			const data = response.data;

			if (data.success) {
				fetchTemplates();
				alert("Page duplicated successfully!");
			} else {
				alert(data.message || "Failed to duplicate page. Please try again.");
			}
		} catch (error) {
			console.error("Error duplicating GBA page:", error);
			alert("Failed to duplicate page. Please try again.");
		} finally {
			setDuplicatingId(null);
		}
	};

	const formatDate = (dateString) => {
		if (!dateString) return "N/A";
		try {
			const date = parseISO(dateString);
			return format(date, "MMM dd, yyyy");
		} catch {
			return "N/A";
		}
	};

	const getTemplatePreview = (template) => {
		return template.metatitle || template.heroTitle || template.title || "GBA Template";
	};

	const handlePageChange = (newPage) => {
		if (newPage >= 1 && newPage <= totalPages) {
			fetchTemplates(newPage);
		}
	};

	return (
		<div>
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">GBA Templates Page Management</h1>
					<p className="text-gray-600 mt-1">Manage and configure GBA website pages and content sections</p>
				</div>
				<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-stretch sm:items-center">
					<div className="relative w-full sm:w-80">
						<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
							<IconSearch size={18} className="text-gray-400" />
						</div>
						<input
							type="text"
							placeholder="Search pages by title..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
						/>
					</div>

					<Link
						to={Routespath.adminGBAAddTemplate}
						prefetch="intent"
						className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
					>
						<IconPlus size={18} /> Add Template 1 Page
					</Link>
					<Link
						to={Routespath.adminGBATemplatesTwoAddTemplate}
						prefetch="intent"
						className="flex items-center gap-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
					>
						<IconPlus size={18} /> Add Template 2 Page
					</Link>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Total Pages</p>
							<p className="text-2xl font-bold text-gray-900">{totalItems}</p>
						</div>
						<IconTemplate className="text-blue-500" size={24} />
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
						<p className="text-gray-600 font-medium">Loading GBA pages...</p>
						<p className="text-sm text-gray-500 mt-1">Please wait while we fetch page data</p>
					</div>
				</div>
			) : (
				<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead className="bg-gray-50 border-b border-gray-200">
								<tr>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preview</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{templates.length > 0 ? (
									templates.map((template, idx) => (
										<tr key={template._id || idx} className="hover:bg-gray-50 transition-colors">
											<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">
												<a
													href={`https://theglobalbrandacademy.com/${template.slug}`}
													target="_blank"
													rel="noopener noreferrer"
													className="text-blue-600 hover:text-blue-800 hover:underline"
													title={template.title}
												>
													{template.title}
												</a>
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 max-w-[150px] truncate">{template.slug || "N/A"}</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{getTemplatePreview(template)}</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(template.createdAt)}</td>
											<td className="px-6 py-4 whitespace-nowrap flex gap-2">
												<Link
													to={template.templateType === "TemplateTwo"
														? `/admin/gba-templates-two-edit/${template?._id}`
														: `/admin/gba-templates-edit/${template?._id}`}
													prefetch="intent"
													className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm"
												>
													<IconEdit size={14} /> Edit
												</Link>
												<button
													onClick={() => handleDuplicate(template)}
													disabled={duplicatingId === template._id}
													className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-green-50 text-green-700 hover:bg-green-100 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
												>
													{duplicatingId === template._id ? (
														<>
															<div className="w-3 h-3 border-2 border-green-700 border-t-transparent rounded-full animate-spin"></div>
															Duplicating...
														</>
													) : (
														<>
															<IconCopy size={14} /> Duplicate
														</>
													)}
												</button>
												<button
													onClick={() => openDeletePopup(template)}
													className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
												>
													<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
														<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
													</svg>
													Delete
												</button>
											</td>
										</tr>
									))
								) : (
									<tr>
										<td colSpan="5" className="px-6 py-12 text-center text-gray-500">
											<div className="flex flex-col items-center">
												<IconTemplate size={48} className="text-gray-300 mb-4" />
												<p className="text-lg font-medium">No page found</p>
												<p className="text-sm">
													{searchQuery
														? `No pages match your search for "${searchQuery}".`
														: "No GBA pages have been created yet."}
												</p>
											</div>
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>

					<div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
						<div className="text-sm text-gray-600">
							Showing <span className="font-semibold">{totalItems === 0 ? 0 : (page - 1) * limit + 1}</span> to{" "}
							<span className="font-semibold">{Math.min(page * limit, totalItems)}</span> of{" "}
							<span className="font-semibold">{totalItems}</span> pages
						</div>
						<div className="flex gap-2">
							<button
								onClick={() => handlePageChange(page - 1)}
								disabled={page === 1}
								className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
							>
								Previous
							</button>
							<div className="flex gap-1 overflow-x-auto max-w-[200px] md:max-w-xs">
								{[...Array(totalPages)].map((_, i) => (
									<button
										key={i + 1}
										onClick={() => handlePageChange(i + 1)}
										className={`px-3 py-1 border rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
											page === i + 1
												? "bg-blue-600 border-blue-600 text-white"
												: "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
										}`}
									>
										{i + 1}
									</button>
								))}
							</div>
							<button
								onClick={() => handlePageChange(page + 1)}
								disabled={page === totalPages || totalPages === 0}
								className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
							>
								Next
							</button>
						</div>
					</div>
				</div>
			)}

			<PopupOverlayWhite isOpen={isDeletePopupOpen} onClose={handleDeleteCancel}>
				<div className="max-w-sm w-full text-center">
					<h2 className="text-xl font-bold text-gray-900 mb-2">Delete GBA Template?</h2>
					<p className="text-gray-700 mb-4">
						Are you sure you want to delete <br />
						<span className="font-semibold">{templateToDelete?.title}?</span>
						<br />
						This action cannot be undone.
					</p>
					<div className="flex justify-center gap-4 mt-6">
						<button
							onClick={handleDeleteCancel}
							className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium"
						>
							Cancel
						</button>
						<button
							onClick={handleDeleteConfirm}
							className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium"
						>
							Delete
						</button>
					</div>
				</div>
			</PopupOverlayWhite>
		</div>
	);
}
