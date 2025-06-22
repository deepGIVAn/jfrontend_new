import { useState } from "react";
import { useNavigate } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { IconEye, IconEyeOff, IconAlertCircle } from "@tabler/icons-react";
import { inputFloatingClasses, labelFloatingClasses } from "../lib/utils";
import clsx from "clsx";
import { API_URL } from "../env";
import { toast } from "sonner";

export default function ResetPasswordPage({token}) {
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	// Error states
	const [passwordError, setPasswordError] = useState("");
	const [confirmPasswordError, setConfirmPasswordError] = useState("");

	const validateForm = () => {
		let isValid = true;

		// Password validation
		if (!password.trim()) {
			setPasswordError("New password is required");
			isValid = false;
		} else if (password.length < 8) {
			setPasswordError("New password must be at least 8 characters");
			isValid = false;
		} else if (!/(?=.*\d)(?=.*[a-zA-Z])(?=.*[!@#$%^&*])/.test(password)) {
			setPasswordError("New password must include numbers and symbols");
			isValid = false;
		} else {
			setPasswordError("");
		}

		// Confirm password validation
		if (!confirmPassword.trim()) {
			setConfirmPasswordError("Confirm new password is required");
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
	const navigate = useNavigate();
	const [signupError, setSignupError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (validateForm()) {
			setIsLoading(true);
			setSignupError("");

			try {
				// Make the actual API call to reset-password endpoint
				const response = await fetch(`${API_URL}/auth/reset-password`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						password,
						verifyToken: token, 
					}),
				});

				if (!response.ok) {
					toast.error("Reset failed. Please try again.");
					const errorData = await response.json();
					throw new Error(errorData.message || 'Reset failed');
				}

				toast.success("Reset successful!");

				navigate("/signin");
			} catch (error) {
				setSignupError(error.message || "Reset failed. Please try again.");
				setIsLoading(false);
			}
		}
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
								Reset Password
							</h1>
							<form onSubmit={handleSubmit}>
								{/* Password input */}
								<div className="relative mb-2">
									<input
										type={showPassword ? "text" : "password"}
										id="password-input"
										name="password"
										className={clsx(inputFloatingClasses, passwordError && "border-red-500")}
										placeholder="New Password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
									/>
									<label htmlFor="password-input" className={clsx(labelFloatingClasses)}>
										New Password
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
										placeholder="Confirm New Password"
										value={confirmPassword}
										onChange={(e) => setConfirmPassword(e.target.value)}
									/>
									<label htmlFor="confirm-password-input" className={clsx(labelFloatingClasses)}>
										Confirm New Password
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

								{/* Sign up button */}
								<div className="mb-4 relative">
									<Button
										text={isLoading ? "Resetting..." : "Reset"}
										size="large"
										// nohover="true"
										customclassName={`w-full bg-white !text-black hover:!text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15 hover:opacity-90 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
										onClick={handleSubmit}
										disabled={isLoading}
									/>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</WebLayout>
	);
}
