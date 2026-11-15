import { useState } from "react";
import { toast } from "sonner";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import PopupOverlay from "./PopupOverlay";
import Button from "../Button";
import { useContactService } from "../../services/contactService.js";

export default function DownloadAiBookModal({ isOpen, onClose }) {
	const { createOthers } = useContactService();

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "+65",
		company: "",
		termsAccepted: false,
		type: "ai_use_cases",
	});

	const [errors, setErrors] = useState({
		name: "",
		email: "",
		phone: "",
		company: "",
	});

	const handleChange = (e) => {
		const { id, value, type, checked } = e.target;
		setFormData({
			...formData,
			[id]: type === "checkbox" ? checked : value,
		});

		if (errors[id]) {
			setErrors({
				...errors,
				[id]: "",
			});
		}
	};

	const handlePhoneChange = (value) => {
		setFormData({
			...formData,
			phone: value || "",
		});

		if (errors.phone) {
			setErrors({
				...errors,
				phone: "",
			});
		}
	};

	const validateEmail = (email) => {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	};

	const validateForm = () => {
		let isValid = true;
		const newErrors = { ...errors };

		if (!formData.name.trim()) {
			newErrors.name = "Name is required";
			isValid = false;
		} else {
			newErrors.name = "";
		}

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
			isValid = false;
		} else if (!validateEmail(formData.email)) {
			newErrors.email = "Please enter a valid email address";
			isValid = false;
		} else {
			newErrors.email = "";
		}

		setErrors(newErrors);
		return isValid;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (validateForm()) {
			setIsSubmitting(true);

			try {
				const response = await createOthers({
					name: formData.name,
					email: formData.email,
					phone: formData.phone,
					company: formData.company,
					type: formData.type,
					termsAccepted: formData.termsAccepted,
				});

				if (!response || response.status !== 200) {
					toast.error("Something went wrong. Please try again later.");
					setIsSubmitting(false);
					return;
				}

				setFormData({
					name: "",
					email: "",
					phone: "+65",
					company: "",
					termsAccepted: false,
					type: "ai_use_cases",
				});

				toast.success("Thank you! Your free AI guide is downloading");
				const link = document.createElement("a");
				link.href = "/assets/101-ways-ai-book-by-dr-jerome-joseph.pdf";
				link.download = "101-ways-ai-book-by-dr-jerome-joseph.pdf";
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);

				setIsSubmitting(false);
				onClose();
			} catch (err) {
				console.error("Submission error:", err);
				toast.error("Submission failed. Please try again.");
				setIsSubmitting(false);
			}
		}
	};

	return (
		<PopupOverlay isOpen={isOpen} onClose={onClose}>
			<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-6 p-4 md:p-6">
				<div className="rounded-2xl p-2 md:p-4 text-white relative overflow-hidden w-full space-y-3">
					<div className="text-md xl:text-[1.4rem] font-semibold mb-1 xl:mb-2 text-white">
						Download 101 Ways to Use AI to Grow Your Business
					</div>
					<p className="text-xs md:text-sm text-white/60 mb-3">
						Get instant free access to Dr. Jerome Joseph&apos;s practical AI guide for business leaders, teams, and entrepreneurs.
					</p>

					<div className="space-y-1">
						<label htmlFor="modal_ai_name" className="text-sm text-white/70 block mb-1">
							Name <span className="text-red-400">*</span>
						</label>
						<input
							type="text"
							id="name"
							value={formData.name}
							onChange={handleChange}
							placeholder="Your full name"
							className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg transition-colors text-white placeholder:text-white/40"
						/>
						{errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
					</div>

					<div className="space-y-1">
						<label htmlFor="modal_ai_email" className="text-sm text-white/70 block mb-1">
							Email <span className="text-red-400">*</span>
						</label>
						<input
							type="email"
							id="email"
							value={formData.email}
							onChange={handleChange}
							placeholder="Your email address"
							className="w-full text-sm outline-none bg-[#1C1C1F] border border-[#27272B] px-3 py-2.5 rounded-lg transition-colors text-white placeholder:text-white/40"
						/>
						{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
					</div>

					<div className="space-y-1">
						<label htmlFor="modal_ai_company" className="text-sm text-white/70 block mb-1">
							Company (Optional)
						</label>
						<input
							type="text"
							id="company"
							value={formData.company}
							onChange={handleChange}
							placeholder="Your company name"
							className="w-full text-sm outline-none bg-[#1C1C1F] border border-[#27272B] px-3 py-2.5 rounded-lg transition-colors text-white placeholder:text-white/40"
						/>
						{errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
					</div>

					<div className="space-y-1">
						<label htmlFor="modal_ai_phone" className="text-sm text-white/70 block mb-1">
							Phone (Optional)
						</label>
						<PhoneInput
							id="phone"
							defaultCountry="SG"
							placeholder="Phone number"
							value={formData.phone}
							onChange={handlePhoneChange}
							className="w-full text-sm outline-none !bg-[#1C1C1F] border border-[#27272B] px-3 py-2.5 rounded-lg resize-none transition-colors text-white"
						/>
						{errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
					</div>

					<div className="space-y-1 pt-1">
						<label htmlFor="termsAccepted" className="flex items-start text-xs md:text-sm text-white/70 cursor-pointer">
							<input
								type="checkbox"
								id="termsAccepted"
								checked={formData.termsAccepted}
								onChange={handleChange}
								className="mr-3 mt-1 w-4 h-4 bg-[#1C1C1F] border border-[#27272B] rounded text-blue-600 focus:ring-blue-500 focus:ring-2 accent-blue-600 shrink-0"
							/>
							<span>I consent to the collection and use of my data to receive this resource and relevant updates. I can unsubscribe anytime.</span>
						</label>
					</div>

					<Button
						size="small"
						onClick={handleSubmit}
						customclassName="!py-2.5 !px-4 !w-full !mt-4 font-semibold"
						disabled={isSubmitting || !formData.termsAccepted}
					>
						{isSubmitting ? (
							<div className="flex items-center gap-2 justify-center">
								<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
									<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
									<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
								</svg>
								Downloading...
							</div>
						) : (
							"Download Free Guide"
						)}
					</Button>
				</div>

				<div className="hidden md:flex justify-center items-center w-80 shrink-0">
					<img loading="lazy" decoding="async"
						src="/images/101_ai_use.webp"
						alt="101 Ways to Use AI to Grow Your Business"
						title="101 Ways to Use AI to Grow Your Business"
						className="rounded-xl max-h-[380px] object-contain shadow-2xl"
					/>
				</div>
			</div>
		</PopupOverlay>
	);
}