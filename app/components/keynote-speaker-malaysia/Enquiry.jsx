import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ENQUIRY_ID } from "./Cta";
import Section from "./Section";

const Enquiryform = lazy(() => import("../meeting/Enquiryform"));

/**
 * The form brings in the phone-number library and Google reCAPTCHA, so it loads
 * shortly before the visitor reaches it. The space is reserved, so nothing jumps.
 */
export default function Enquiry() {
	const holderRef = useRef(null);
	const [showForm, setShowForm] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setShowForm(true);
				observer.disconnect();
			},
			{ rootMargin: "1200px 0px" },
		);
		observer.observe(holderRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<Section
			id={ENQUIRY_ID}
			rays="right"
			className="!pb-4 [&_#enquiry-form]:!bg-transparent [&_#enquiry-form>div]:!pt-0"
			title="Tell Us About Your Malaysia Event"
			intro="Share your date, city, audience and theme. We will check availability and suggest the keynote or masterclass that fits best."
		>
			<div ref={holderRef} className="min-h-[900px] md:min-h-[760px] -mx-4 xl:mx-0">
				{showForm && (
					<Suspense fallback={null}>
						<Enquiryform title="" defaultPhone="+60" submitLabel="Check Availability" />
					</Suspense>
				)}
			</div>
		</Section>
	);
}
