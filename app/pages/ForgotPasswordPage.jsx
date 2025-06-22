import { useState } from "react";
import { Link, useActionData, useNavigate } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { IconAlertCircle } from "@tabler/icons-react";
import { inputFloatingClasses, labelFloatingClasses, isValidEmail } from "../lib/utils";
import clsx from "clsx";
import { API_URL } from "../env";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
	const [email, setEmail] = useState("");
	const [emailError, setEmailError] = useState("");
	const navigate = useNavigate();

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

			try {
				// Make the API call to forgot-password endpoint
				const response = await fetch(`${API_URL}/auth/forgot-password`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						email,
					}),
				});

				if (!response.ok) {
					const errorData = await response.json();
					throw new Error(errorData.message || 'Forgot password request failed');
				}

				// const data = await response.json();
				if (response.status === 200) {
						toast.success("Reset link sent to your email.");
						setEmail("");
						navigate("/signin");
						// return window.location.href = data.url;
				}
			} catch (error) {
				console.error("Forgot password error:", error);
				setSignInError(error.message || "Forgot password request failed. Please try again.");
			}
			setIsLoading(false);
		}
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
											Forgot Password ?
									</h1>
									<form onSubmit={handleSubmit}>
										{/* Email input */}
										<div className="relative mb-8">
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
										{/* Display login error if any */}
										{(loginError || signInError) && (
											<div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md flex items-center">
												<IconAlertCircle size={18} className="text-red-500 mr-2" />
												<span className="text-red-400 text-sm">{loginError || signInError}</span>
											</div>
										)}
										{/* Login button */}
										<div className="mb-4 relative">
											<Button
												text={isLoading ? "Sending..." : "Send Reset Link"}
												size="large"
												customclassName={`w-full bg-white !text-black hover:!text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15 hover:opacity-90 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
												onClick={handleSubmit}
												disabled={isLoading}
											/>
										</div>
									{/* Login link */}
									<div className="text-center">
										<span className="text-white/60">Already have an account? </span>
										<Link to={`/signin`} className="text-[#71A3EE] hover:underline">
											Log in
										</Link>
									</div>
									</form>
								</div>
							</div>
				</div>
			</div>
		</WebLayout>
	);
}
