import 'react-phone-number-input/style.css'
import SectionTitle from "../SectionTitle"
import PhoneInput from 'react-phone-number-input'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from "@remix-run/react"
import clsx from 'clsx'
import { inputFloatingClasses, labelFloatingClasses, isValidEmail, isValidName } from '../../lib/utils'
import { IconPaperclip, IconCheck } from '@tabler/icons-react'
import { useContactService } from '../../services/contactService'

const Enquiryform = () => {
    const navigate = useNavigate();
    const { createContact } = useContactService();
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
        email: '',
        phoneNumber: '+65',
        subject: '',
        helpType: '',
        message: '',
        attachment: null
    });

    // Error states
    const [errors, setErrors] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        subject: '',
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

        // Validate subject
        if (!formData.subject.trim()) {
            newErrors.subject = "Subject is required";
            isValid = false;
        } else {
            newErrors.subject = "";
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

            const response = await createContact(submissionData);
            if (response?.status == 200) {
                setFormData({
                    fullName: '',
                    email: '',
                    phoneNumber: '+65',
                    subject: '',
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
                    navigate('/thank-you');
                }, 1500);
            } else {
                setIsSubmitting(false);
                setSubmitError('Failed to submit form. Please try again.');
            }
        }
    };


    return (
    <div className="bg-dark-100 relative text-white z-10">
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto grid grid-cols-1 md:grid-cols-2 gap-8 pb-16 px-4 xl:px-0">
            <div className="max-w-lg">
                <SectionTitle text="How Can We Help You?" className="uppercase text-center md:text-start text-2xl md:text-4xl sf-inter-heading font-bold leading-[40px] mb-3" />
                {/* <div className=""
                    style={headingShadowStyle}
                >
                </div> */}
                <div className="opacity-60 mb-2 md:mb-11 text-sm md:text-lg text-center md:text-start">Whether you&apos;re looking to book Dr. Jerome Joseph for a keynote, masterclass, coaching or strategic consultation, or simply have a question, we&apos;re here to assist. Reach out through the form below or explore other ways to connect.</div>
                <div className='hidden md:block'>
                    <div className="mb-7">
                        <div className="opacity-60 mb-3">Email</div>
                        <a href="mailto:jerome@jeromejoseph.com" target='_blank' rel="noreferrer" className="text-[#8DC8FF]">jerome@jeromejoseph.com</a>
                    </div>
                    <div className="mb-7">
                        <div className="opacity-60 mb-3">Office address</div>
                        <div className="">1 Jln Kilang Timor, #06-01<br/>Pacific Tech Centre, Singapore 159303</div>
                    </div>
                    <div className="mb-7">
                        <div className="opacity-60 mb-3">Mobile</div>
                        <a href="tel:+6592716973" target='_blank' rel="noreferrer" className="">+65 9271 6973</a>
                    </div>
                    <div className="mb-7">
                        <div className="opacity-60 mb-3">Office</div>
                        <a href="tel:+6562887812" target='_blank' rel="noreferrer" className="">+65 6288 7812</a>
                    </div>
                    <div className="mb-7">
                        <a href="https://web.whatsapp.com/send?phone=+6592716973&text=Hello!" target='_blank' rel="noreferrer" className='hidden md:block hover:opacity-100 transition-all duration-300 ease-in-out relative hover:top-[-3px]'><img loading="lazy" decoding="async" src="/images/whatsapp.svg" alt="Chat with Dr. Jerome Joseph on WhatsApp" title="Chat with Dr. Jerome Joseph on WhatsApp" className="h-11 w-auto"/></a>
                        <a href="whatsapp://send?phone=+6592716973&text=Hello!" target='_blank' rel="noreferrer" className='md:hidden'><img loading="lazy" decoding="async" src="/images/whatsapp.svg" alt="Chat with Dr. Jerome Joseph on WhatsApp" title="Chat with Dr. Jerome Joseph on WhatsApp" className="h-11 w-auto"/></a>
                    </div>
                    <div className="max-w-sm">
                        {/* <div className="mb-4">Stay connected and updated on the latest insights and events:</div> */}
                        <div className="mb-4 text-white font-semibold">Follow Dr. Jerome Joseph on his social channels for powerful insights, strategies, and inspiration.</div>
                        <div className="flex gap-8 opacity-80">
                        <a  target="_blank" rel="noreferrer" href="https://www.instagram.com/jeromebrandguy/" aria-label="Dr Jerome Joseph on Instagram">
                        <img loading="lazy" decoding="async"
                            src="/svg/insta.svg"
                            alt="Dr. Jerome Joseph Instagram"
                            title="Follow Dr. Jerome Joseph on Instagram"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        <a target="_blank" rel="noreferrer" href="https://www.tiktok.com/@drjeromejoseph" aria-label="Dr Jerome Joseph on TikTok">
                        <img loading="lazy" decoding="async"
                            src="/svg/tiktok.svg"
                            alt="Dr. Jerome Joseph TikTok"
                            title="Follow Dr. Jerome Joseph on TikTok"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        <a  target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jeromebrandguru" aria-label="Dr Jerome Joseph on LinkedIn">
                        <img loading="lazy" decoding="async"
                            src="/svg/linkedin.svg"
                            alt="Dr. Jerome Joseph LinkedIn"
                            title="Follow Dr. Jerome Joseph on LinkedIn"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        <a target="_blank" rel="noreferrer" href="https://www.facebook.com/jeromejoseph" aria-label="Dr Jerome Joseph on Facebook">
                        <img loading="lazy" decoding="async"
                            src="/svg/facebook.svg"
                            alt="Dr. Jerome Joseph Facebook"
                            title="Follow Dr. Jerome Joseph on Facebook"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        <a target="_blank" rel="noreferrer" href="https://www.youtube.com/jeromejoseph" aria-label="Dr Jerome Joseph on YouTube">
                        <img loading="lazy" decoding="async"
                            src="/svg/youtube.svg"
                            alt="Dr. Jerome Joseph YouTube"
                            title="Subscribe to Dr. Jerome Joseph on YouTube"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-lg ms-auto">
                <div id="contact-form" className="ms-auto w-fit p-[1px] rounded-2xl border border-[#0A0B11]">
                    <div className="rounded-2xl p-8 md:p-10 bg-white text-gray-900">
                        <div className="text-center text-lg md:text-2xl font-semibold sf-inter-heading mb-3 text-gray-900">
                            We&apos;d Love to Hear From You!
                        </div>
                        <div className="text-sm md:text-[16px] text-center text-gray-600 mb-6">
                            Please fill out the form below, and we&apos;ll get back to you promptly.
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

                        <form onSubmit={handleSubmit}>
                            <div className="relative mb-4">
                                <input
                                    type="text"
                                    id="fullName"
                                    className={clsx(
                                        "outline-0 peer py-4 px-0 block w-full bg-transparent border-t-transparent border-b-[1.5px] border-x-transparent border-gray-300 text-gray-900 text-sm placeholder:text-transparent focus:border-b-[#0A0B11] focus:ring-0 focus:pt-6 focus:pb-2 [&:not(:placeholder-shown)]:pt-6 [&:not(:placeholder-shown)]:pb-2",
                                        errors.fullName && "border-red-500"
                                    )}
                                    placeholder="Full Name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                                <label
                                    htmlFor="fullName"
                                    className="absolute top-0 start-0 py-4 px-0 h-full text-sm truncate pointer-events-none transition ease-in duration-150 border border-transparent origin-[0_0] text-gray-500 peer-focus:scale-[80%] peer-focus:translate-x-0 peer-focus:-translate-y-2 peer-focus:text-gray-700 peer-[:not(:placeholder-shown)]:scale-[80%] peer-[:not(:placeholder-shown)]:translate-x-0 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:text-gray-700"
                                >
                                    Full Name
                                </label>
                                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                            </div>

                            <div className="relative mb-4">
                                <input
                                    type="email"
                                    id="email"
                                    className={clsx(
                                        "outline-0 peer py-4 px-0 block w-full bg-transparent border-t-transparent border-b-[1.5px] border-x-transparent border-gray-300 text-gray-900 text-sm placeholder:text-transparent focus:border-b-[#0A0B11] focus:ring-0 focus:pt-6 focus:pb-2 [&:not(:placeholder-shown)]:pt-6 [&:not(:placeholder-shown)]:pb-2",
                                        errors.email && "border-red-500"
                                    )}
                                    placeholder="Email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute top-0 start-0 py-4 px-0 h-full text-sm truncate pointer-events-none transition ease-in duration-150 border border-transparent origin-[0_0] text-gray-500 peer-focus:scale-[80%] peer-focus:translate-x-0 peer-focus:-translate-y-2 peer-focus:text-gray-700 peer-[:not(:placeholder-shown)]:scale-[80%] peer-[:not(:placeholder-shown)]:translate-x-0 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:text-gray-700"
                                >
                                    Email address
                                </label>
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>

                            <div className="relative mb-4 border-b-[1.5px] border-gray-300 focus-within:border-b-[#0A0B11] pt-1">
                                <PhoneInput
                                    defaultCountry="SG"
                                    id="hs-floating-underline-input-phone"
                                    placeholder="Phone number"
                                    value={formData.phoneNumber}
                                    onChange={handlePhoneChange}
                                    className={clsx(
                                        "py-2 text-gray-900 text-sm [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:border-none [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:text-gray-900 [&_.PhoneInputInput]:placeholder-gray-400 [&_.PhoneInputCountrySelect]:text-gray-900 [&_.PhoneInputCountrySelect]:bg-white",
                                        errors.phoneNumber && "border-red-500"
                                    )}
                                />
                                {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
                            </div>

                            <div className="relative mb-4">
                                <input
                                    type="text"
                                    id="subject"
                                    className={clsx(
                                        "outline-0 peer py-4 px-0 block w-full bg-transparent border-t-transparent border-b-[1.5px] border-x-transparent border-gray-300 text-gray-900 text-sm placeholder:text-transparent focus:border-b-[#0A0B11] focus:ring-0 focus:pt-6 focus:pb-2 [&:not(:placeholder-shown)]:pt-6 [&:not(:placeholder-shown)]:pb-2",
                                        errors.subject && "border-red-500"
                                    )}
                                    placeholder="Subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                />
                                <label
                                    htmlFor="subject"
                                    className="absolute top-0 start-0 py-4 px-0 h-full text-sm truncate pointer-events-none transition ease-in duration-150 border border-transparent origin-[0_0] text-gray-500 peer-focus:scale-[80%] peer-focus:translate-x-0 peer-focus:-translate-y-2 peer-focus:text-gray-700 peer-[:not(:placeholder-shown)]:scale-[80%] peer-[:not(:placeholder-shown)]:translate-x-0 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:text-gray-700"
                                >
                                    Subject
                                </label>
                                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                            </div>

                            <div className='relative mb-4'>
                                <select
                                    id="helpType"
                                    className={clsx(
                                        "outline-0 peer py-4 px-0 block w-full bg-transparent border-t-transparent border-b-[1.5px] border-x-transparent border-gray-300 text-gray-900 text-sm focus:border-b-[#0A0B11] focus:ring-0 focus:pt-6 focus:pb-2 [&:not(:placeholder-shown)]:pt-6 [&:not(:placeholder-shown)]:pb-2",
                                        errors.helpType && "border-red-500"
                                    )}
                                    value={formData.helpType}
                                    onChange={handleHelpTypeChange}
                                >
                                    <option value="" disabled className="text-gray-500">Select</option>
                                    {["Keynotes","Masterclasses", "Coaching", "Strategic Advisory"].map((item, index) => (
                                        <option key={`option_${index}`} className='text-gray-900 uppercase bg-white' value={item}>{item}</option>
                                    ))}
                                </select>
                                <label
                                    htmlFor="helpType"
                                    className="absolute top-0 start-0 py-4 px-0 h-full text-sm truncate pointer-events-none transition ease-in duration-150 border border-transparent origin-[0_0] text-gray-500 peer-focus:scale-[80%] peer-focus:translate-x-0 peer-focus:-translate-y-2 peer-focus:text-gray-700 peer-[:not(:placeholder-shown)]:scale-[80%] peer-[:not(:placeholder-shown)]:translate-x-0 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:text-gray-700"
                                >
                                    How can we help?
                                </label>
                                {errors.helpType && <p className="text-red-500 text-xs mt-1">{errors.helpType}</p>}
                            </div>

                            <div className="relative mb-4">
                                <textarea
                                    rows="2"
                                    id="message"
                                    className="outline-0 peer py-4 px-0 block w-full bg-transparent border-t-transparent border-b-[1.5px] border-x-transparent border-gray-300 text-gray-900 text-sm placeholder:text-transparent focus:border-b-[#0A0B11] focus:ring-0 focus:pt-6 focus:pb-2 [&:not(:placeholder-shown)]:pt-6 [&:not(:placeholder-shown)]:pb-2"
                                    placeholder="Message (optional)"
                                    style={{ resize: "none" }}
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                                <label
                                    htmlFor="message"
                                    className="absolute top-0 start-0 py-4 px-0 h-full text-sm truncate pointer-events-none transition ease-in duration-150 border border-transparent origin-[0_0] text-gray-500 peer-focus:scale-[80%] peer-focus:translate-x-0 peer-focus:-translate-y-2 peer-focus:text-gray-700 peer-[:not(:placeholder-shown)]:scale-[80%] peer-[:not(:placeholder-shown)]:translate-x-0 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:text-gray-700"
                                >
                                    Message (optional)
                                </label>
                            </div>

                            <div className='relative my-4'>
                                <div className="flex justify-between items-center">
                                    <label htmlFor="file-upload" className='cursor-pointer flex gap-1 flex-row items-center'>
                                        <IconPaperclip size={16} className='text-blue-600'/>
                                        <span className='text-blue-600 text-sm font-medium'>
                                            {formData.attachment ? formData.attachment.name : 'Attachment (optional)'}
                                        </span>
                                    </label>
                                    {formData.attachment && (
                                        <button
                                            type="button"
                                            onClick={() => setFormData({...formData, attachment: null})}
                                            className="text-red-500 hover:text-red-600 text-xs ml-2 py-1 px-2 rounded-full border border-red-200 hover:border-red-300 transition-colors"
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
                                <div className="mb-4">
                                    {ReCAPTCHA ? (
                                        <ReCAPTCHA
                                            ref={recaptchaRef}
                                            sitekey={RECAPTCHA_SITE_KEY}
                                            onChange={handleRecaptchaChange}
                                            onExpired={handleRecaptchaExpired}
                                            theme="light"
                                            className="flex justify-center"
                                        />
                                    ) : (
                                        <div className="flex justify-center py-4">
                                            <div className="text-gray-500">Loading reCAPTCHA...</div>
                                        </div>
                                    )}
                                    {errors.recaptcha && <p className="text-red-500 text-xs mt-1">{errors.recaptcha}</p>}
                                </div>
                            )}

                            <div className='flex justify-end mt-6'>
                                <button
                                    type="submit"
                                    className='bg-[#0A0B11] py-[10px] md:py-[13px] px-[24px] md:px-[30px] rounded-full font-semibold text-sm md:text-md text-white hover:bg-black transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed'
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
                                    ) : "Submit inquiry"}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>

                <div className='block md:hidden mt-8 text-sm'>
                    <div className="mb-5">
                        <div className="opacity-60 mb-3">Email</div>
                        <a href="mailto:jerome@jeromejoseph.com" target='_blank' rel="noreferrer" className="text-[#8DC8FF]">jerome@jeromejoseph.com</a>
                    </div>
                    <div className="mb-5">
                        <div className="opacity-60 mb-3">Office address</div>
                        <div className="">1 Jln Kilang Timor, #06-01<br/>Pacific Tech Centre, Singapore 159303</div>
                    </div>
                    <div className="mb-5">
                        <div className="opacity-60 mb-3">Mobile</div>
                        <a href="tel:+6592716973" target='_blank' rel="noreferrer" className="">+65 9271 6973</a>
                    </div>
                    <div className="mb-5">
                        <div className="opacity-60 mb-3">Office</div>
                        <a href="tel:+6562887812" target='_blank' rel="noreferrer" className="">+65 6288 7812</a>
                    </div>
                    <div className="mb-5">
                        <a href="whatsapp://send?phone=+6592716973&text=Hello!" target='_blank' rel="noreferrer" className='md:hidden'><img loading="lazy" decoding="async" src="/images/whatsapp.svg" alt="Chat with Dr. Jerome Joseph on WhatsApp" title="Chat with Dr. Jerome Joseph on WhatsApp" className="h-11 w-auto"/></a>
                    </div>
                    <div className="max-w-sm">
                        <div className="mb-4 text-white font-semibold">Follow Dr. Jerome Joseph on his social channels for powerful insights, strategies, and inspiration.</div>
                        {/* <div className="mb-4">Stay connected and updated on the latest insights and events:</div> */}
                        <div className="flex gap-6 opacity-80">
                        <a  target="_blank" rel="noreferrer" href="https://www.instagram.com/jeromebrandguy/" aria-label="Dr Jerome Joseph on Instagram">
                        <img loading="lazy" decoding="async"
                                src="/svg/insta.svg"
                                alt="Dr. Jerome Joseph Instagram"
                                title="Follow Dr. Jerome Joseph on Instagram"
                                className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                                style={{ width: "24px", height: "24px" }}
                            />
                        </a>
                        <a target="_blank" rel="noreferrer" href="https://www.tiktok.com/@drjeromejoseph" aria-label="Dr Jerome Joseph on TikTok">
                        <img loading="lazy" decoding="async"
                                src="/svg/tiktok.svg"
                                alt="Dr. Jerome Joseph TikTok"
                                title="Follow Dr. Jerome Joseph on TikTok"
                                className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                                style={{ width: "24px", height: "24px" }}
                            />
                        </a>
                        <a  target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jeromebrandguru" aria-label="Dr Jerome Joseph on LinkedIn">
                        <img loading="lazy" decoding="async"
                            src="/svg/linkedin.svg"
                            alt="Dr. Jerome Joseph LinkedIn"
                            title="Follow Dr. Jerome Joseph on LinkedIn"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        <a target="_blank" rel="noreferrer" href="https://www.facebook.com/jeromejoseph" aria-label="Dr Jerome Joseph on Facebook">
                        <img loading="lazy" decoding="async"
                            src="/svg/facebook.svg"
                            alt="Dr. Jerome Joseph Facebook"
                            title="Follow Dr. Jerome Joseph on Facebook"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        <a target="_blank" rel="noreferrer" href="https://www.youtube.com/jeromejoseph" aria-label="Dr Jerome Joseph on YouTube">
                        <img loading="lazy" decoding="async"
                            src="/svg/youtube.svg"
                            alt="Dr. Jerome Joseph YouTube"
                            title="Subscribe to Dr. Jerome Joseph on YouTube"
                            className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                            style={{ width: "24px", height: "24px" }}
                        />
                        </a>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </div>
  )
}

export default Enquiryform