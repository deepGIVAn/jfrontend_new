
import React, { useState } from "react";
import { FaqPages } from "../../utils/utils";
import clsx from "clsx";
import { IconFileText, IconChevronDown, IconEdit } from "@tabler/icons-react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
// import { useFaqService } from "../../services/faqService"; // Uncomment when service is available
import { useNavigate, useRouteLoaderData } from "@remix-run/react";
// import { Routespath } from "../../lib/routes";

const pages = FaqPages;

// Dummy service for now
const useFaqService = () => ({
	createFaq: async () => ({ status: 200 }),
});

export default function AdminFaqPage({ faq = null }) {
	let istoEdit = faq && faq._id ? true : false;
	// const { createFaq } = useFaqService();
	const { createFaq } = useFaqService();
	const navigate = useNavigate();
	const { user } = useRouteLoaderData("routes/admin");
	const [question, setQuestion] = useState(faq ? faq.question : "");
		const [answer, setAnswer] = useState(faq ? faq.answer : "");
	const [page, setPage] = useState(faq ? (pages.find(p => p.value === faq.page)?.name) : pages[0].name);
	const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formError, setFormError] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

		const validateForm = () => {
			if (!question.trim()) return "Question is required.";
			if (!answer || (typeof answer === "string" && !answer.trim())) return "Answer is required.";
			if (!page || !pages.find(p => p.name === page)) return "Page is required.";
			return "";
		};

		const handleAnswerChange = (html) => {
			setAnswer(html);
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
				'question': question,
				'answer': answer,
				'page': pages.find(p => p.name === page)?.value || null,
				'faq_id': istoEdit ? faq._id : null,
			};
			const response = await createFaq({ data: formData, user });
			if (response.status == 200) {
				setQuestion("");
				setAnswer("");
				setPage(pages[0].name || "");
				setIsPageDropdownOpen(false);
				// setSuccessMessage("FAQ has been published successfully!");
				// navigate(Routespath.adminFaqs);
			} else {
				setFormError(response?.response?.data?.message || "Failed to create FAQ. Please try again.");
			}
		} catch (err) {
			setFormError("Failed to create FAQ. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
			<h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
				<IconFileText size={28} className="text-blue-600" />
				{istoEdit ? "Edit FAQ" : "Add New FAQ"}
			</h1>
			<p className="text-gray-600 mb-6">
				{istoEdit ? "Update and republish this FAQ entry." : "Create and publish a new FAQ for your site."}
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
				{/* Question */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
					<input
						type="text"
						value={question}
						onChange={(e) => setQuestion(e.target.value)}
						placeholder="Enter FAQ question"
						className={clsx(
							"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
							!question.trim() && formError && formError.toLowerCase().includes("question") ? "border-red-500" : "border-gray-300"
						)}
						required
					/>
				</div>
						{/* Answer (Rich Editor) */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Answer</label>
							<div className={clsx(
								"border rounded-lg overflow-hidden",
								(!answer || (typeof answer === "string" && !answer.trim())) && formError && formError.toLowerCase().includes("answer") ? "border-red-500" : "border-gray-300"
							)}>
								<SimpleEditor content={answer} onContentChange={handleAnswerChange} />
							</div>
						</div>
				{/* Page Dropdown */}
				<div className="relative">
					<label className="block text-sm font-medium text-gray-700 mb-1">Page</label>
					<button
						type="button"
						className={clsx(
							"w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white hover:bg-gray-50 transition-colors",
							(!page || !pages.find(p => p.name === page)) && formError && formError.toLowerCase().includes("page") ? "border-red-500" : "border-gray-300"
						)}
						onClick={() => setIsPageDropdownOpen((open) => !open)}
					>
						<span className="flex items-center gap-2">
							<IconEdit size={18} className="text-purple-600" />
							{page}
						</span>
						<IconChevronDown size={18} className={clsx("transition-transform", isPageDropdownOpen ? "rotate-180" : "")}/>
					</button>
					{isPageDropdownOpen && (
						<div className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
							{pages.map((p) => (
								<button
									key={p.value}
									type="button"
									onClick={() => { setPage(p.name); setIsPageDropdownOpen(false); }}
									className={clsx(
										"w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
										page === p.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
									)}
								>
									{p.name}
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
							? (istoEdit ? "Saving..." : "Publishing...")
							: (istoEdit ? "Save Changes" : "Publish FAQ")}
					</button>
				</div>
			</form>
		</div>
	);
}
