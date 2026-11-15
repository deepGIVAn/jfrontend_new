import { useState, useEffect, useRef } from "react";
import { IconX, IconCircleCheck, IconLoader2 } from "@tabler/icons-react";
import Button from "./Button";
import { useLenis } from "./LenisProvider";
import { API_URL } from "../env.js";

export default function BookPopup({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    termsAccepted: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const lenis = useLenis();
  const dialogRef = useRef(null);
  const previouslyFocused = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previouslyFocused.current = document.activeElement;
      document.body.style.overflow = "hidden";
      if (lenis?.current) lenis.current.stop();
      requestAnimationFrame(() => {
        const focusable = dialogRef.current?.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        focusable?.focus();
      });
    } else {
      document.body.style.overflow = "";
      if (lenis?.current) lenis.current.start();
      previouslyFocused.current?.focus?.();
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClose) {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (lenis?.current) lenis.current.start();
    };
  }, [isOpen, lenis, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.termsAccepted) {
      setErrorMsg("Please fill in all required fields and accept the terms.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    let rawPhone = formData.phone ? formData.phone.trim() : "";
    let finalPhone = null;
    if (rawPhone.length > 0) {
      finalPhone = rawPhone;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: "",
      phone: finalPhone,
      type: "ai_use_cases",
      termsAccepted: formData.termsAccepted,
    };

    try {
      const response = await fetch(`${API_URL}/contacts/create-others`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit form. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Form submission error:", err);
      setErrorMsg(err.message || "Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 md:p-12"
      data-lenis-prevent
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
      aria-labelledby="lead-magnet-title"
      aria-describedby="lead-magnet-desc"
    >
      <div className="min-h-full flex items-center justify-center py-8 sm:py-12">
        <div className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all duration-300 scale-100">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 text-white bg-[#06030A] hover:bg-black/80 rounded-full transition-colors duration-200 cursor-pointer shadow-md"
            aria-label="Close dialog"
          >
            <IconX size={20} className="w-5 h-5" />
          </button>

          {/* Left Side - Image */}
          <div className="w-full md:w-1/2 bg-[#06030A] relative overflow-hidden flex items-center justify-center p-6 md:p-8 min-h-[450px] md:min-h-[550px]">
            <img loading="lazy" decoding="async"
              src="/images/choose_left.png"
              alt=""
              aria-hidden="true"
              className="absolute left-0 top-[-10rem] z-10"
            />
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <img loading="lazy" decoding="async"
                src="/images/jerome_book-400.avif"
                alt="Free AI Guide Book Cover"
                width={400}
                height={580}
                className="h-full w-auto max-h-[600px] md:max-h-[650px] max-w-full object-contain"
              />
            </div>
          </div>

          {/* Right Side - Content & Form */}
          <div className="w-full md:w-1/2 p-8 md:p-14 lg:p-16 flex flex-col justify-center bg-gray-100 text-gray-900">
            {submitted ? (
              <div className="py-4 text-gray-900">
                {/* Top check icon */}
                <div className="mb-4">
                  <IconCircleCheck className="w-12 h-12 text-[#06030A]" stroke={1.5} />
                </div>

                {/* Title */}
                <h2 id="lead-magnet-title" className="text-2xl md:text-3xl font-bold text-[#06030A] mb-6 leading-tight">
                  Thank You – Your Guide Is On Its Way
                </h2>

                {/* Body copy */}
                <div id="lead-magnet-desc" className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed mb-8">
                  <p>
                    Thank you for requesting <strong className="text-[#0A0B11]">101 Ways to Use AI to Grow Your Business</strong>.
                  </p>
                  <p>
                    Please check your inbox for your copy of the guide or{" "}
                    <a
                      href="/assets/101-ways-ai-book-by-dr-jerome-joseph.pdf"
                      download="101-ways-ai-book-by-dr-jerome-joseph.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black font-semibold underline underline-offset-2 hover:text-gray-700 transition-colors"
                    >
                      click here to download your copy
                    </a>
                    .
                  </p>
                  <p>
                    Inside, you will discover practical ways to use AI to save time, work smarter and scale faster across strategy, sales, marketing, productivity, leadership, customer experience and innovation.
                  </p>
                  <p>
                    While you are here, you may also wish to explore how Dr Jerome Joseph and Global Brand Academy can help your organisation build AI confidence, capability and business impact through keynote sessions, masterclasses and customised programmes.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 id="lead-magnet-title" className="text-2xl md:text-3xl font-bold text-[#06030A] leading-tight">
                    101 Practical AI Use Cases to Work Smarter, Lead Better and Grow Faster
                  </h2>
                  <p id="lead-magnet-desc" className="mt-4 text-sm md:text-base text-gray-600">
                    Discover practical ways to use AI across business, leadership, branding, marketing, sales and everyday productivity. Download your complimentary guide and start turning AI possibilities into real-world results.
                  </p>
                </div>

                {errorMsg && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 !bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 !bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Phone Number <span className="text-gray-600 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+65 9123 4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 !bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="termsAccepted" className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        id="termsAccepted"
                        name="termsAccepted"
                        checked={formData.termsAccepted}
                        onChange={handleChange}
                        required
                        className="mt-0.5 w-4 h-4 text-black rounded border-gray-300 focus:ring-black accent-black cursor-pointer"
                      />
                      <span>
                        I consent to the collection and use of my data to receive this resource and relevant updates. I can unsubscribe anytime. <span className="text-red-500">*</span>
                      </span>
                    </label>
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      size="large"
                      disabled={isSubmitting || !formData.termsAccepted}
                      customclassName="w-full !bg-[#06030A] !text-white disabled:opacity-50 disabled:cursor-not-allowed !flex md:!flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span className="inline-flex items-center justify-center gap-2">
                          <IconLoader2 className="w-5 h-5 animate-spin shrink-0" />
                          <span>Submitting...</span>
                        </span>
                      ) : (
                        "Get My Free AI Guide"
                      )}
                    </Button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

