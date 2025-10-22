import { useEffect, useRef, useState } from "react";
import { IconSearch, IconEdit, IconPlus, IconTemplate } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import { format, parseISO } from "date-fns";
import { Link, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import service from "../../utils/httpservice";

export default function AdminTemplatesPage() {
	const [templates, setTemplates] = useState([]);
	const templatesFetched = useRef(false);
	const [isLoading, setIsLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const { user } = useRouteLoaderData("routes/admin");

	// Popup state for delete confirmation
	const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
	const [templateToDelete, setTemplateToDelete] = useState(null);

	const fetchTemplates = async () => {
		try {
			const response = await service.get("/blogs/pages", {
        headers: {
          "Content-Type": "application/json",
          "Authorization": user?.token ? `Bearer ${user.token}` : ''
        },
      });
			const data = response.data;
			
      if (data.success) {
        setTemplates(data.data || []);
      } else {
        console.error("Failed to fetch templates:", data.message);
        setTemplates([]);
      }
		} catch (error) {
      console.error("Error fetching templates:", error);
      setTemplates([]);
    } finally {
      templatesFetched.current = true;
      setIsLoading(false);
    }
	};

	useEffect(() => {
		if (!templatesFetched.current) {
			fetchTemplates();
		}
	}, []);

	// Open delete confirmation popup
	const openDeletePopup = (template) => {
		setTemplateToDelete(template);
		setIsDeletePopupOpen(true);
	};

	// Confirm delete
	const handleDeleteConfirm = async () => {
		if (!templateToDelete) return;
		try {
			const response = await service.delete(`/blogs/delete-page/${templateToDelete._id}`,{
				headers: {
					"Content-Type" : "application/json",
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			const data = response.data;
			
      if (data.success) {
        setTemplates(prev => prev.filter(t => t._id !== templateToDelete._id));
      } else {
        alert(data.message || "Failed to delete page. Please try again.");
      }
    } catch (error) {
      alert("Failed to delete page. Please try again.");
    } finally {
      setIsDeletePopupOpen(false);
      setTemplateToDelete(null);
    }
	};

	// Cancel delete
	const handleDeleteCancel = () => {
		setIsDeletePopupOpen(false);
		setTemplateToDelete(null);
	};

	const filteredTemplates = templates.filter(template => {
		if (!searchQuery) return true;
		const query = searchQuery.toLowerCase();
		return (
			template.title?.toLowerCase().includes(query) ||
			template.metatitle?.toLowerCase().includes(query) ||
			template.heroTitle?.toLowerCase().includes(query)
		);
	});

	const formatDate = (dateString) => {
		if (!dateString) return "N/A";
		try {
			const date = parseISO(dateString);
			return format(date, 'MMM dd, yyyy');
		} catch {
			return "N/A";
		}
	};

	const getTemplatePreview = (template) => {
		return template.metatitle || template.heroTitle || template.title || "Website Template";
	};

	return (
		<div>
			{/* Top section: Title, stats, search, add */}
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Templates Page Management</h1>
					<p className="text-gray-600 mt-1">Manage and configure website page and content sections</p>
				</div>
				<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-stretch sm:items-center">
					{/* Search */}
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
						to={Routespath.adminAddTemplate}
						prefetch="intent"
						className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
					>
						<IconPlus size={18} /> Add Page
					</Link>
				</div>
			</div>

			{/* Statistics */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Total Pages</p>
							<p className="text-2xl font-bold text-gray-900">{Array.isArray(templates) ? templates.length : 0}</p>
						</div>
						<IconTemplate className="text-blue-500" size={24} />
					</div>
				</div>
				{/* <div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Active Templates</p>
							<p className="text-2xl font-bold text-gray-900">{templates.length}</p>
						</div>
						<div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
							<div className="w-3 h-3 bg-green-500 rounded-full"></div>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Sections Configured</p>
							<p className="text-2xl font-bold text-gray-900">7</p>
						</div>
						<div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
							<div className="w-3 h-3 bg-purple-500 rounded-full"></div>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Last Updated</p>
							<p className="text-sm font-bold text-gray-900">{templates.length > 0 ? formatDate(Math.max(...templates.map(t => new Date(t.updatedAt)))) : "N/A"}</p>
						</div>
						<div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
							<div className="w-3 h-3 bg-orange-500 rounded-full"></div>
						</div>
					</div>
				</div> */}
			</div>

			{isLoading ? (
				<div className="flex items-center justify-center py-12">
					<div className="text-center">
						<div className="relative w-16 h-16 mx-auto mb-4">
							<div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
							<div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
						</div>
						<p className="text-gray-600 font-medium">Loading pages...</p>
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
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preview</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{filteredTemplates.length > 0 ? (
									filteredTemplates.map((template, idx) => (
										<tr key={template._id || idx} className="hover:bg-gray-50 transition-colors">
											<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">{template.title}</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{getTemplatePreview(template)}</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(template.createdAt)}</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(template.updatedAt)}</td>
											<td className="px-6 py-4 whitespace-nowrap flex gap-2">
												<Link
													to={`/admin/templates-edit/${template?._id}`}
													prefetch="intent"
													className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm"
												>
													<IconEdit size={14} /> Edit
												</Link>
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
														: "No pages have been created yet."}
												</p>
											</div>
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				</div>
			)}

			{/* Delete Confirmation Popup */}
			<PopupOverlayWhite isOpen={isDeletePopupOpen} onClose={handleDeleteCancel}>
				<div className="max-w-sm w-full text-center">
					<h2 className="text-xl font-bold text-gray-900 mb-2">Delete Template?</h2>
					<p className="text-gray-700 mb-4">
						Are you sure you want to delete <br/>
						<span className="font-semibold">{templateToDelete?.title}?</span><br/> 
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
