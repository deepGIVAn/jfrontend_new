import { IconCircleCheckFilled } from "@tabler/icons-react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { toast } from "sonner";
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'
import { useState } from "react";
import PopupOverlay from "../common/PopupOverlay";
import { useContactService } from "../../services/contactService.js";
// import AnimatedTitle from "../AnimatedTitle";

export default function DownloadUltimatePersonalBrand() {
	const { createOthers } = useContactService();
	const [isPopupOpen, setIsPopupOpen] = useState(false);

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '+65',
		company: '',
		termsAccepted: false,
		type: 'ultimate_brand_checklist',
	});

	const [errors, setErrors] = useState({
		name: '',
		email: '',
		phone: '',
		company: ''
	});

	const handleChange = (e) => {
		const { id, value, type, checked } = e.target;
		setFormData({
			...formData,
			[id]: type === 'checkbox' ? checked : value
		});
		
		// Clear error when user types
		if (errors[id]) {
			setErrors({
				...errors,
				[id]: ''
			});
		}
	};

	const handlePhoneChange = (value) => {
		setFormData({
			...formData,
			phone: value || ''
		});

		// Clear error when user changes phone
		if (errors.phone) {
			setErrors({
				...errors,
				phone: ''
			});
		}
	};

	const validateEmail = (email) => {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	};

	const validateForm = () => {
		let isValid = true;
		const newErrors = { ...errors };
		
		// Validate name
		if (!formData.name.trim()) {
			newErrors.name = "Name is required";
			isValid = false;
		} else {
			newErrors.name = "";
		}
		
		// Validate email
		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
			isValid = false;
		} else if (!validateEmail(formData.email)) {
			newErrors.email = "Please enter a valid email address";
			isValid = false;
		} else {
			newErrors.email = "";
		}

		// Validate phone number
		// if (!formData.phone) {
		// 	newErrors.phone = "Phone number is required";
		// 	isValid = false;
		// } else {
		// 	newErrors.phone = "";
		// }

		setErrors(newErrors);
		return isValid;
	}

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (validateForm()) {
			setIsSubmitting(true);

			const response = await createOthers({
				name: formData.name,
				email: formData.email,
				phone: formData.phone,
				company: formData.company,
				type: formData.type,
				termsAccepted: formData.termsAccepted
			})

			if (response.status != 200) {
				toast.error("Something went wrong. Please try again later.");
				setIsSubmitting(false);
				return;
			}

			let formData3 = {
				fullName: formData.name,
				email: formData.email,
				phone: formData.phone,
			}

			console.log(formData3);

			setFormData({
				name: '',
				email: '',
				phone: '+65',
				company: '',
				termsAccepted: false,
				type: 'ultimate_brand_checklist',
			});
			toast.success("Thank you! Free e-book is downloading");
			const link = document.createElement("a");
			link.href = "/assets/ultimate_personal_brand_checklist.pdf";
			link.download = "ultimate_personal_brand_checklist.pdf";
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			setIsSubmitting(false);
			closePopup();
		}
	}

	const closePopup = () => {
		setIsPopupOpen(false);
	}

	const openPopup = () => {
		setIsPopupOpen(true);
	}
	
	return (
	<div className="bg-dark-100 relative text-white">
		<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pb-[0px] md:pt-20 px-4 xl:px-0">
			<div className="max-w-4xl m-auto" id="download_checklist">
				<SectionTitle
					text="DOWNLOAD THE ULTIMATE PERSONAL BRAND CHECKLIST FOR FREE"
					className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
				/>
				{/* <AnimatedTitle
					title="Download the Ultimate Personal Brand Checklist — FREE from Dr. Jerome Joseph"
					containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
				/> */}
			</div>
		</div>
		<div className="max-w-6xl 2xl:max-w-[1440px] m-auto grid grid-cols-1 md:grid-cols-2 gap-8 pt-16 pb-8 px-4 xl:px-0 relative z-[20]">
			<div className="max-w-5xl">
				{/* <SectionTitle text="Your Personal Brand, Reimagined" className="uppercase text-center md:text-start text-2xl md:text-4xl sf-inter-heading font-bold leading-[40px] mb-6" />
				<h2 className="text-xl font-bold mb-6 text-center md:text-start">Download the Ultimate Personal Brand Checklist — FREE from Dr. Jerome Joseph</h2> */}

				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">In a world where everyone has a digital footprint, how you show up matters more than ever.</div>
				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">That’s why Dr. Jerome Joseph — ranked #2 Global Brand Guru (2020 & 2022) and best-selling author of “Turn Me On” — has created a game-changing resource:</div>
				<h2 className="text-xl font-bold mb-4 md:mb-6 text-center md:text-start">The Ultimate Personal Brand Checklist</h2>
				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">This isn’t just a checklist. It’s a proven system built on 30+ years of experience with Fortune 500s, global leaders, and entrepreneurs across 41 countries.</div>
				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">Inside, you’ll unlock the exact framework Jerome uses to help professionals:</div>
				<div className=''>
					<ul>
						{ChecklistItem.map((step, index) => (
							<li key={`list_tick_${index}`} className='text-md flex gap-3 mb-3'>
								<div>
									<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
								</div>
								<div className='flex flex-col gap-1'>
									<span className='opacity-60'>{step}</span>
								</div>
							</li>
						))}
					</ul>
				</div>
				<div className="opacity-60 mb-4 md:mb-4 text-sm md:text-lg text-center md:text-start">If you’re serious about standing out, making an impact, and building your legacy — this is your launchpad.</div>
				<div className="opacity-60 mb-8 md:mb-10 text-sm md:text-lg text-center md:text-start"> Fill out the form to get your free copy instantly.</div>
			</div>
			<div className="flex justify-end items-center px-4 xl:px-0">
				<img loading="lazy" decoding="async" src="/images/Ultimate_Personal_Brand_Checklist.avif" alt="The Ultimate Personal Brand Checklist - Free Guide by Dr. Jerome Joseph" title="The Ultimate Personal Brand Checklist - Free Guide by Dr. Jerome Joseph" className="rounded-2xl max-w-sm w-full" />
			</div>
		</div>
		<div className="flex justify-center max-w-6xl 2xl:max-w-[1440px] m-auto pb-[0px] px-4 xl:px-0 relative z-[20]">
			<Button text="Get your Free Book here" size="large" onClick={openPopup} />
		</div>
		<PopupOverlay isOpen={isPopupOpen} onClose={() => closePopup()}>
			<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl w-full max-w-4xl mx-auto flex flex-row gap-6">
				<div className="rounded-2xl p-6 text-white relative overflow-hidden w-full space-y-3">
					<div className="text-md xl:text-[1.5rem] font-semibold mb-2 xl:mb-4">Download the Ultimate Personal Brand Checklist</div>
					<div className="space-y-1">
						<label htmlFor="name" className="text-sm text-white/70 block mb-1">Name</label>
						<input 
							type="text" 
							id="name" 
							value={formData.name}
							onChange={handleChange}
							placeholder="Your name" 
							className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg transition-colors" 
						/>
						{errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
					</div>
					<div className="space-y-1">
						<label htmlFor="email" className="text-sm text-white/70 block mb-1">Email</label>
						<input 
							type="email" 
							id="email" 
							value={formData.email}
							onChange={handleChange}
							placeholder="Your email address" 
							className="w-full text-sm outline-none bg-[#1C1C1F] border border-[#27272B] px-3 py-2.5 rounded-lg transition-colors" 
						/>
						{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
					</div>
					<div className="space-y-1">
						<label htmlFor="company" className="text-sm text-white/70 block mb-1">Company (Optional)</label>
						<input 
							type="text" 
							id="company" 
							value={formData.company}
							onChange={handleChange}
							placeholder="Your company name" 
							className="w-full text-sm outline-none bg-[#1C1C1F] border border-[#27272B] px-3 py-2.5 rounded-lg transition-colors" 
						/>
						{errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
					</div>
					<div className="space-y-1">
						<label htmlFor="phone" className="text-sm text-white/70 block mb-1">Phone (Optional)</label>
						<PhoneInput
							id="phone"
							defaultCountry="SG"
							placeholder="Phone number"
							value={formData.phone}
							onChange={handlePhoneChange}
							className="w-full text-sm outline-none !bg-[#1C1C1F] border border-[#27272B] px-3 py-2.5 rounded-lg resize-none transition-colors" 
						/>
						{errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
					</div>
					{/* add a check box for to accept terms and conditions */}
					<div className="space-y-1">
						<label htmlFor="termsAccepted" className="flex items-start text-sm text-white/70 cursor-pointer">
							<input 
								type="checkbox"
								id="termsAccepted"
								checked={formData.termsAccepted}
								onChange={handleChange}
								className="mr-3 w-4 h-4 bg-[#1C1C1F] border border-[#27272B] rounded text-blue-600 focus:ring-blue-500 focus:ring-2 accent-blue-600" 
							/>
							I consent to the collection and use of my data to receive this resource and relevant updates. I can unsubscribe anytime.
						</label>
					</div>
					<Button 
						size="small" 
						onClick={handleSubmit}
						customclassName="!py-2 !px-4 !w-full !mt-4"
						disabled={isSubmitting || !formData.termsAccepted}
					>
						{isSubmitting ? (
							<div className="flex items-center gap-2 justify-center">
								<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
									<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
									<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
								</svg>
								Submitting...
							</div>
						) : "Submit"}
					</Button>
				</div>
				<div className="hidden md:flex justify-end items-center">
					<img loading="lazy" decoding="async" src="/images/Ultimate_Personal_Brand_Checklist.avif" alt="The Ultimate Personal Brand Checklist - Free Guide by Dr. Jerome Joseph" title="The Ultimate Personal Brand Checklist - Free Guide by Dr. Jerome Joseph" className="rounded-2xl max-w-sm w-full" />
				</div>
			</div>
		</PopupOverlay>
	</div>
	)
}

const ChecklistItem = [
	"Audit and refine their personal brand",
	"Define goals and messaging that stick",
	"Build thought leadership & visibility",
	"Master branding across LinkedIn, content, video & more",
	"Evolve into a brand that’s powerful, authentic, and profitable",
]