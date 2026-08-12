// import React from 'react'
import { IconX } from "@tabler/icons-react";
import { useEffect } from "react";
import { useLenis } from "../LenisProvider";
import { motion, AnimatePresence } from "framer-motion";


const PopupOverlay = ({ isOpen, onClose, children, contentClassName }) => {
	const lenis = useLenis();

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
			if (lenis?.current) lenis.current.stop();
		} else {
			document.body.style.overflow = "";
			if (lenis?.current) lenis.current.start();
		}
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				onClose && onClose();
			}
		};
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "";
			if (lenis?.current) lenis.current.start();
		};
	}, [isOpen, lenis]);

	const overlayVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
		},
		exit: {
			opacity: 0,
			transition: { duration: 0.2, ease: [0.4, 0, 0.6, 1] }
		}
	};

	const contentVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
			duration: 0.3,
			ease: [0.16, 1, 0.3, 1],
			delay: 0.1
			}
		},
		exit: {
			opacity: 0,
			y: 20,
			transition: { duration: 0.2, ease: [0.4, 0, 0.6, 1] }
		}
	};

	if (!isOpen) return null;

	return (
		<AnimatePresence>
			{isOpen && (
			<motion.div
				className="fixed inset-0 bg-black/70 z-[100] overflow-auto"
				data-lenis-prevent
				initial="hidden"
				animate="visible"
				exit="exit"
				variants={overlayVariants}
			>
				{/* <motion.button
					onClick={onClose}
					className="fixed top-4 right-4 bg-white text-black p-1.5 rounded-lg text-xl z-10 hover:scale-101 transition-transform duration-150"
					whileHover={{ scale: 1.125 }}
					whileTap={{ scale: 0.95 }}
				>
					<IconX />
				</motion.button> */}

				<motion.div
				className="min-h-full flex items-center justify-center p-4"
				variants={contentVariants}
				>
				<div className={contentClassName ?? "bg-[#0A0B11] h-auto rounded-2xl my-24 py-10 px-2 md:px-10 relative"}>
					<motion.button
						onClick={onClose}
						aria-label="Close dialog"
						className="absolute top-4 right-4 bg-white text-black p-1 rounded-full text-xl z-50 cursor-pointer hover:scale-101 transition-transform duration-150"
						whileHover={{ scale: 1.125 }}
						whileTap={{ scale: 0.95 }}
					>
						<IconX />
					</motion.button>
					{children}
				</div>
				</motion.div>
			</motion.div>
			)}
		</AnimatePresence>
		// <div className="fixed inset-0 bg-black/90 z-[100] overflow-auto" data-lenis-prevent>
		//   <button
		// 	onClick={onClose}
		// 	className="fixed top-4 right-4 text-white p-2 text-xl"
		//   >
		// 	<IconX />
		//   </button>
		// 	<div className="min-h-full">{children}</div>
		// </div>
	)
}

export default PopupOverlay