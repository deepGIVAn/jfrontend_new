import { useState, useEffect } from 'react';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { IconX, IconCheck, IconPhone, IconMapPin, IconBrandWhatsapp } from '@tabler/icons-react';
import Button from '../Button';
import { useContactService } from '../../services/contactService';
import { isValidEmail, isValidName } from '../../lib/utils';
import { useLenis } from '../LenisProvider';

/** This page's own copy of the site contact popup. Changes here do not affect other pages. */
export default function ContactPopup({ isOpen, onClose }) {
  const { createContact } = useContactService();
  const lenis = useLenis();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '+60',
    message: '',
    dataPolicyAccepted: true,
    marketingAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (lenis?.current) lenis.current.stop();
    } else {
      document.body.style.overflow = '';
      if (lenis?.current) lenis.current.start();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (lenis?.current) lenis.current.start();
    };
  }, [isOpen, lenis, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { value, type, checked } = e.target;
    const id = e.target.id.replace('popup-', '');
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));

    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      phoneNumber: value || '',
    }));
    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (!isValidName(formData.fullName)) {
      newErrors.fullName = 'Please enter a valid full name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phoneNumber || formData.phoneNumber.length < 5) {
      newErrors.phoneNumber = 'Contact number is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    if (!formData.dataPolicyAccepted) {
      newErrors.dataPolicyAccepted = 'You must accept the Data Protection Policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        subject: 'Keynote Speaker Malaysia: event availability',
        helpType: 'Keynote Malaysia Enquiry',
        message: formData.message,
      };

      const res = await createContact(payload);
      if (res && (res.status === 200 || res.status === 201 || res.success)) {
        setSubmitSuccess(true);
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '+60',
          message: '',
          dataPolicyAccepted: true,
          marketingAccepted: false,
        });
      } else {
        setSubmitError(res?.message || 'Failed to send inquiry. Please try again.');
      }
    } catch (err) {
      console.error('ContactPopup submit error:', err);
      setSubmitError('Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  return (
    // Clicking the backdrop closes the popup; Escape does the same for keyboards
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 md:p-12"
      data-lenis-prevent
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
    >
      <div className="min-h-full flex items-center justify-center py-8 sm:py-12">
        <div className="relative w-full max-w-6xl bg-white text-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in duration-200">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 z-50 p-2 sm:p-2.5 text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
            aria-label="Close popup"
          >
            <IconX size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column: Form */}
            <div className="md:col-span-8 p-5 sm:p-8 md:p-12 flex flex-col justify-between">
              <div>
                {/* Header with Title */}
                <div className="mb-6 pr-10 sm:pr-14">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                   Check Event Availability
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Share your date, city, audience and theme, and we&apos;ll reply with availability.
                  </p>
                </div>

              {submitSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-6 text-center my-8">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                    <IconCheck size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Thank you!</h3>
                  <p className="text-sm text-emerald-700">
                    Your message has been received. Our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-5 text-xs font-semibold text-emerald-600 hover:underline uppercase tracking-wider cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {submitError && (
                    <div className="p-3 text-xs bg-red-50 border border-red-200 text-red-600 rounded-xl">
                      {submitError}
                    </div>
                  )}

                  {/* Name and Phone side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="popup-fullName" className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1">
                        NAME *
                      </label>
                      <input
                        type="text"
                        id="popup-fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#0A0B11] focus:outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-[11px] mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="popup-phoneNumber" className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1">
                        CONTACT NO *
                      </label>
                      <PhoneInput
                        id="popup-phoneNumber"
                        defaultCountry="MY"
                        placeholder="Enter contact number"
                        value={formData.phoneNumber}
                        onChange={handlePhoneChange}
                        className="w-full h-12 flex items-center bg-gray-50 border border-gray-200 px-3.5 rounded-xl transition-colors focus-within:bg-white focus-within:border-[#0A0B11] [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:border-none [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:focus:outline-none [&_.PhoneInputInput]:text-sm [&_.PhoneInputInput]:text-gray-900 [&_.PhoneInputInput]:placeholder-gray-400 [&_.PhoneInputInput]:h-full [&_.PhoneInputInput]:w-full [&_.PhoneInputCountrySelect]:bg-transparent [&_.PhoneInputCountry]:h-full [&_.PhoneInputCountry]:flex [&_.PhoneInputCountry]:items-center"
                      />
                      {errors.phoneNumber && (
                        <p className="text-red-500 text-[11px] mt-1">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="popup-email" className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1">
                      EMAIL *
                    </label>
                    <input
                      type="email"
                      id="popup-email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-3.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#0A0B11] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="popup-message" className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1">
                      TYPE YOUR MESSAGE HERE *
                    </label>
                    <textarea
                      id="popup-message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Event date, city, audience size and theme"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#0A0B11] focus:outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-[11px] mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-2 pt-1 text-xs text-gray-600">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        id="popup-dataPolicyAccepted"
                        checked={formData.dataPolicyAccepted}
                        onChange={handleChange}
                        className="mt-0.5 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                      />
                      <span>
                        I agree to the collection and use of my personal data. *
                      </span>
                    </label>
                    {errors.dataPolicyAccepted && (
                      <p className="text-red-500 text-[11px]">{errors.dataPolicyAccepted}</p>
                    )}

                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        id="popup-marketingAccepted"
                        checked={formData.marketingAccepted}
                        onChange={handleChange}
                        className="mt-0.5 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                      />
                      <span>
                        I would like to receive marketing materials and promotional updates.
                      </span>
                    </label>
                  </div>

                  {/* Submit Button using custom Button component */}
                  <div className="pt-2">
                    <Button
                      text={isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                      size="large"
                      disabled={isSubmitting}
                      onClick={handleSubmit}
                      customclassName="!w-full !bg-[#0A0B11] !text-white"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact Info & Support Media */}
          <div className="md:col-span-4 bg-gray-50/70 p-5 sm:p-8 md:p-10 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Talk to us directly
              </h3>

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <a
                  href="https://web.whatsapp.com/send?phone=+6592716973&text=Hello!"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-medium rounded-xl text-sm transition-all shadow-sm"
                >
                  <IconBrandWhatsapp size={20} />
                  <span>Whatsapp Us</span>
                </a>

                <a
                  href="tel:+6592716973"
                  className="flex items-center justify-center gap-2.5 w-full py-3 px-4 bg-white border border-neutral-200 text-neutral-800 hover:bg-neutral-100 font-bold rounded-xl text-sm transition-all shadow-sm"
                >
                  <IconPhone size={18} />
                  <span>+65 9271 6973</span>
                </a>

                <a
                  href="https://maps.app.goo.gl/nHLHmhRogrotSka1A"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-3 px-4 bg-white border border-neutral-200 text-neutral-800 hover:bg-neutral-100 font-medium rounded-xl text-sm transition-all shadow-sm"
                >
                  <IconMapPin size={18} className="shrink-0" />
                  <span>Find us at  Dr. Jerome Joseph</span>
                </a>
              </div>

              {/* Support Image */}
              <div className="rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm bg-white mb-6">
                <img loading="lazy" decoding="async"
                  src="/images/customer_support.avif"
                  alt="Customer Support"
                  className="w-full h-44 object-cover"
                />
              </div>
            </div>

            {/* Social Media Links matching exact reference design */}
            <div className="flex items-center justify-center gap-4 md:gap-2 lg:gap-6 pt-4 border-t border-gray-200/60">
              {/* LinkedIn: Solid blue square with white "in" */}
              <a
                href="https://www.linkedin.com/in/jeromebrandguru"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 transition-transform"
                title="LinkedIn"
                aria-label="Dr Jerome Joseph on LinkedIn"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <rect width="24" height="24" rx="4" fill="#0066CC"/>
                  <path fill="white" d="M5.5 9.5H8V18H5.5V9.5zM6.75 6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM10.5 9.5H13v1.2h.03c.35-.65 1.2-1.35 2.47-1.35 2.65 0 3.15 1.75 3.15 4V18h-2.5v-4.13c0-1-.02-2.25-1.37-2.25-1.37 0-1.58 1.07-1.58 2.18V18H10.5V9.5z"/>
                </svg>
              </a>

              {/* Instagram: Magenta outline camera */}
              <a
                href="https://www.instagram.com/jeromebrandguy/"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 transition-transform"
                title="Instagram"
                aria-label="Dr Jerome Joseph on Instagram"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="#E1306C" strokeWidth="2.2"/>
                  <circle cx="12" cy="12" r="4.2" stroke="#E1306C" strokeWidth="2.2"/>
                  <circle cx="17.2" cy="6.8" r="1.3" fill="#E1306C"/>
                </svg>
              </a>

              {/* Facebook: Solid blue circle with white "f" */}
              <a
                href="https://www.facebook.com/jeromejoseph"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 transition-transform"
                title="Facebook"
                aria-label="Dr Jerome Joseph on Facebook"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="#1877F2"/>
                  <path fill="white" d="M15.12 12.7l.45-3.05h-2.93V7.67c0-.84.23-1.41 1.44-1.41h1.53V3.53c-.76-.1-1.53-.15-2.3-.15-2.28 0-3.84 1.39-3.84 3.95v2.32H6.77v3.05h2.7v7.38c.55.08 1.1.12 1.66.12.56 0 1.11-.04 1.66-.12v-7.38h2.33z"/>
                </svg>
              </a>

              {/* X: Standalone X logo */}
              <a
                href="https://x.com/jeromejoseph"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 transition-transform"
                title="X"
                aria-label="Dr Jerome Joseph on X"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#000000" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* YouTube: Red rounded badge with white play triangle */}
              <a
                href="https://www.youtube.com/jeromejoseph"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 transition-transform"
                title="YouTube"
                aria-label="Dr Jerome Joseph on YouTube"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/>
                  <path fill="white" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
