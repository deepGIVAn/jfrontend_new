import { useEffect, useState } from "react";
import { Link, useActionData, useSearchParams } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { IconEye, IconEyeOff, IconAlertCircle } from "@tabler/icons-react";
import { inputFloatingClasses, labelFloatingClasses, isValidEmail } from "../lib/utils";
import clsx from "clsx";
import { API_URL } from "../env";
import { setReturnPath } from "../utils/localStorage";
// import { useDispatch } from "react-redux";
// import { setReturnPath } from "../store/slices/helperSlice";

export default function SignIn() {
  const [searchParams] = useSearchParams();
  const returnPath = searchParams.get("return_path") || null;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [signInSuccess, setSignInSuccess] = useState("");
  // const dispatch = useDispatch();
  
  useEffect(() => {
    // Check if ?email_verified=true is present in the URL
    let email_verified = false;
    email_verified = searchParams.get("email_verified");
    if (email_verified == 'true') {
      setSignInSuccess('Email Verified Successfully.');
    }
  },[])
  
  useEffect(() => {
    if (returnPath && returnPath.trim() != "" && returnPath != null && returnPath != "null" && returnPath != "undefined" && returnPath != undefined) {
      setReturnPath(encodeURIComponent(returnPath));
      // dispatch(setReturnPath(encodeURIComponent(returnPath)));
    }
  }, [returnPath]);

  const validateForm = () => {
    let isValid = true;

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

    // Password validation
    if (!password.trim()) {
      setPasswordError("Password is required");
      isValid = false;
    } else {
      setPasswordError("");
    }

    return isValid;
  };

  const actionData = useActionData();
  const [isLoading, setIsLoading] = useState(false);
  const [signInError, setSignInError] = useState("");

  // Get login error from action data if it exists
  const loginError = actionData?.error;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      setSignInError("");
      setSignInSuccess("");

      try {
        // Make the API call to signin endpoint
        const response = await fetch(`${API_URL}/auth/signin`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
            rememberMe,
            // return_path: returnPath
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Login failed');
        }

        const data = await response.json();
        if (response.status === 200) {
          return window.location.href = data.url;
        } else {
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Login error:", error);
        setSignInError(error.message || "Login failed. Please try again.");
        setIsLoading(false);
      }
    }
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    // Add return path to Google auth URL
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
              {/* Right side - Login form */}
              <div className="w-full lg:w-3/5 flex flex-col justify-center items-center px-4 pt-16 pb-12 md:py-0">
                <div className="w-full max-w-md">
                  <h1 className="text-2xl md:text-3xl font-bold mb-8 md:mb-6 pt-8 md:pt-0">
                      Log in to your account to continue
                  </h1>
                  <form onSubmit={handleSubmit}>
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
                    {/* Password input */}
                    <div className="relative mb-4">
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
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white/60"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                      </button>
                      {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
                    </div>
                    {/* Remember me and Forgot password */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="remember-me"
                          name="rememberMe"
                          value={rememberMe ? "true" : "false"}
                          className="mr-2 h-4 w-4 rounded border border-white/60 bg-transparent accent-[#71A3EE]"
                          checked={rememberMe}
                          onChange={() => setRememberMe(!rememberMe)}
                        />
                        <label htmlFor="remember-me" className="text-sm text-white/80">
                          Remember me
                        </label>
                      </div>
                      <Link to="/forgot-password" className="text-sm text-[#71A3EE] hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    {/* Display login error if any */}
                    {(loginError || signInError) && (
                      <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md flex items-center">
                        <IconAlertCircle size={18} className="text-red-500 mr-2" />
                        <span className="text-red-400 text-sm">{loginError || signInError}</span>
                      </div>
                    )}

                    {/* Display signup success if any */}
                    {signInSuccess && (
                      <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-md flex items-center">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-green-400 text-sm">{signInSuccess}</span>
                      </div>
                    )}


                    {/* Login button */}
                    <div className="mb-4 relative">
                      <Button
                        text={isLoading ? "Logging in..." : "Login"}
                        size="large"
                        customclassName={`w-full bg-white !text-black hover:!text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15 hover:opacity-90 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        onClick={handleSubmit}
                        disabled={isLoading}
                      />
                    </div>
                    {/* Google login */}
                    <div className="mb-4">
                      <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 py-[13px] px-[30px] rounded-full border border-white/15 bg-dark-100/30 backdrop-blur-md text-white font-semibold transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                        onClick={handleGoogleLogin}
                        disabled={isGoogleLoading}
                      >
                        <img loading="lazy" decoding="async" src="/svg/google.svg" alt="Login with Google" title="Login with Google" className="w-5 h-5" />
                        {isGoogleLoading ? "Continue with Google..." : "Continue with Google"}
                      </button>
                    </div>
                    {/* Sign up link */}
                    <div className="text-center">
                      <span className="text-white/60">Don&apos;t have an account? </span>
                      <Link to={`/signup`} className="text-[#71A3EE] hover:underline">
                        Sign up
                      </Link>
                      {/* <Link to={`/signup${returnPath ? `?return_path=${encodeURIComponent(returnPath)}` : ""}`} className="text-[#71A3EE] hover:underline">
                        Sign up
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
