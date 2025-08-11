
import { useState } from "react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import clsx from "clsx";
import { IconBook, IconLink, IconCurrencyDollar, IconCheck, IconX } from "@tabler/icons-react";
// import { useBookService } from "../../services/bookService"; // Uncomment when service is available
// import { useNavigate, useRouteLoaderData } from "@remix-run/react";

// Dummy service for now
const useBookService = () => ({
	createBook: async () => ({ status: 200 }),
});

export default function AdminBookPage({ book = null }) {
	const isToEdit = book && book._id ? true : false;
	// const { createBook } = useBookService();
	const { createBook } = useBookService();

			// const navigate = useNavigate();
			// const { user } = useRouteLoaderData("routes/admin");
			const [title, setTitle] = useState(book ? book.title : "");
			const [description, setDescription] = useState(book ? book.description || "" : "");
			const [price, setPrice] = useState(book ? book.price : "");
			const [amazonLink, setAmazonLink] = useState(book ? book.amazonLink : "");
			const [imgSrc, setImgSrc] = useState(book ? book.imgSrc : "");
			const [soldOut, setSoldOut] = useState(book ? !!book.soldOut : false);
			const [isSubmitting, setIsSubmitting] = useState(false);
			const [formError, setFormError] = useState("");
			const [successMessage, setSuccessMessage] = useState("");

	const validateForm = () => {
		if (!title.trim()) return "Title is required.";
		if (!description || (typeof description === "string" && !description.trim())) return "Description is required.";
		if (!price || isNaN(Number(price))) return "Valid price is required.";
		if (!amazonLink.trim()) return "Amazon link is required.";
		if (!imgSrc.trim()) return "Image URL is required.";
		return "";
	};

	const handleDescriptionChange = (html) => {
		setDescription(html);
	};

	const handleImageUpload = (e) => {
		const file = e.target.files && e.target.files[0];
		if (!file) return;
		// For demo: use local preview
		const reader = new FileReader();
		reader.onload = (ev) => {
			setImgSrc(ev.target.result);
		};
		reader.readAsDataURL(file);
		// In real app, upload to server and set URL
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setFormError("");
		setSuccessMessage("");
		const error = validateForm();
		if (error) {
			setFormError(error);
			return;
		}
		setIsSubmitting(true);
		try {
			const formData = {
				title,
				description,
				price: Number(price),
				amazonLink,
				imgSrc,
				soldOut,
				book_id: isToEdit ? book._id : null,
			};
			const response = await createBook({ data: formData });
			if (response.status === 200) {
				setTitle("");
				setDescription("");
				setPrice("");
				setAmazonLink("");
				setImgSrc("");
				setSoldOut(false);
				// setSuccessMessage("Book has been published successfully!");
				// navigate(Routespath.adminBooks);
			} else {
				setFormError(response?.response?.data?.message || "Failed to create book. Please try again.");
			}
		} catch (err) {
			setFormError("Failed to create book. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
			<h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
				<IconBook size={28} className="text-blue-600" />
				{isToEdit ? "Edit Book" : "Add New Book"}
			</h1>
			<p className="text-gray-600 mb-6">
				{isToEdit ? "Update and republish this book entry." : "Create and publish a new book for your site."}
			</p>
			<form onSubmit={handleSubmit} className="space-y-6" noValidate>
				{/* Success Message */}
				{successMessage && (
					<div className="bg-green-100 border border-green-400 text-green-700 text-sm px-4 py-2 rounded mb-2">
						{successMessage}
					</div>
				)}
				{/* Form Error */}
				{formError && (
					<div className="bg-red-100 border border-red-400 text-red-700 text-sm px-4 py-2 rounded mb-2">
						{formError}
					</div>
				)}
						{/* Title */}
						<div>
							<label htmlFor="book-title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
							<input
								id="book-title"
								type="text"
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								placeholder="Enter book title"
								className={clsx(
									"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
									!title.trim() && formError && formError.toLowerCase().includes("title") ? "border-red-500" : "border-gray-300"
								)}
								required
							/>
						</div>
						{/* Description (Rich Editor) */}
						<div>
							<label htmlFor="book-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
							<div className={clsx(
								"border rounded-lg overflow-hidden",
								(!description || (typeof description === "string" && !description.trim())) && formError && formError.toLowerCase().includes("description") ? "border-red-500" : "border-gray-300"
							)}>
								<SimpleEditor content={description} onContentChange={handleDescriptionChange} />
							</div>
						</div>
						{/* Price */}
						<div>
							<label htmlFor="book-price" className="block text-sm font-medium text-gray-700 mb-1">Price (USD)</label>
							<div className="flex items-center gap-2">
								<span className="text-gray-500"><IconCurrencyDollar size={18} /></span>
								<input
									id="book-price"
									type="number"
									min="0"
									step="0.01"
									value={price}
									onChange={(e) => setPrice(e.target.value)}
									placeholder="Enter price"
									className={clsx(
										"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
										(!price || isNaN(Number(price))) && formError && formError.toLowerCase().includes("price") ? "border-red-500" : "border-gray-300"
									)}
									required
								/>
							</div>
						</div>
						{/* Amazon Link */}
						<div>
							<label htmlFor="book-amazon-link" className="block text-sm font-medium text-gray-700 mb-1">Amazon Link</label>
							<div className="flex items-center gap-2">
								<span className="text-gray-500"><IconLink size={18} /></span>
								<input
									id="book-amazon-link"
									type="url"
									value={amazonLink}
									onChange={(e) => setAmazonLink(e.target.value)}
									placeholder="Enter Amazon link"
									className={clsx(
										"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
										!amazonLink.trim() && formError && formError.toLowerCase().includes("amazon") ? "border-red-500" : "border-gray-300"
									)}
									required
								/>
							</div>
						</div>
						{/* Image URL & Upload */}
						<div>
							<label htmlFor="book-img-src" className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
							<div className="flex gap-2">
								<input
									id="book-img-src"
									type="text"
									value={imgSrc}
									onChange={(e) => setImgSrc(e.target.value)}
									placeholder="Enter image URL"
									className={clsx(
										"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
										!imgSrc.trim() && formError && formError.toLowerCase().includes("image") ? "border-red-500" : "border-gray-300"
									)}
									required
								/>
								<label className="inline-block cursor-pointer px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
									Upload
									<input
										type="file"
										accept="image/*"
										className="hidden"
										onChange={handleImageUpload}
									/>
								</label>
							</div>
							{imgSrc && (
								<div className="mt-2">
									<img src={imgSrc} alt="Book Cover Preview" className="w-24 h-32 object-cover rounded shadow border" />
								</div>
							)}
						</div>
						{/* Sold Out Toggle */}
						<div className="flex items-center gap-3">
							<label htmlFor="book-sold-out" className="block text-sm font-medium text-gray-700">Sold Out?</label>
							<button
								id="book-sold-out"
								type="button"
								onClick={() => setSoldOut((v) => !v)}
								className={clsx(
									"flex items-center gap-1 px-3 py-1 rounded-md border transition-colors",
									soldOut ? "bg-red-100 border-red-400 text-red-700" : "bg-green-100 border-green-400 text-green-700"
								)}
							>
								{soldOut ? <><IconX size={16} /> Yes</> : <><IconCheck size={16} /> No</>}
							</button>
						</div>
				{/* Submit Button */}
				<div className="pt-4">
					<button
						type="submit"
						className={clsx(
							"w-full py-3 px-6 font-semibold rounded-lg shadow transition-colors text-md flex items-center justify-center gap-2",
							isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700 text-white"
						)}
						disabled={isSubmitting}
					>
						{isSubmitting
							? (isToEdit ? "Saving..." : "Publishing...")
							: (isToEdit ? "Save Changes" : "Publish Book")}
					</button>
				</div>
			</form>
		</div>
	);
}