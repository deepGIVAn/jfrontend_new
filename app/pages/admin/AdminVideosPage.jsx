import { useState, useRef, useEffect } from "react";
import { IconPlus, IconSearch, IconTrash } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import clsx from "clsx";

const typeOptions = [
	{ value: "reels", label: "Reels" },
];

// Dummy service for now
const dummyVideos = [
	{
		_id: "1",
		title: "Sample Reel 1",
		videoUrl: "https://www.youtube.com/watch?v=abcd1234",
		type: "reels",
		thumbnail: "https://img.youtube.com/vi/abcd1234/hqdefault.jpg",
	},
	{
		_id: "2",
		title: "Sample Reel 2",
		videoUrl: "https://www.youtube.com/watch?v=efgh5678",
		type: "reels",
		thumbnail: "https://img.youtube.com/vi/efgh5678/hqdefault.jpg",
	},
];

const useVideoService = () => {
	let videos = [...dummyVideos];
	return {
		getAllVideos: async () => ({ status: 200, data: { data: videos } }),
		createVideo: async ({ data }) => {
			// Add a dummy thumbnail if not provided
			const videoId = Math.random().toString(36).slice(2);
			const ytMatch = data.videoUrl?.match(/v=([\w-]+)/);
			const thumbnail = ytMatch ? `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg` : "https://via.placeholder.com/120x68?text=No+Thumbnail";
			videos.unshift({ _id: videoId, ...data, thumbnail });
			return { status: 200 };
		},
		deleteVideo: async ({ videoId }) => {
			videos = videos.filter((v) => v._id !== videoId);
			return { status: 200 };
		},
	};
};

