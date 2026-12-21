import { lazy, Suspense, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import Button from "../Button";

const ContactPopup = lazy(() => import("./ContactPopup"));

/** "Check Event Availability": opens the contact popup. The form code loads only on the first click. */
export default function AvailabilityButton({ className }) {
	const [isOpen, setIsOpen] = useState(false);
	const close = useCallback(() => setIsOpen(false), []);

	return (
		<>
			<Button size="large" onClick={() => setIsOpen(true)} customclassName={className}>
				Check Event Availability
			</Button>
			{isOpen &&
				createPortal(
					<Suspense fallback={null}>
						<ContactPopup isOpen onClose={close} />
					</Suspense>,
					document.body,
				)}
		</>
	);
}
