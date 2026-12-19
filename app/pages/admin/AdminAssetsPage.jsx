import { useEffect, useState, useRef } from "react";
import { format, parseISO } from "date-fns";
import { IconPlus, IconSearch, IconTrash, IconCopy, IconQrcode } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import clsx from "clsx";
import { useAdminService } from "../../services/adminService";
import { useRouteLoaderData } from "react-router";

export default function AdminAssetsPage() {
	const { user } = useRouteLoaderData("routes/admin");
	const [assets, setAssets] = useState([]);
	const assetFetched = useRef(false);
	const [searchQuery, setSearchQuery] = useState("");
	const { getAllAssets, createAsset, deleteAsset } = useAdminService();
	const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);
	const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
	const [assetToDelete, setAssetToDelete] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	// Add form state
	const [addName, setAddName] = useState("");
	const [addFile, setAddFile] = useState(null);
	const [addFormError, setAddFormError] = useState("");
	const [addIsSubmitting, setAddIsSubmitting] = useState(false);

	const fetchAssets = () => {
		async function fetchAll() {
			setIsLoading(true);
			const response = await getAllAssets({user});
			if (response?.status === 200) {
				assetFetched.current = true;
				setAssets(response.data.data || []);
			} else {
				setAssets([]);
			}
			setIsLoading(false);
		}
		if (!assetFetched.current) {
			fetchAll();
		}
	};

	useEffect(() => {
		fetchAssets();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Add Brochure
	const handleAddAsset = async (e) => {
		e.preventDefault();
		setAddFormError("");
		if (!addName.trim() || !addFile) {
			setAddFormError("Both name and file are required.");
			return;
		}
		setAddIsSubmitting(true);
		try {
			// Simulate upload
			const formData = {
				name: addName,
				asset: addFile,
			};
			const response = await createAsset({ data: formData, user });
			if (response.status === 200) {
				// setAssets((prev) => [
				// 	{ _id: Math.random().toString(36).slice(2), ...formData },
				// 	...prev,
				// ]);
				setAddName("");
				setAddFile(null);
				setIsAddPopupOpen(false);
				assetFetched.current = false;
				fetchAssets();
			} else {
				setAddFormError(response?.response?.data?.message || "Failed to add asset. Please try again.");
			}
		} catch {
			setAddFormError("Failed to add asset. Please try again.");
		} finally {
			setAddIsSubmitting(false);
		}
	};

	// Delete Brochure
	const openDeletePopup = (asset) => {
		setAssetToDelete(asset);
		setIsDeletePopupOpen(true);
	};
	const handleDeleteConfirm = async () => {
		if (!assetToDelete) return;
		try {
			const response = await deleteAsset({ assetId: assetToDelete._id, user });
			if (response?.status === 200) {
				setAssets((prev) => prev.filter((b) => b._id !== assetToDelete._id));
				setIsDeletePopupOpen(false);
				setAssetToDelete(null);
			} else {
				alert("Failed to delete asset. Please try again.");
			}
		} catch {
			alert("Failed to delete asset. Please try again.");
		}
	};
	const handleDeleteCancel = () => {
		setIsDeletePopupOpen(false);
		setAssetToDelete(null);
	};

	// Copy URL
		const handleCopyUrl = (url) => {
			navigator.clipboard.writeText(url);
		};

		// Download QR (dummy)
		const handleDownloadQR = (url) => {
			fetch(url)
				.then(response => response.blob())
				.then(blob => {
					const blobUrl = URL.createObjectURL(blob);
					const link = document.createElement("a");
					link.href = blobUrl;
					link.download = "qr_code.png"; // Name of the file to save
					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
					URL.revokeObjectURL(blobUrl);
				})
				.catch(err => console.error("Error downloading QR:", err));
		};

		const filteredAssets = assets.filter((b) => {
			if (!searchQuery) return true;
			const query = searchQuery.toLowerCase();
			return (
				b.name?.toLowerCase().includes(query) ||
				b.fileName?.toLowerCase().includes(query) ||
				b.url?.toLowerCase().includes(query)
			);
		});



			return (
				<div>
					{/* Top section: Title, search, add */}
					<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
						<div>
							<h1 className="text-2xl font-bold text-gray-900">Assets Management</h1>
							<p className="text-gray-600 mt-1">Manage and view all assets. Add, copy, download QR, or delete assets as needed.</p>
						</div>
						<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-stretch sm:items-center">
							<div className="relative w-full sm:w-80">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<IconSearch size={18} className="text-gray-400" />
								</div>
								<input
									type="text"
									placeholder="Search by name, filename or url..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
								/>
							</div>
							<button
								onClick={() => setIsAddPopupOpen(true)}
								className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
							>
								<IconPlus size={18} /> Add Asset
							</button>
						</div>
					</div>

						{/* Loader or Table */}
						{isLoading ? (
							<div className="flex items-center justify-center py-12">
								<div className="text-center">
									<div className="relative w-16 h-16 mx-auto mb-4">
										<div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
										<div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
									</div>
									<p className="text-gray-600 font-medium">Loading assets...</p>
									<p className="text-sm text-gray-500 mt-1">Please wait while we fetch asset data</p>
								</div>
							</div>
						) : (
							<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
								<div className="overflow-x-auto">
									<table className="w-full">
										<thead className="bg-gray-50 border-b border-gray-200">
											<tr>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
												{/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Filename</th> */}
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Upload Date</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
											</tr>
										</thead>
										<tbody className="bg-white divide-y divide-gray-200">
											{filteredAssets.length > 0 ? (
												filteredAssets.map((asset, idx) => (
													<tr key={asset._id || idx} className="hover:bg-gray-50 transition-colors">
														<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">{asset.name || '-'}</td>
														{/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{asset.fileName || '-'}</td> */}
														<td className="px-6 py-4 whitespace-nowrap text-sm text-blue-700 max-w-xs truncate flex gap-2">
															<a href={asset.url} target="_blank" rel="noopener noreferrer" className="underline">
																Click here
															</a>
															<button
																onClick={() => handleCopyUrl(asset.url)}
																className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors text-sm"
																title="Copy URL"
															>
																<IconCopy size={18} />
															</button>
															<button
																onClick={() => handleDownloadQR(asset.qrurl)}
																className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors text-sm"
																title="Download QR"
															>
																<IconQrcode size={18} />
															</button>
														</td>
														<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asset.createdAt ? format(parseISO(asset.createdAt), 'MMM dd, yyyy') : '-'}</td>
														<td className="px-6 py-4 whitespace-nowrap flex gap-2">
															<button
																onClick={() => openDeletePopup(asset)}
																className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
																title="Delete"
															>
																<IconTrash size={18} />
															</button>
														</td>
													</tr>
												))
											) : (
												<tr>
													<td colSpan="5" className="px-6 py-12 text-center text-gray-500">
														<div className="flex flex-col items-center">
															<p className="text-lg font-medium">No assets found</p>
															<p className="text-sm">No assets have been added yet.</p>
														</div>
													</td>
												</tr>
											)}
										</tbody>
									</table>
								</div>
							</div>
						)}


					{/* Add Asset Popup */}
					<PopupOverlayWhite isOpen={isAddPopupOpen} onClose={() => setIsAddPopupOpen(false)}>
						<div className="md:w-[400px] w-full mx-auto p-2">
							<h2 className="text-xl font-bold text-gray-900 mb-4">Add New Asset</h2>
							<form onSubmit={handleAddAsset} className="space-y-4" noValidate>
								{addFormError && (
									<div className="bg-red-100 border border-red-400 text-red-700 text-sm px-4 py-2 rounded mb-2">
										{addFormError}
									</div>
								)}
								<div>
									<label htmlFor="asset-name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
									<input
										id="asset-name"
										type="text"
										value={addName}
										onChange={(e) => setAddName(e.target.value)}
										placeholder="Enter asset name"
										className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors border-gray-300"
										required
									/>
								</div>
								<div>
									<label htmlFor="asset-file" className="block text-sm font-medium text-gray-700 mb-1">Document</label>
									<input
										id="asset-file"
										type="file"
										accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png"
										onChange={(e) => setAddFile(e.target.files[0])}
										className={clsx(
											"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
											!addFile && addFormError ? "border-red-500" : "border-gray-300"
										)}
										required
									/>
								</div>
								<div className="pt-2">
									<button
										type="submit"
										className={clsx(
											"w-full py-3 px-6 font-semibold rounded-lg shadow transition-colors text-md flex items-center justify-center gap-2",
											addIsSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700 text-white"
										)}
										disabled={addIsSubmitting}
									>
										{addIsSubmitting ? "Adding..." : "Add Asset"}
									</button>
								</div>
							</form>
						</div>
					</PopupOverlayWhite>

					{/* Delete Confirmation Popup */}
					<PopupOverlayWhite isOpen={isDeletePopupOpen} onClose={handleDeleteCancel}>
						<div className="max-w-sm w-full text-center">
							<h2 className="text-xl font-bold text-gray-900 mb-2">Delete Asset?</h2>
							<p className="text-gray-700 mb-4">Are you sure you want to delete <br/><span className="font-semibold">{assetToDelete?.name || assetToDelete?.fileName}?</span><br/> This action cannot be undone.</p>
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
