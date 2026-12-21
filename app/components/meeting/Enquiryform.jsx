import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'
import clsx from "clsx"
import { inputFloatingClasses, labelFloatingClasses, isValidEmail, isValidName } from "../../lib/utils"
import SectionTitle from "../SectionTitle"
import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "@remix-run/react";
import { IconPaperclip, IconCheck } from '@tabler/icons-react'
import { useContactService } from '../../services/contactService'

const Enquiryform = ({ title = "Event enquiry form", defaultPhone = "+65", submitLabel = "Submit inquiry" }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { createMeetingEnquiry } = useContactService();
    const recaptchaRef = useRef(null);
    const [ReCAPTCHA, setReCAPTCHA] = useState(null);
    const [isClient, setIsClient] = useState(false);
    
    // Dynamically import ReCAPTCHA for Remix
    useEffect(() => {
        setIsClient(true);
        const loadReCAPTCHA = async () => {
            try {
                const module = await import('react-google-recaptcha');
                setReCAPTCHA(() => module.default);
            } catch (error) {
                console.error('Failed to load ReCAPTCHA:', error);
            }
        };
        
        loadReCAPTCHA();
    }, []);
    
    // Form state
    const [formData, setFormData] = useState({
        fullName: '',
        organisation: '',
        email: '',
        phoneNumber: defaultPhone,
        projectDetails: '',
        helpType: '',
        message: '',
        attachment: null
    });

    // Error states
    const [errors, setErrors] = useState({
        fullName: '',
        organisation: '',
        email: '',
        phoneNumber: '',
        projectDetails: '',
        helpType: '',
        recaptcha: ''
    });

    // Form submission state
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [recaptchaValue, setRecaptchaValue] = useState(null);

    // Replace with your actual site key
    const RECAPTCHA_SITE_KEY = "6Le8c-4rAAAAAOFQ9xfj10jE6TqSJUmI54yfb4cx";

    // Handle input changes
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData({
            ...formData,
            [id]: value
        });

        // Clear error when user types
        if (errors[id]) {
            setErrors({
                ...errors,
                [id]: ''
            });
        }
    };

    // Handle phone number change
    const handlePhoneChange = (value) => {
        setFormData({
            ...formData,
            phoneNumber: value || ''
        });

        // Clear error when user changes phone
        if (errors.phoneNumber) {
            setErrors({
                ...errors,
                phoneNumber: ''
            });
        }
    };

    // Handle help type selection
    const handleHelpTypeChange = (e) => {
        setFormData({
            ...formData,
            helpType: e.target.value
        });

        // Clear error when user selects help type
        if (errors.helpType) {
            setErrors({
                ...errors,
                helpType: ''
            });
        }
    };

    // Handle file attachment
    const handleFileAttachment = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({
                ...formData,
                attachment: file
            });
        }
    };

    // Handle reCAPTCHA change
    const handleRecaptchaChange = (value) => {
        setRecaptchaValue(value);
        if (value && errors.recaptcha) {
            setErrors({
                ...errors,
                recaptcha: ''
            });
        }
    };

    // Handle reCAPTCHA expiry
    const handleRecaptchaExpired = () => {
        setRecaptchaValue(null);
        setErrors({
            ...errors,
            recaptcha: 'reCAPTCHA has expired. Please verify again.'
        });
    };

    // Validate form
    const validateForm = () => {
        let isValid = true;
        const newErrors = { ...errors };

        // Validate full name
        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full name is required";
            isValid = false;
        } else if (!isValidName(formData.fullName)) {
            newErrors.fullName = "Please enter a valid name";
            isValid = false;
        } else {
            newErrors.fullName = "";
        }

        // Validate organisation
        if (!formData.organisation.trim()) {
            newErrors.organisation = "Organisation is required";
            isValid = false;
        } else {
            newErrors.organisation = "";
        }

        // Validate email
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
            isValid = false;
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = "Please enter a valid email address";
            isValid = false;
        } else {
            newErrors.email = "";
        }

        // Validate phone number
        if (!formData.phoneNumber) {
            newErrors.phoneNumber = "Phone number is required";
            isValid = false;
        } else {
            newErrors.phoneNumber = "";
        }

        // Validate project details
        if (!formData.projectDetails.trim()) {
            newErrors.projectDetails = "Project details are required";
            isValid = false;
        } else {
            newErrors.projectDetails = "";
        }

        // Validate help type
        if (!formData.helpType) {
            newErrors.helpType = "Please select how we can help";
            isValid = false;
        } else {
            newErrors.helpType = "";
        }

        // Validate reCAPTCHA - only if client-side and ReCAPTCHA is loaded
        if (isClient && ReCAPTCHA && !recaptchaValue) {
            newErrors.recaptcha = "Please complete the reCAPTCHA verification";
            isValid = false;
        } else {
            newErrors.recaptcha = "";
        }

        setErrors(newErrors);
        return isValid;
    };

    // Google Ads conversion tracking function
    const gtagReportConversion = (url) => {
        const callback = function () {
            if (typeof(url) != 'undefined') {
                window.location = url;
            }
        };
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'conversion', {
                'send_to': 'AW-1064080135/MN8eCLXuxakbEIemsvsD',
                'event_callback': callback
            });
        }
        return false;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            setIsSubmitting(true);
            setSubmitError('');

            // Include reCAPTCHA token in form data
            const submissionData = {
                ...formData,
                recaptchaToken: recaptchaValue
            };

            const response = await createMeetingEnquiry(submissionData);
            if (response?.status == 200) {
                setFormData({
                    fullName: '',
                    organisation: '',
                    email: '',
                    phoneNumber: defaultPhone,
                    projectDetails: '',
                    helpType: '',
                    message: '',
                    attachment: null
                });
                setRecaptchaValue(null);
                if (recaptchaRef.current) {
                    recaptchaRef.current.reset();
                }
                setIsSubmitting(false);
                setSubmitSuccess(true);
            
                // Trigger Google Ads conversion tracking
                gtagReportConversion();

                // Redirect to thank you page
                setTimeout(() => {
                    navigate(`/thank-you?path=${location.pathname}`);
                }, 1500);
            } else {
                setIsSubmitting(false);
                setSubmitError('Failed to submit form. Please try again.');
            }
        }
    };

    return (
        <div className="text-white bg-dark-100 relative" id="enquiry-form">
            <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[40px] px-4 xl:px-0">
                <div className="max-w-6xl 2xl:max-w-[1440px] m-auto">
                    {title && <SectionTitle
                        text={title}
                        className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
                    />}
                </div>
                <div className="mt-8 md:mt-12 max-w-5xl 2xl:max-w-6xl m-auto p-0.5 pb-0 rounded-2xl md:rounded-3xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
                    <div className="rounded-2xl md:rounded-3xl p-8 md:p-10 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100">

                        <div className="text-center text-lg md:text-2xl font-semibold sf-inter-heading mb-3">
                            Need Additional Assistance?
                        </div>
                        <div className="text-xs md:text-[16px] text-center text-white/60 mb-6">
                            If you have specific questions or require personalized support, please don&apos;t hesitate to contact us directly.
                        </div>

                        {submitSuccess && (
                            <div className="bg-green-500/20 text-sm border border-green-500/30 rounded-md py-3 px-2 mb-6 flex items-center">
                                <IconCheck size={20} className="text-green-500 mr-2" />
                                <span>Thank you! Your inquiry has been submitted successfully.</span>
                            </div>
                        )}

                        {submitError && (
                            <div className="bg-red-500/20 border border-red-500/30 rounded-md p-4 mb-6">
                                <span className="text-red-400">{submitError}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} id="contact-form">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 md:gap-y-4 mt-6">
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="fullName"
                                        className={clsx(inputFloatingClasses, errors.fullName && "border-red-500")}
                                        placeholder="Full Name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="fullName" className={clsx(labelFloatingClasses)}>Full Name</label>
                                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                                </div>
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="organisation"
                                        className={clsx(inputFloatingClasses, errors.organisation && "border-red-500")}
                                        placeholder="Organisation"
                                        value={formData.organisation}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="organisation" className={clsx(labelFloatingClasses)}>Organisation</label>
                                    {errors.organisation && <p className="text-red-500 text-xs mt-1">{errors.organisation}</p>}
                                </div>
                                <div className="relative">
                                    <input
                                        type="email"
                                        id="email"
                                        className={clsx(inputFloatingClasses, errors.email && "border-red-500")}
                                        placeholder="Company Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="email" className={clsx(labelFloatingClasses)}>Company Email Address</label>
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>
                                <div className="relative">
                                    <PhoneInput
                                        defaultCountry="SG"
                                        id="hs-floating-underline-input-phone"
                                        placeholder="Phone number"
                                        value={formData.phoneNumber}
                                        onChange={handlePhoneChange}
                                        className={errors.phoneNumber ? "border-red-500" : ""}
                                    />
                                    {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
                                </div>
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="projectDetails"
                                        className={clsx(inputFloatingClasses, errors.projectDetails && "border-red-500")}
                                        placeholder="Project Details"
                                        value={formData.projectDetails}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="projectDetails" className={clsx(labelFloatingClasses)}>Project Details</label>
                                    {errors.projectDetails && <p className="text-red-500 text-xs mt-1">{errors.projectDetails}</p>}
                                </div>

                                <div className='relative'>
                                    <select
                                        id="helpType"
                                        className={clsx(inputFloatingClasses, errors.helpType && "border-red-500")}
                                        value={formData.helpType}
                                        onChange={handleHelpTypeChange}
                                    >
                                        <option value="" disabled>Select</option>
                                        {["Keynotes","Masterclasses", "Coaching", "Strategic Advisory"].map((item, index) => (
                                            <option key={`option_${index}`} className='text-black uppercase' value={item}>{item}</option>
                                        ))}
                                    </select>
                                    <label htmlFor="helpType" className={clsx(labelFloatingClasses)}>How can we help?</label>
                                    {errors.helpType && <p className="text-red-500 text-xs mt-1">{errors.helpType}</p>}
                                </div>
                            </div>

                            <div className="relative mb-4 mt-4">
                                <textarea
                                    rows="2"
                                    id="message"
                                    className={clsx(inputFloatingClasses)}
                                    placeholder="Message (optional)"
                                    style={{ resize: "none" }}
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                                <label htmlFor="message" className={clsx(labelFloatingClasses)}>Message (optional)</label>
                            </div>

                            <div className='relative my-4'>
                                <div className="flex justify-between items-center">
                                    <label htmlFor="file-upload" className='cursor-pointer flex gap-1 flex-row items-center'>
                                        <IconPaperclip size={16} className='text-[#71A3EE]'/>
                                        <span className='text-[#71A3EE] text-sm'>
                                            {formData.attachment ? formData.attachment.name : 'Attachment (optional)'}
                                        </span>
                                    </label>
                                    {formData.attachment && (
                                        <button
                                            type="button"
                                            onClick={() => setFormData({...formData, attachment: null})}
                                            className="text-red-400 hover:text-red-500 text-xs ml-2 py-1 px-2 rounded-full border border-red-400/30 hover:border-red-400/50 transition-colors"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                                <input
                                    id="file-upload"
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileAttachment}
                                />
                            </div>

                            {/* reCAPTCHA - only render on client side */}
                            {isClient && (
                                <div className="mb-4 flex justify-center">
                                    {ReCAPTCHA ? (
                                        <ReCAPTCHA
                                            ref={recaptchaRef}
                                            sitekey={RECAPTCHA_SITE_KEY}
                                            onChange={handleRecaptchaChange}
                                            onExpired={handleRecaptchaExpired}
                                            theme="dark"
                                        />
                                    ) : (
                                        <div className="flex justify-center py-4">
                                            <div className="text-white/60">Loading reCAPTCHA...</div>
                                        </div>
                                    )}
                                </div>
                            )}
                            {errors.recaptcha && <p className="text-red-500 text-xs mt-1 text-center">{errors.recaptcha}</p>}

                            <div className='flex justify-end mt-6'>
                                <button
                                    type="submit"
                                    className='bg-[#3E414F] py-[10px] md:py-[13px] px-[24px] md:px-[30px] rounded-full font-semibold text-sm md:text-md text-white hover:text-white/90 hover:bg-[#4a4d5d] transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed'
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Processing...
                                        </>
                                    ) : submitLabel}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </div>
  )
}

export default Enquiryform