import clsx from "clsx";
import { useState } from "react";
import { IconCheck } from "@tabler/icons-react";
import { inputFloatingClasses, labelFloatingClasses } from "../../lib/utils";
import { useContactService } from "../../services/contactService.js";
import SectionTitle from "../SectionTitle";
import { Rays, SubTitle } from "./Section";
import { FORM_ID, REPORT_PDF } from "./trendsData";

const LEAD_TYPE = "branding_trends_report";
const EMPTY = { name: "", email: "", company: "" };
const FIELDS = [
	{ id: "name", label: "Full Name", type: "text", autoComplete: "name" },
	{ id: "email", label: "Email Address", type: "email", autoComplete: "email" },
	{ id: "company", label: "Company Name", type: "text", autoComplete: "organization" },
];

function validate(values) {
	const errors = {};
	if (!values.name.trim()) errors.name = "Full name is required";
	if (!values.email.trim()) errors.email = "Email is required";
	else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Please enter a valid email address";
	if (!values.company.trim()) errors.company = "Company name is required";
	return errors;
}

function downloadReport() {
	if (!REPORT_PDF) return;
	const link = document.createElement("a");
	link.href = REPORT_PDF;
	link.download = REPORT_PDF.split("/").pop();
	document.body.appendChild(link);
	link.click();
	link.remove();
}

/** The report form: the invitation on the left, the Meeting Planners enquiry box (meeting/Enquiryform) on the right. */
export default function ReportForm() {
	const { createOthers } = useContactService();
	const [values, setValues] = useState(EMPTY);
	const [errors, setErrors] = useState({});
	const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

	const handleChange = (event) => {
		const field = event.target.name;
		setValues((current) => ({ ...current, [field]: event.target.value }));
		if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (status === "sending") return;
		const found = validate(values);
		setErrors(found);
		const firstError = FIELDS.find((field) => found[field.id]);
		if (firstError) {
			document.getElementById(`report-${firstError.id}`)?.focus();
			return;
		}

		setStatus("sending");
		try {
			const response = await createOthers({
				name: values.name.trim(),
				email: values.email.trim(),
				company: values.company.trim(),
				phone: "",
				type: LEAD_TYPE,
				termsAccepted: true,
			});
			if (!response || response.status !== 200) throw new Error("Request failed");
			setValues(EMPTY);
			setStatus("sent");
			downloadReport();
		} catch (error) {
			console.error("Branding trends form:", error);
			setStatus("failed");
		}
	};

	return (
		<section className="text-white bg-dark-100 relative scroll-mt-20 overflow-x-clip" id={FORM_ID}>
			<Rays side="left" />
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] md:py-[80px] px-4 xl:px-0 relative z-10">
				<div className="flex flex-col items-center gap-10 md:gap-12">
					<div className="max-w-6xl text-center">
						<SectionTitle
							text="Ready to Stay Ahead of the Branding Curve?"
							className="uppercase text-white sf-inter-heading text-2xl md:text-[32px] lg:text-4xl font-bold text-balance pb-2"
						/>
						<SubTitle>Don&apos;t let your brand fall behind.</SubTitle>
						<div className="mt-5 space-y-4 text-sm md:text-[17px] leading-7 md:leading-8 text-white/70 font-normal text-pretty">
							<p>
								Get exclusive access to our <strong className="font-bold text-white">5 Key Branding Trends Report</strong> and
								discover the insights, shifts and opportunities that could shape the future of your personal or business brand.
							</p>
							<p>
								Whether you&apos;re looking to strengthen your personal brand, elevate your business positioning or future-proof
								your organisation, these insights will help you think differently about your next move.
							</p>
						</div>
					</div>

					<div className="w-full max-w-4xl p-0.5 pb-0 rounded-2xl md:rounded-3xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
						<div className="rounded-2xl md:rounded-3xl p-6 md:p-10 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100">
							<div className="text-center text-lg md:text-2xl font-semibold sf-inter-heading mb-2">Get Your Free Copy Now</div>
							<div className="text-xs md:text-[15px] text-center text-white/60">
								Complete the form below to receive instant access to all five branding trends.
							</div>

							{status === "sent" && (
								<div role="status" className="bg-green-500/20 text-sm border border-green-500/30 rounded-md py-3 px-3 mt-6 flex items-center">
									<IconCheck size={20} className="text-green-500 mr-2 shrink-0" />
									Thank you! Your 5 Branding Trends Report is on its way to your inbox.
								</div>
							)}
							{status === "failed" && (
								<div role="alert" className="bg-red-500/20 border border-red-500/30 rounded-md p-4 mt-6 text-sm text-red-400">
									Something went wrong. Please try again later.
								</div>
							)}

							<form noValidate onSubmit={handleSubmit}>
								<div className="space-y-3 md:space-y-4 mt-4">
									{FIELDS.map((field) => (
										<div key={field.id} className="relative">
											<input
												id={`report-${field.id}`}
												name={field.id}
												type={field.type}
												autoComplete={field.autoComplete}
												placeholder={field.label}
												value={values[field.id]}
												onChange={handleChange}
												required
												aria-invalid={errors[field.id] ? "true" : undefined}
												aria-describedby={errors[field.id] ? `report-${field.id}-error` : undefined}
												className={clsx(inputFloatingClasses, errors[field.id] && "border-red-500")}
											/>
											<label htmlFor={`report-${field.id}`} className={labelFloatingClasses}>
												{field.label} *
											</label>
											{errors[field.id] && (
												<p id={`report-${field.id}-error`} className="text-red-500 text-xs mt-1">
													{errors[field.id]}
												</p>
											)}
										</div>
									))}
								</div>
								<button
									type="submit"
									disabled={status === "sending"}
									className="mt-8 mx-auto block bg-white text-black py-[12px] md:py-[14px] px-[28px] md:px-[36px] rounded-full font-semibold text-sm md:text-base border border-white transition-colors duration-200 hover:bg-dark-100/30 hover:text-white hover:border-white/15 disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{status === "sending" ? "Sending..." : "Download the 5 Branding Trends"}
								</button>
								<p className="mt-4 text-[11px] md:text-xs leading-relaxed text-white/45 text-center text-pretty">
									By submitting this form, you agree to our Privacy Policy and consent to receiving the requested report and
									relevant communications from us. You may unsubscribe from marketing communications at any time.
								</p>
							</form>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