export default function AdminVideosPage() {
	const [videos, setVideos] = useState([]);
	const videoFetched = useRef(false);
		// const [isLoading, setIsLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const { getAllVideos, createVideo, deleteVideo } = useVideoService();
	const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);
	const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
	const [videoToDelete, setVideoToDelete] = useState(null);

	// Add form state
	const [addTitle, setAddTitle] = useState("");
	const [addVideoUrl, setAddVideoUrl] = useState("");
	const [addVideoFile, setAddVideoFile] = useState(null); // New state for file
	const [addType, setAddType] = useState(typeOptions[0].value);
	const [addFormError, setAddFormError] = useState("");
	const [addIsSubmitting, setAddIsSubmitting] = useState(false);
	const [addTypeDropdownOpen, setAddTypeDropdownOpen] = useState(false);

	const fetchVideos = () => {
		async function fetchAll() {
			// setIsLoading(true);
			const response = await getAllVideos();
			if (response?.status === 200) {
				videoFetched.current = true;
				setVideos(response.data.data || []);
			} else {
				setVideos([]);
			}
			// setIsLoading(false);
		}
		if (!videoFetched.current) {
			fetchAll();
		}
	};

	// Initial fetch

	useEffect(() => {
		fetchVideos();
		// eslint-disable-next-line
	}, []);

	// Add Video
	const handleAddVideo = async (e) => {
		e.preventDefault();
		setAddFormError("");
		// Validation: all fields required
		if (!addTitle.trim()) {
			setAddFormError("Title is required.");
			return;
		}
		if (!addVideoFile && !addVideoUrl.trim()) {
			setAddFormError("Either attach a video file or provide a video URL.");
			return;
		}
		if (!addType) {
			setAddFormError("Type is required.");
			return;
		}
		setAddIsSubmitting(true);
		try {
			let videoUrl = addVideoUrl;
			let thumbnail = "";
			// If a file is attached, create a local URL for preview (in real app, upload to server)
			if (addVideoFile) {
				videoUrl = URL.createObjectURL(addVideoFile);
				thumbnail = "https://via.placeholder.com/120x68?text=Video";
			} else {
				const ytMatch = addVideoUrl?.match(/v=([\w-]+)/);
				thumbnail = ytMatch ? `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg` : "https://via.placeholder.com/120x68?text=No+Thumbnail";
			}
			const formData = {
				title: addTitle,
				videoUrl,
				type: addType,
				thumbnail,
			};
			const response = await createVideo({ data: formData });
			if (response.status === 200) {
				setVideos((prev) => [
					{ _id: Math.random().toString(36).slice(2), ...formData },
					...prev,
				]);
				setAddTitle("");
				setAddVideoUrl("");
				setAddVideoFile(null);
				setAddType(typeOptions[0].value);
				setIsAddPopupOpen(false);
			} else {
				setAddFormError(response?.response?.data?.message || "Failed to add video. Please try again.");
			}
		} catch {
			setAddFormError("Failed to add video. Please try again.");
		} finally {
			setAddIsSubmitting(false);
		}
	};

	// Delete Video
	const openDeletePopup = (video) => {
		setVideoToDelete(video);
		setIsDeletePopupOpen(true);
	};
	const handleDeleteConfirm = async () => {
		if (!videoToDelete) return;
		try {
			const response = await deleteVideo({ videoId: videoToDelete._id });
			if (response?.status === 200) {
				setVideos((prev) => prev.filter((v) => v._id !== videoToDelete._id));
				setIsDeletePopupOpen(false);
				setVideoToDelete(null);
			} else {
				alert("Failed to delete video. Please try again.");
			}
		} catch {
			alert("Failed to delete video. Please try again.");
		}
	};
	const handleDeleteCancel = () => {
		setIsDeletePopupOpen(false);
		setVideoToDelete(null);
	};

	const filteredVideos = videos.filter((v) => {
		if (!searchQuery) return true;
		const query = searchQuery.toLowerCase();
		return (
			v.title?.toLowerCase().includes(query) ||
			v.videoUrl?.toLowerCase().includes(query)
		);
	});

	return (
		<div>
			{/* Top section: Title, search, add */}
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Videos Management</h1>
					<p className="text-gray-600 mt-1">Manage and view all videos. Add or delete videos as needed.</p>
				</div>
				<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-stretch sm:items-center">
					<div className="relative w-full sm:w-80">
						<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
							<IconSearch size={18} className="text-gray-400" />
						</div>
						<input
							type="text"
							placeholder="Search by title or video URL..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
						/>
					</div>
					<button
						onClick={() => setIsAddPopupOpen(true)}
						className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
					>
						<IconPlus size={18} /> Add Video
					</button>
				</div>
			</div>

			{/* Table */}
			<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 border-b border-gray-200">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thumbnail</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Video URL</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{filteredVideos.length > 0 ? (
								filteredVideos.map((video, idx) => (
									<tr key={video._id || idx} className="hover:bg-gray-50 transition-colors">
										<td className="px-6 py-4 whitespace-nowrap">
											<img
												src={video.thumbnail || "https://via.placeholder.com/120x68?text=No+Thumbnail"}
												alt={video.title || "Video thumbnail"}
												className="w-24 h-16 object-cover rounded border"
											/>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">{video.title || '-'}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-blue-700 max-w-xs truncate">
											<a href={video.videoUrl} target="_blank" rel="noopener noreferrer" className="underline">
												{video.videoUrl}
											</a>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{typeOptions.find(t => t.value === video.type)?.label || video.type}</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<button
												onClick={() => openDeletePopup(video)}
												className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
											>
												<IconTrash size={14} /> Delete
											</button>
										</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan="5" className="px-6 py-12 text-center text-gray-500">
										<div className="flex flex-col items-center">
											<p className="text-lg font-medium">No videos found</p>
											<p className="text-sm">No videos have been added yet.</p>
										</div>
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{/* Add Video Popup */}
			<PopupOverlayWhite isOpen={isAddPopupOpen} onClose={() => setIsAddPopupOpen(false)}>
				<div className="md:w-[400px] w-full mx-auto p-2">
					<h2 className="text-xl font-bold text-gray-900 mb-4">Add New Video</h2>
					<form onSubmit={handleAddVideo} className="space-y-4" noValidate>
						{addFormError && (
							<div className="bg-red-100 border border-red-400 text-red-700 text-sm px-4 py-2 rounded mb-2">
								{addFormError}
							</div>
						)}
						<div>
							<label htmlFor="video-title" className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-500">*</span></label>
							<input
								id="video-title"
								type="text"
								value={addTitle}
								onChange={(e) => setAddTitle(e.target.value)}
								placeholder="Enter video title"
								className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors border-gray-300"
								required
							/>
						</div>
						{/* <div>
							<label htmlFor="video-url" className="block text-sm font-medium text-gray-700 mb-1">Video URL</label>
							<input
								id="video-url"
								type="url"
								value={addVideoUrl}
								onChange={(e) => setAddVideoUrl(e.target.value)}
								placeholder="Enter video URL"
								className={clsx(
									"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
									!addVideoUrl.trim() && addFormError ? "border-red-500" : "border-gray-300"
								)}
							/>
						</div> */}
						<div>
							<label htmlFor="video-file" className="block text-sm font-medium text-gray-700 mb-1">Attach Video File <span className="text-red-500">*</span></label>
							<input
								id="video-file"
								type="file"
								accept="video/*"
								onChange={e => setAddVideoFile(e.target.files[0])}
								className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors border-gray-300"
								// required={true} // Not using required here, validation is in JS
							/>
							{addVideoFile && (
								<div className="mt-2 text-xs text-gray-600">Selected: {addVideoFile.name}</div>
							)}
						</div>
						<div className="relative">
							<label htmlFor="video-type" className="block text-sm font-medium text-gray-700 mb-1">Type <span className="text-red-500">*</span></label>
							<button
								id="video-type"
								type="button"
								className={clsx(
									"w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white hover:bg-gray-50 transition-colors",
									(!addType || !typeOptions.find(t => t.value === addType)) && addFormError ? "border-red-500" : "border-gray-300"
								)}
								onClick={() => setAddTypeDropdownOpen((open) => !open)}
							>
								<span>{typeOptions.find(t => t.value === addType)?.label || "Select type"}</span>
								<svg className={`w-4 h-4 ml-1 transition-transform ${addTypeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
							</button>
							{addTypeDropdownOpen && (
								<div className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
									{typeOptions.map((t) => (
										<button
											key={t.value}
											type="button"
											onClick={() => { setAddType(t.value); setAddTypeDropdownOpen(false); }}
											className={clsx(
												"w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
												addType === t.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
											)}
										>
											{t.label}
										</button>
									))}
								</div>
							)}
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
								{addIsSubmitting ? "Adding..." : "Add Video"}
							</button>
						</div>
					</form>
				</div>
			</PopupOverlayWhite>

			{/* Delete Confirmation Popup */}
			<PopupOverlayWhite isOpen={isDeletePopupOpen} onClose={handleDeleteCancel}>
				<div className="max-w-sm w-full text-center">
					<h2 className="text-xl font-bold text-gray-900 mb-2">Delete Video?</h2>
					<p className="text-gray-700 mb-4">Are you sure you want to delete <br/><span className="font-semibold">{videoToDelete?.title || videoToDelete?.videoUrl}?</span><br/> This action cannot be undone.</p>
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
