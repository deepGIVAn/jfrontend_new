import { useEffect, useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { IconCheck, IconX } from "@tabler/icons-react";
import Button from "../Button";
import { useContactService } from "../../services/contactService";
import { isValidEmail, isValidName } from "../../lib/utils";
import { useLenis } from "../LenisProvider";

const PROGRAMME_OPTIONS = ["Keynote", "Masterclass"];

/**
 * Keynote Dubai page only — enquiry form for Keynote / Masterclass.
 * Spelling: Enquiry (e), not Inquiry.
 */
export default function KeynoteSpeakerDubaiEnquiryPopup({
	isOpen,
	onClose,
	defaultProgramme = "Keynote",
}) {
	const { createContact } = useContactService();
	const lenis = useLenis();

	const [formData, setFormData] = useState({
		fullName: "",
		organisation: "",
		email: "",
		phoneNumber: "+971",
		programme: defaultProgramme,
		message: "",
		dataPolicyAccepted: true,
	});
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitSuccess, setSubmitSuccess] = useState(false);
	const [submitError, setSubmitError] = useState("");

	useEffect(() => {
		if (isOpen) {
			setFormData((prev) => ({
				...prev,
				programme: defaultProgramme,
			}));
			setSubmitSuccess(false);
			setSubmitError("");
			setErrors({});
		}
	}, [isOpen, defaultProgramme]);

	useEffect(() => {
		if (!isOpen) return undefined;

		const scrollY = window.scrollY;
		const html = document.documentElement;
		const { body } = document;

		lenis?.current?.stop?.();
		html.style.overflow = "hidden";
		body.style.overflow = "hidden";
		body.style.position = "fixed";
		body.style.top = `-${scrollY}px`;
		body.style.left = "0";
		body.style.right = "0";
		body.style.width = "100%";

		const onKey = (e) => {
			if (e.key === "Escape" && onClose) onClose();
		};
		document.addEventListener("keydown", onKey);

		return () => {
			document.removeEventListener("keydown", onKey);
			html.style.overflow = "";
			body.style.overflow = "";
			body.style.position = "";
			body.style.top = "";
			body.style.left = "";
			body.style.right = "";
			body.style.width = "";
			window.scrollTo(0, scrollY);
			lenis?.current?.start?.();
		};
	}, [isOpen, lenis, onClose]);

	if (!isOpen) return null;

	const handleChange = (e) => {
		const { id, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[id]: type === "checkbox" ? checked : value,
		}));
		if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
	};

	const handlePhoneChange = (value) => {
		setFormData((prev) => ({ ...prev, phoneNumber: value || "" }));
		if (errors.phoneNumber) {
			setErrors((prev) => ({ ...prev, phoneNumber: "" }));
		}
	};

	const validate = () => {
		const next = {};
		if (!formData.fullName.trim()) next.fullName = "Name is required";
		else if (!isValidName(formData.fullName))
			next.fullName = "Please enter a valid name";

		if (!formData.organisation.trim())
			next.organisation = "Organisation is required";

		if (!formData.email.trim()) next.email = "Company email is required";
		else if (!isValidEmail(formData.email))
			next.email = "Please enter a valid company email";

		if (!formData.phoneNumber || formData.phoneNumber.length < 5)
			next.phoneNumber = "Mobile number is required";

		if (!formData.programme) next.programme = "Please select a programme";

		if (!formData.message.trim()) next.message = "Message is required";

		if (!formData.dataPolicyAccepted)
			next.dataPolicyAccepted = "You must accept the data protection policy";

		setErrors(next);
		return Object.keys(next).length === 0;
	};

	const handleSubmit = async (e) => {
		e?.preventDefault?.();
		setSubmitError("");
		if (!validate()) return;

		setIsSubmitting(true);
		try {
			const composedMessage = [
				`Programme: ${formData.programme}`,
				`Organisation: ${formData.organisation}`,
				"",
				formData.message,
			].join("\n");

			const payload = {
				fullName: formData.fullName,
				email: formData.email,
				phoneNumber: formData.phoneNumber,
				subject: `Keynote Speaker Dubai Enquiry — ${formData.programme}`,
				helpType: `Keynote Dubai ${formData.programme} Enquiry`,
				message: composedMessage,
			};

			const res = await createContact(payload);
			if (res && (res.status === 200 || res.status === 201 || res.success)) {
				setSubmitSuccess(true);
				setFormData({
					fullName: "",
					organisation: "",
					email: "",
					phoneNumber: "+971",
					programme: defaultProgramme,
					message: "",
					dataPolicyAccepted: true,
				});
			} else {
				setSubmitError(
					res?.message || "Failed to send enquiry. Please try again.",
				);
			}
		} catch (err) {
			console.error("KeynoteSpeakerDubaiEnquiryPopup submit error:", err);
			setSubmitError("Something went wrong. Please try again later.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const inputClass =
		"w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#0A0B11] focus:outline-none transition-colors";
	const labelClass =
		"block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1";

	return (
		<div
			className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm overflow-y-auto overscroll-contain p-3 sm:p-6 md:p-12"
			data-lenis-prevent
			onClick={(e) => {
				if (e.target === e.currentTarget && onClose) onClose();
			}}
			aria-modal="true"
			role="dialog"
			aria-labelledby="keynote-dubai-enquiry-title"
		>
			<div className="min-h-full flex items-center justify-center py-8 sm:py-12">
				<div className="relative w-full max-w-[38.5rem] bg-white text-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
					<button
						type="button"
						onClick={onClose}
						className="absolute top-4 right-4 z-50 p-2 text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
						aria-label="Close enquiry form"
					>
						<IconX size={20} />
					</button>

					<div className="p-5 sm:p-8 md:p-10">
						<div className="mb-6 pr-10">
							<h2
								id="keynote-dubai-enquiry-title"
								className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight"
							>
								Keynote Speaker Dubai Enquiry
							</h2>
							<p className="text-sm text-gray-500 mt-1">
								Register your interest in a keynote or masterclass. We’ll
								get back to you promptly.
							</p>
						</div>

						{submitSuccess ? (
							<div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-6 text-center my-4">
								<div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
									<IconCheck size={24} />
								</div>
								<h3 className="text-xl font-bold mb-2">Thank you!</h3>
								<p className="text-sm text-emerald-700">
									Your enquiry has been received. Our team will get back to you
									shortly.
								</p>
								<button
									type="button"
									onClick={() => setSubmitSuccess(false)}
									className="mt-5 text-xs font-semibold text-emerald-600 hover:underline uppercase tracking-wider cursor-pointer"
								>
									Send another enquiry
								</button>
							</div>
						) : (
							<form onSubmit={handleSubmit} className="space-y-4">
								{submitError && (
									<div className="p-3 text-xs bg-red-50 border border-red-200 text-red-600 rounded-xl">
										{submitError}
									</div>
								)}

								<div>
									<label htmlFor="fullName" className={labelClass}>
										Name *
									</label>
									<input
										type="text"
										id="fullName"
										value={formData.fullName}
										onChange={handleChange}
										placeholder="Enter your name"
										className={inputClass}
										autoComplete="name"
									/>
									{errors.fullName && (
										<p className="text-red-500 text-[11px] mt-1">
											{errors.fullName}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="organisation" className={labelClass}>
										Organisation *
									</label>
									<input
										type="text"
										id="organisation"
										value={formData.organisation}
										onChange={handleChange}
										placeholder="Enter your organisation"
										className={inputClass}
										autoComplete="organization"
									/>
									{errors.organisation && (
										<p className="text-red-500 text-[11px] mt-1">
											{errors.organisation}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="email" className={labelClass}>
										Company email *
									</label>
									<input
										type="email"
										id="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="Enter your company email"
										className={inputClass}
										autoComplete="email"
									/>
									{errors.email && (
										<p className="text-red-500 text-[11px] mt-1">
											{errors.email}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="phoneNumber" className={labelClass}>
										Mobile number *
									</label>
									<PhoneInput
										id="phoneNumber"
										defaultCountry="AE"
										placeholder="Enter mobile number"
										value={formData.phoneNumber}
										onChange={handlePhoneChange}
										className="w-full h-12 flex items-center bg-gray-50 border border-gray-200 px-3.5 rounded-xl transition-colors focus-within:bg-white focus-within:border-[#0A0B11] [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:border-none [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:text-sm [&_.PhoneInputInput]:text-gray-900 [&_.PhoneInputInput]:placeholder-gray-400 [&_.PhoneInputInput]:h-full [&_.PhoneInputInput]:w-full"
									/>
									{errors.phoneNumber && (
										<p className="text-red-500 text-[11px] mt-1">
											{errors.phoneNumber}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="programme" className={labelClass}>
										Programme *
									</label>
									<select
										id="programme"
										value={formData.programme}
										onChange={handleChange}
										className={`${inputClass} appearance-none cursor-pointer`}
									>
										{PROGRAMME_OPTIONS.map((opt) => (
											<option key={opt} value={opt}>
												{opt}
											</option>
										))}
									</select>
									{errors.programme && (
										<p className="text-red-500 text-[11px] mt-1">
											{errors.programme}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="message" className={labelClass}>
										Message *
									</label>
									<textarea
										id="message"
										rows={4}
										value={formData.message}
										onChange={handleChange}
										placeholder="Tell us about your event, team size or goals…"
										className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#0A0B11] focus:outline-none transition-colors resize-none"
									/>
									{errors.message && (
										<p className="text-red-500 text-[11px] mt-1">
											{errors.message}
										</p>
									)}
								</div>

								<label className="flex items-start gap-2.5 cursor-pointer text-xs text-gray-600">
									<input
										type="checkbox"
										id="dataPolicyAccepted"
										checked={formData.dataPolicyAccepted}
										onChange={handleChange}
										className="mt-0.5 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
									/>
									<span>
										I agree to the collection and use of my personal data. *
									</span>
								</label>
								{errors.dataPolicyAccepted && (
									<p className="text-red-500 text-[11px]">
										{errors.dataPolicyAccepted}
									</p>
								)}

								<div className="pt-2">
									<Button
										text={isSubmitting ? "SUBMITTING..." : "SUBMIT ENQUIRY"}
										size="large"
										disabled={isSubmitting}
										onClick={handleSubmit}
										customclassName="!w-full !bg-[#0A0B11] !text-white hover:!bg-[#0A0B11]/90 hover:!text-white hover:!border-[#0A0B11]"
									/>
								</div>
							</form>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
