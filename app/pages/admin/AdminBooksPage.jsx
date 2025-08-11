

import { useState } from "react";
import { IconBook, IconExternalLink, IconCheck, IconX, IconEdit, IconPlus, IconTrash } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import { Link, useNavigate } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

// Sample book data with sequence
const booksData = [
	{
		_id: "685f89aee7a09d831c3e02f1",
		title: "The Brand Playbook: 88 Game-Changing Strategies and Ideas To Win in the Marketplace",
		price: 25.0,
		soldOut: false,
		amazonLink:
			"https://www.amazon.com/Brand-Playbook-Game-Changing-Strategies-Marketplace-ebook/dp/B07QCWZ54H",
		imgSrc: "/images/cover_brand_playbook_page_0001.jpg",
		seq: 1,
	},
	{
		_id: "b2",
		title: "Personal Branding Secrets: How to Stand Out in a Crowded World",
		price: 19.99,
		soldOut: false,
		amazonLink: "https://www.amazon.com/Personal-Branding-Secrets/dp/B08XYZ1234",
		imgSrc: "/images/cover_brand_playbook_page_0001.jpg",
		seq: 2,
	},
	{
		_id: "b3",
		title: "Ultimate Guide to Social Media for Business Owners",
		price: 15.5,
		soldOut: true,
		amazonLink: "https://www.amazon.com/Ultimate-Guide-Social-Media/dp/B09ABC5678",
		imgSrc: "/images/cover_brand_playbook_page_0001.jpg",
		seq: 3,
	},
	{
		_id: "b4",
		title: "Winning with Content: Strategies for the Digital Age",
		price: 22.0,
		soldOut: false,
		amazonLink: "https://www.amazon.com/Winning-with-Content/dp/B07QWERTYU",
		imgSrc: "/images/cover_brand_playbook_page_0001.jpg",
		seq: 4,
	},
];


export default function AdminBooksPage() {
	const [books, setBooks] = useState(booksData);
	const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
	const [bookToDelete, setBookToDelete] = useState(null);
	const navigate = useNavigate();

	// Placeholder for edit navigation
	const handleEdit = (book) => {
		// Implement navigation to edit page, e.g. using useNavigate or Link
		navigate(`/admin/edit-book/${book._id}`);
	};

	// Open delete confirmation popup
	const openDeletePopup = (book) => {
		setBookToDelete(book);
		setIsDeletePopupOpen(true);
	};

	// Confirm delete
	const handleDeleteConfirm = () => {
		if (!bookToDelete) return;
		setBooks(prev => prev.filter(b => b._id !== bookToDelete._id));
		setIsDeletePopupOpen(false);
		setBookToDelete(null);
	};

	// Cancel delete
	const handleDeleteCancel = () => {
		setIsDeletePopupOpen(false);
		setBookToDelete(null);
	};

	// Drag and drop logic
	const [draggedIdx, setDraggedIdx] = useState(null);
	const handleDragStart = (idx) => setDraggedIdx(idx);
	const handleDragOver = (e, idx) => {
		e.preventDefault();
		if (draggedIdx === null || draggedIdx === idx) return;
		setBooks((prev) => {
			const arr = [...prev];
			const [removed] = arr.splice(draggedIdx, 1);
			arr.splice(idx, 0, removed);
			// Update sequence numbers
			return arr.map((b, i) => ({ ...b, seq: i + 1 }));
		});
		setDraggedIdx(idx);
	};
	const handleDragEnd = () => setDraggedIdx(null);

	return (
		<div>
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Books Management</h1>
					<p className="text-gray-600 mt-1">Manage and view all books</p>
				</div>
				<div className="flex gap-2 w-full sm:w-auto items-stretch sm:items-center">
					<Link
						to={Routespath.adminAddBook}
						className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
					>
						<IconPlus size={18} /> Add Book
					</Link>
				</div>
			</div>

			{/* Statistics */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Total Books</p>
							<p className="text-2xl font-bold text-gray-900">{books.length}</p>
						</div>
						<IconBook className="text-blue-500" size={24} />
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Out of Stock</p>
							<p className="text-2xl font-bold text-gray-900">{books.filter((b) => b.soldOut).length}</p>
						</div>
						<IconX className="text-red-500" size={24} />
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600">Available</p>
							<p className="text-2xl font-bold text-gray-900">{books.filter((b) => !b.soldOut).length}</p>
						</div>
						<IconCheck className="text-green-500" size={24} />
					</div>
				</div>
			</div>

			{/* Books Table */}
			<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 border-b border-gray-200">
							<tr>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Seq
							</th>
							<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Cover
							</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Title
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Price
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Amazon Link
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{books.length > 0 ? (
							books.map((book, idx) => (
								<tr
									key={book._id}
									className="hover:bg-gray-50 transition-colors cursor-move"
									draggable
									onDragStart={() => handleDragStart(idx)}
									onDragOver={(e) => handleDragOver(e, idx)}
									onDragEnd={handleDragEnd}
								>
									<td className="px-4 py-4 whitespace-nowrap font-bold text-gray-700">{book.seq}</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<img
											src={book.imgSrc}
											alt={book.title}
											className="w-16 h-20 object-cover rounded shadow"
										/>
									</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm font-medium text-gray-900">{book.title}</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm text-gray-900">${book.price.toFixed(2)}</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											{book.soldOut ? (
												<span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
													Sold Out
												</span>
											) : (
												<span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
													Available
												</span>
											)}
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<a
												href={book.amazonLink}
												target="_blank"
												rel="noopener noreferrer"
												className="text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
											>
												View <IconExternalLink size={16} />
											</a>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="flex gap-2">
												<button
													onClick={() => handleEdit(book)}
													className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm"
												>
													<IconEdit size={14} /> Edit
												</button>
												<button
													onClick={() => openDeletePopup(book)}
													className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
												>
													<IconTrash size={14} /> Delete
												</button>
											</div>
										</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan="6" className="px-6 py-12 text-center text-gray-500">
										<div className="flex flex-col items-center">
											<IconBook size={48} className="text-gray-300 mb-4" />
											<p className="text-lg font-medium">No books found</p>
											<p className="text-sm">No books have been added yet.</p>
										</div>
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{/* Delete Confirmation Popup */}
			<PopupOverlayWhite isOpen={isDeletePopupOpen} onClose={handleDeleteCancel}>
				<div className="max-w-sm w-full text-center">
					<h2 className="text-xl font-bold text-gray-900 mb-2">Delete Book?</h2>
					<p className="text-gray-700 mb-4">Are you sure you want to delete <br/><span className="font-semibold">{bookToDelete?.title}?</span><br/> This action cannot be undone.</p>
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
