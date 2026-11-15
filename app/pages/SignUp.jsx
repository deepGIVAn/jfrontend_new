import { useState } from "react";
import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { IconEye, IconEyeOff, IconAlertCircle } from "@tabler/icons-react";
import { inputFloatingClasses, labelFloatingClasses, isValidEmail, isValidName } from "../lib/utils";
import clsx from "clsx";
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { API_URL } from "../env";

export default function SignUp() {
  // const [searchParams] = useSearchParams();
  // const returnPath = searchParams.get("return_path") || null;
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+65");
  const [business, setBusiness] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Error states
  const [fullNameError, setFullNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [businessError, setBusinessError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const validateForm = () => {
    let isValid = true;

    // Full name validation
    if (!fullName.trim()) {
      setFullNameError("Full name is required");
      isValid = false;
    } else if (!isValidName(fullName)) {
      setFullNameError("Please enter a valid name");
      isValid = false;
    } else {
      setFullNameError("");
    }

    // Email validation
    if (!email.trim()) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!isValidEmail(email)) {
      setEmailError("Please enter a valid email address");
      isValid = false;
    } else {
      setEmailError("");
    }

    // Phone number validation
    if (!phoneNumber) {
      setPhoneNumberError("Phone number is required");
      isValid = false;
    } else {
      setPhoneNumberError("");
    }

    // Business validation
    if (!business) {
      setBusinessError("Please select a business type");
      isValid = false;
    } else {
      setBusinessError("");
    }

    // Password validation
    if (!password.trim()) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      isValid = false;
    } else if (!/(?=.*\d)(?=.*[a-zA-Z])(?=.*[!@#$%^&*])/.test(password)) {
      setPasswordError("Password must include numbers and symbols");
      isValid = false;
    } else {
      setPasswordError("");
    }

    // Confirm password validation
    if (!confirmPassword.trim()) {
      setConfirmPasswordError("Confirm password is required");
      isValid = false;
    } else if (confirmPassword !== password) {
      setConfirmPasswordError("Passwords do not match");
      isValid = false;
    } else {
      setConfirmPasswordError("");
    }

    return isValid;
  };

  // Add navigation hook
  const [signupError, setSignupError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      setSignupError("");
      setSignupSuccess("");

      try {
        // Make the actual API call to signup endpoint
        const response = await fetch(`${API_URL}/auth/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: fullName,
            email,
            password,
            confirmPassword,
            business,
            phone: phoneNumber
          }),
        });

        if (!response.ok) {
          setSignupError("Signup failed. Please try again.");
          const errorData = await response.json();
          throw new Error(errorData.message || 'Signup failed');
        }

        setSignupSuccess("Almost done! Verify your email to finish signup.");
        // toast.success("Almost done! Verify your email to finish signup.");

        // Clear form fields on success
        setFullName("");
        setEmail("");
        setPhoneNumber("+65");
        setBusiness("");
        setPassword("");
        setConfirmPassword("");
        setIsLoading(false);
      } catch (error) {
        setSignupError(error.message || "Signup failed. Please try again.");
        setIsLoading(false);
      }
    }
  };

  const handleGoogleSignUp = () => {
    setIsGoogleLoading(true);
    window.location.href = `${API_URL}/auth/google`;
    // if (returnPath) {
    //   window.location.href = `${API_URL}/auth/google?return_path=${encodeURIComponent(returnPath)}`;
    // } else {
    // }
  };

  return (
    <WebLayout footer={false} animate={false} bot={false}>
      <div className="bg-dark-100 text-white overflow-hidden">
        <div className="min-h-screen flex flex-col md:flex-row">
          {/* Left side - Background image */}
          <div className="hidden lg:block lg:w-2/5 bg-cover bg-center" style={{ backgroundImage: "url('/images/login_background.avif')" }}>
          </div>
          {/* Right side - Sign up form */}
          <div className="w-full lg:w-3/5 flex flex-col justify-center items-center px-4 !pt-24 !pb-24">
            <div className="w-full max-w-md">
              <h1 className="text-2xl md:text-3xl font-bold mb-8 md:mb-4 pt-8 md:pt-0">
                Create your account and get started
              </h1>
              <form onSubmit={handleSubmit}>
                {/* Full name input */}
                <div className="relative mb-2">
                  <input
                    type="text"
                    id="fullname-input"
                    name="name"
                    className={clsx(inputFloatingClasses, fullNameError && "border-red-500")}
                    placeholder="Full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <label htmlFor="fullname-input" className={clsx(labelFloatingClasses)}>
                    Full name
                  </label>
                  {fullNameError && <p className="text-red-500 text-xs mt-1">{fullNameError}</p>}
                </div>

                {/* Email input */}
                <div className="relative mb-2">
                  <input
                    type="text"
                    id="email-input"
                    name="email"
                    className={clsx(inputFloatingClasses, emailError && "border-red-500")}
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <label htmlFor="email-input" className={clsx(labelFloatingClasses)}>
                    Email address
                  </label>
                  {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
                </div>

                {/* Phone number input */}
                <div className="relative mb-2">
                  <PhoneInput
                    defaultCountry="SG"
                    id="hs-floating-underline-input-phone"
                    name="phone"
                    placeholder="Phone number"
                    value={phoneNumber}
                    onChange={(newValue) => {
                      setPhoneNumber(newValue || '');
                    }}
                    className={phoneNumberError ? "border-red-500" : ""}
                  />
                  {phoneNumberError && <p className="text-red-500 text-xs mt-1">{phoneNumberError}</p>}
                </div>

                {/* Business type dropdown */}
                <div className="relative mb-2">
                  <select
                    id="business-input"
                    name="business"
                    className={clsx(inputFloatingClasses, businessError && "border-red-500")}
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                  >
                    <option value="" disabled>Select</option>
                    {["Business", "Individual", "Agency", "Enterprise"].map((item, index) => (
                      <option key={`option_${index}`} className="text-black" value={item}>{item}</option>
                    ))}
                  </select>
                  <label htmlFor="business-input" className={clsx(labelFloatingClasses)}>
                    Business
                  </label>
                  {businessError && <p className="text-red-500 text-xs mt-1">{businessError}</p>}
                </div>

                {/* Password input */}
                <div className="relative mb-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password-input"
                    name="password"
                    className={clsx(inputFloatingClasses, passwordError && "border-red-500")}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <label htmlFor="password-input" className={clsx(labelFloatingClasses)}>
                    Password
                  </label>
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 transform -translate-y-3/4 text-white/60"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                  </button>
                  {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
                  {!passwordError && <p className="text-white/60 text-xs mt-1">Password must be of 8 characters including numbers and symbols.</p>}
                </div>

                {/* Confirm Password input */}
                <div className="relative mb-6">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirm-password-input"
                    name="confirmPassword"
                    className={clsx(inputFloatingClasses, confirmPasswordError && "border-red-500")}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <label htmlFor="confirm-password-input" className={clsx(labelFloatingClasses)}>
                    Confirm Password
                  </label>
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white/60"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                  </button>
                  {confirmPasswordError && <p className="text-red-500 text-xs mt-1">{confirmPasswordError}</p>}
                </div>

                {/* Display signup error if any */}
                {signupError && (
                  <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md flex items-center">
                    <IconAlertCircle size={18} className="text-red-500 mr-2" />
                    <span className="text-red-400 text-sm">{signupError}</span>
                  </div>
                )}

                {/* Display signup success if any */}
                {signupSuccess && (
                  <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-md flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-green-400 text-sm">{signupSuccess}</span>
                  </div>
                )}

                {/* Sign up button */}
                <div className="mb-4 relative">
                  <Button
                    text={isLoading ? "Creating account..." : "Sign up"}
                    size="large"
                    // nohover="true"
                    customclassName={`w-full bg-white !text-black hover:!text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15 hover:opacity-90 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                    onClick={handleSubmit}
                    disabled={isLoading}
                  />
                </div>

                {/* Google sign up */}
                <div className="mb-4">
                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 py-[13px] px-[30px] rounded-full border border-white/15 bg-dark-100/30 backdrop-blur-md text-white font-semibold transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                    onClick={handleGoogleSignUp}
                    disabled={isGoogleLoading}
                  >
                    <img loading="lazy" decoding="async" src="/svg/google.svg" alt="Sign up with Google" title="Sign up with Google" className="w-5 h-5" />
                    {isGoogleLoading ? "Continue with Google..." : "Continue with Google"}
                  </button>
                </div>

                {/* Login link */}
                <div className="text-center">
                  <span className="text-white/60">Already have an account? </span>
                  <Link to={`/signin`} className="text-[#71A3EE] hover:underline">
                    Log in
                  </Link>
                  {/* <Link to={`/signin${returnPath ? `?return_path=${encodeURIComponent(returnPath)}` : ""}`} className="text-[#71A3EE] hover:underline">
                    Log in
                  </Link> */}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </WebLayout>
  );
}
