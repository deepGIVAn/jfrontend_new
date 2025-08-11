
import { useState } from "react";
import clsx from "clsx";
import { IconFileText, IconChevronDown, IconEdit } from "@tabler/icons-react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
// import { useTestimonialService } from "../../services/testimonialService";
// import { useNavigate, useRouteLoaderData } from "@remix-run/react";

const typeOptions = [
	{ value: "homepage", label: "Home" },
	{ value: "personalbrandpage", label: "Personal Branding Coaching" },
];

// Dummy service for now
const useTestimonialService = () => ({
	createTestimonial: async () => ({ status: 200 }),
});

export default function AdminAddTestiPage({ testimonial = null }) {
	const isToEdit = testimonial && testimonial._id ? true : false;
	// const { createTestimonial } = useTestimonialService();
	const { createTestimonial } = useTestimonialService();
	// const navigate = useNavigate();
	// const { user } = useRouteLoaderData("routes/admin");
	const [initial, setInitial] = useState(testimonial ? testimonial.initial : "");
	const [name, setName] = useState(testimonial ? testimonial.name : "");
	const [review, setReview] = useState(testimonial ? testimonial.review : "");
	const [designation, setDesignation] = useState(testimonial ? testimonial.designation : "");
	const [type, setType] = useState(testimonial ? testimonial.type : typeOptions[0].value);
	const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formError, setFormError] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const validateForm = () => {
		if (!name.trim()) return "Name is required.";
		if (!review || (typeof review === "string" && !review.trim())) return "Review is required.";
		if (!type || !typeOptions.find(t => t.value === type)) return "Type is required.";
		return "";
	};

	const handleReviewChange = (html) => {
		setReview(html);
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
				initial,
				name,
				review,
				designation,
				type,
				testimonial_id: isToEdit ? testimonial._id : null,
			};
			const response = await createTestimonial({ data: formData });
			if (response.status === 200) {
				setInitial("");
				setName("");
				setReview("");
				setDesignation("");
				setType(typeOptions[0].value);
				// setSuccessMessage("Testimonial has been published successfully!");
				// navigate(Routespath.adminTestimonials);
			} else {
				setFormError(response?.response?.data?.message || "Failed to create testimonial. Please try again.");
			}
		} catch (err) {
			setFormError("Failed to create testimonial. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
			<h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
				<IconFileText size={28} className="text-blue-600" />
				{isToEdit ? "Edit Testimonial" : "Add New Testimonial"}
			</h1>
			<p className="text-gray-600 mb-6">
				{isToEdit ? "Update and republish this testimonial entry." : "Create and publish a new testimonial for your site."}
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
				{/* Initial */}
				<div>
					<label htmlFor="testimonial-initial" className="block text-sm font-medium text-gray-700 mb-1">Initial</label>
					<input
						id="testimonial-initial"
						type="text"
						value={initial}
						onChange={(e) => setInitial(e.target.value)}
						placeholder="Enter initial (optional)"
						className={clsx(
							"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
							formError && formError.toLowerCase().includes("initial") ? "border-red-500" : "border-gray-300"
						)}
					/>
				</div>
				{/* Name */}
				<div>
					<label htmlFor="testimonial-name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
					<input
						id="testimonial-name"
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Enter name"
						className={clsx(
							"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
							!name.trim() && formError && formError.toLowerCase().includes("name") ? "border-red-500" : "border-gray-300"
						)}
						required
					/>
				</div>
				{/* Designation */}
				<div>
					<label htmlFor="testimonial-designation" className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
					<input
						id="testimonial-designation"
						type="text"
						value={designation}
						onChange={(e) => setDesignation(e.target.value)}
						placeholder="Enter designation (optional)"
						className={clsx(
							"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
							formError && formError.toLowerCase().includes("designation") ? "border-red-500" : "border-gray-300"
						)}
					/>
				</div>
				{/* Review (Rich Editor) */}
				<div>
					<label htmlFor="testimonial-review" className="block text-sm font-medium text-gray-700 mb-1">Review</label>
					<div className={clsx(
						"border rounded-lg overflow-hidden",
						(!review || (typeof review === "string" && !review.trim())) && formError && formError.toLowerCase().includes("review") ? "border-red-500" : "border-gray-300"
					)}>
						<SimpleEditor content={review} onContentChange={handleReviewChange} />
					</div>
				</div>
				{/* Type Dropdown */}
						<div className="relative">
							<label htmlFor="testimonial-type" className="block text-sm font-medium text-gray-700 mb-1">Type</label>
							<button
								id="testimonial-type"
								type="button"
								className={clsx(
									"w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white hover:bg-gray-50 transition-colors",
									(!type || !typeOptions.find(t => t.value === type)) && formError && formError.toLowerCase().includes("type") ? "border-red-500" : "border-gray-300"
								)}
								onClick={() => setIsTypeDropdownOpen((open) => !open)}
							>
								<span className="flex items-center gap-2">
									<IconEdit size={18} className="text-purple-600" />
									{typeOptions.find(t => t.value === type)?.label || "Select type"}
								</span>
								<IconChevronDown size={18} className={clsx("transition-transform", isTypeDropdownOpen ? "rotate-180" : "")}/>
							</button>
					{isTypeDropdownOpen && (
						<div className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
							{typeOptions.map((t) => (
								<button
									key={t.value}
									type="button"
									onClick={() => { setType(t.value); setIsTypeDropdownOpen(false); }}
									className={clsx(
										"w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
										type === t.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
									)}
								>
									{t.label}
								</button>
							))}
						</div>
					)}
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
							: (isToEdit ? "Save Changes" : "Publish Testimonial")}
					</button>
				</div>
			</form>
		</div>
	);
}
