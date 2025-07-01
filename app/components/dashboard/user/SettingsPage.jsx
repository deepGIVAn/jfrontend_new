import { useState, useRef, useEffect } from 'react';
// import { useNavigate } from '@remix-run/react';
import { IconCamera, IconEye, IconEyeOff, IconX } from '@tabler/icons-react';
import clsx from 'clsx';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { inputFloatingClasses, labelFloatingClasses } from '../../../lib/utils';
import Button from '../../Button';
import { useAuthService } from '../../../services/authService';
import { toast } from 'sonner';
import { Form } from '@remix-run/react'; // if using Remix
import PopupOverlayWhite from '../../common/PopupOverlayWhite';

export default function SettingsPage({user, profile, setProfile}) {
	// const navigate = useNavigate();
	const logoutFormRef = useRef();
	const { updateProfile, getProfile, updatePassword, updateNotifications, updateStatus, unlinkGoogle } = useAuthService();

	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupType, setPopupType] = useState('');

	const openPopup = (type) => {
		setPopupType(type);
		setIsPopupOpen(true);
	}

	const closePopup = () => {
		setIsPopupOpen(false);
	}

	useEffect(() => {
		fetchProfile()
		// if (profile) {
		// }
	},[profile]);

	const fetchProfile = async() => {
		const res = await getProfile({user});
		if (res?.status == 200) {
			const user = res?.data?.data;
			console.log(user);
			setProfileData(user);
			setFullName(user?.name || '');
			setEmail(user?.email || '');
			setPhoneNumber(user?.phone || '+65');
			setUserType(user?.business || '');
			if (user?.profilePhoto) {
				setSelectedImage({ url: user?.profilePhoto });
			}
			if (user?.notification) {
				setEmailNotifications({
					allEmails: user?.notification?.stay_upto_date || false,
					courseRecommendations: user?.notification?.weekly_course || false,
					promotions: user?.notification?.weekly_promotions || false,
					events: user?.notification?.events_information || false,
					surveys: user?.notification?.surveys || false
				});
			}
		}
	};

	const [profileData, setProfileData] = useState(null);

	// State for form fields
	const [fullName, setFullName] = useState(profileData?.name || '');
	const [email, setEmail] = useState(profileData?.email || '');
	const [phoneNumber, setPhoneNumber] = useState(profileData?.phone || '+65');
	const [userType, setUserType] = useState(profileData?.business || '');
	const [currentPassword, setCurrentPassword] = useState('');
	const [newPassword, setNewPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [selectedImage, setSelectedImage] = useState(profileData?.profilePhoto ? { url: profileData?.profilePhoto } : null);

	// Error states
	const [fullNameError, setFullNameError] = useState('');
	const [emailError, setEmailError] = useState('');
	const [phoneNumberError, setPhoneNumberError] = useState('');
	const [currentPasswordError, setCurrentPasswordError] = useState('');
	const [newPasswordError, setNewPasswordError] = useState('');
	const [confirmPasswordError, setConfirmPasswordError] = useState('');

	// Success messages
	const [isSubmittingProfile, setIsSubmittingProfile] = useState(false);
	const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);
	const [isSubmittinNotifications, setIsSubmittingNotifications] = useState(false);
	

	const [isSubmittingUnlinkGoogle, setIsSubmittingUnlinkGoogle] = useState(false);
	const [isSubmittingDelete, setIsSubmittingDelete] = useState(false);

	// Password visibility toggles
	const [showCurrentPassword, setShowCurrentPassword] = useState(false);
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	// State for email notifications
	const [emailNotifications, setEmailNotifications] = useState({
		allEmails: false,
		courseRecommendations: false,
		promotions: false,
		events: false,
		surveys: false
	});

	// File input ref for profile picture
	const fileInputRef = useRef(null);

	// Handle profile picture upload
	const handleProfilePictureClick = () => {
		fileInputRef.current.click();
	};

	const handleFileChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			// Create URL for image preview
			const imageUrl = URL.createObjectURL(file);
			setSelectedImage({ file, url: imageUrl });
			console.log('File selected:', file.name);
		}
	};

	const handleRemoveImage = () => {
		if (selectedImage) {
			URL.revokeObjectURL(selectedImage.url);
			setSelectedImage(null);
			// Reset the file input
			if (fileInputRef.current) {
				fileInputRef.current.value = '';
			}
		}
	};

	// Handle checkbox changes
	const handleCheckboxChange = (name) => {
		setEmailNotifications({
			...emailNotifications,
			[name]: !emailNotifications[name]
		});
	};

	// Handle form submissions
	const handlePersonalDetailsSave = async (e) => {
		e.preventDefault();

		setIsSubmittingProfile(true);

		let isValid = true;

		if (!fullName.trim()) {
			setFullNameError('Name is required');
			isValid = false;
		} else {
			setFullNameError('');
		}

		if (!email.trim()) {
			setEmailError('Email is required');
			isValid = false;
		} else {
			setEmailError('');
		}

		if (!phoneNumber) {
			setPhoneNumberError('Phone number is required');
			isValid = false;
		} else {
			setPhoneNumberError('');
		}    if (isValid) {
			const formData = {
				name: fullName,
				email: email,
				phone: phoneNumber,
				profileImage: selectedImage?.file || null,
				business: userType,
			}

			const response = await updateProfile({data: formData, user});
			if (response?.status == 200) {
				toast.success('Profile updated successfully');
				setIsSubmittingProfile(false);
				setProfile(true);
			}
		}
	};

	const handlePasswordSave = async (e) => {
		e.preventDefault();

		// Validate password form
		let isValid = true;

		if (profileData?.password) {
			if (!currentPassword) {
				setCurrentPasswordError('Current password is required');
				isValid = false;
			} else {
				setCurrentPasswordError('');
			}
		}

		if (!newPassword) {
			setNewPasswordError('New password is required');
			isValid = false;
		} else if (newPassword.length < 8) {
			setNewPasswordError('Password must be at least 8 characters');
			isValid = false;
		} else if (!/(?=.*\d)(?=.*[a-zA-Z])(?=.*[!@#$%^&*])/.test(newPassword)) {
			setNewPasswordError("Password must include numbers and symbols");
			isValid = false;
		} else {
			setNewPasswordError('');
		}

		if (newPassword !== confirmPassword) {
			setConfirmPasswordError('Passwords do not match');
			isValid = false;
		} else {
			setConfirmPasswordError('');
		}

		if (isValid) {
			setIsSubmittingPassword(true);

			const formData = {
				currentPassword: currentPassword || null,
				newPassword: newPassword,
				confirmPassword: confirmPassword,
			}

			const response = await updatePassword({data: formData, user});
			if (response?.status == 200) {
				toast.success('Password updated successfully');
				// Clear form fields
				setCurrentPassword('');
				setNewPassword('');
				setConfirmPassword('');
			} else {
				if (response?.response?.data?.message) {
					toast.error(response?.response?.data?.message);
				} else {
					toast.error('Something went wrong');
				}
			}

			setIsSubmittingPassword(false);

		}
	};

	const handleNotificationsSave = async (e) => {
		e.preventDefault();
		setIsSubmittingNotifications(true);
		console.log('Notification preferences saved:', emailNotifications);
		const response = await updateNotifications({data: emailNotifications, user});
		if (response?.status == 200) {
			toast.success('Notification preferences updated successfully');
		} else {
			toast.error('Failed to update notification preferences');
		}
		setIsSubmittingNotifications(false);
	};

	const handleDeleteAccount = async (e) => {
		e.preventDefault();
		setIsSubmittingDelete(true);
		const response = await updateStatus({user});
		if (response?.status == 200) {
			toast.success('Account deleted successfully');
			logoutFormRef.current?.submit();
		} else {
			toast.error('Failed to delete account');
		}
		setIsSubmittingDelete(false);
	};

	const handleUnlinkGoogle = async (e) => {
		e.preventDefault();
		setIsSubmittingUnlinkGoogle(true);
		const response = await unlinkGoogle({user});
		if (response?.status == 200) {
			toast.success('Google account unlinked successfully');
			setProfileData((prev) => ({ ...prev, isgoogle_attacted: false }));
			closePopup();
		} else {
				if (response?.response?.data?.message) {
					toast.error(response?.response?.data?.message);
				} else {
					toast.error('Failed to unlink Google account');
				}
		}
		setIsSubmittingUnlinkGoogle(false);
	};

	return (
		<div className="max-w-7xl mx-auto">
			<div className="max-w-4xl p-8 text-black">
				{/* Personal Details Section */}
				<section className="mb-12">
					<h2 className="text-lg font-medium mb-6">Personal details</h2>
					<form onSubmit={handlePersonalDetailsSave}>
						<div className="mb-6">
							<p className="text-sm text-gray-500 mb-2">Upload profile picture</p>
							<div className="flex items-center space-x-4">
								{selectedImage ? (
									<div className="relative">
										<img 
											src={selectedImage?.url} 
											alt="Profile Preview" 
											className="w-16 h-16 rounded-full object-cover"
										/>
										<button
											type="button"
											disabled={isSubmittingProfile}
											onClick={handleRemoveImage}
											className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 text-white border-2 border-white"
											aria-label="Remove image"
										>
											<IconX size={14} />
										</button>
									</div>
								) : (
									<button
										type="button"
										disabled={isSubmittingProfile}
										className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer relative border-0"
										onClick={handleProfilePictureClick}
										aria-label="Upload profile picture"
									>
										<IconCamera size={24} className="text-gray-500 absolute" />
									</button>
								)}
								
								<input
									type="file"
									ref={fileInputRef}
									className="hidden"
									accept="image/*"
									onChange={handleFileChange}
								/>
							</div>
						</div>
						<div className="space-y-4">
							<div className="relative">
								<input
									type="text"
									id="fullname-input"
									className={clsx(inputFloatingClasses, fullNameError && "!border-red-500", "bg-white !border-gray-200")}
									placeholder="Full name"
									value={fullName}
									onChange={(e) => setFullName(e.target.value)}
									disabled={isSubmittingProfile}
								/>
								<label htmlFor="fullname-input" className={clsx(labelFloatingClasses, '!text-black')}>
									Full name
								</label>
								{fullNameError && <p className="text-red-500 text-xs mt-1">{fullNameError}</p>}
							</div>

							<div className="relative">
								<input
									type="email"
									id="email-input"
									className={clsx(inputFloatingClasses, emailError && "!border-red-500", "bg-white !border-gray-200")}
									placeholder="Email address"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									disabled={isSubmittingProfile}
								/>
								<label htmlFor="email-input" className={clsx(labelFloatingClasses, '!text-black')}>
									Email address
								</label>
								{emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
							</div>

							<div className="relative">
								<PhoneInput
									defaultCountry="SG"
									id="hs-floating-underline-input-phone"
									placeholder="Phone number"
									value={phoneNumber}
									onChange={setPhoneNumber}
									disabled={isSubmittingProfile}
									className={phoneNumberError ? "!border-red-500" : "!border-gray-200 border-b"}
								/>
								{phoneNumberError && <p className="text-red-500 text-xs mt-1">{phoneNumberError}</p>}
							</div>

							<div className="relative">
								<select
									id="business-type"
									className={clsx(inputFloatingClasses, "bg-white !border-gray-200")}
									value={userType}
									disabled={isSubmittingProfile}
									onChange={(e) => setUserType(e.target.value)}
								>
									<option value="" disabled>Select</option>
									{["Business", "Individual", "Agency", "Enterprise"].map((item, index) => (
										<option key={`option1_${index}`} className="text-black" value={item}>{item} {userType === item && '(current)'}</option>
									))}
								</select>
								<label htmlFor="business-type" className={clsx(labelFloatingClasses)}>
									Business
								</label>
							</div>
						</div>
						<div className="mt-8">
							<Button
								size="smallin"
								nohover={true}
								disabled={isSubmittingProfile}
								onClick={handlePersonalDetailsSave}
								customclassName="!bg-gray-300 !text-black !border-none flex items-center justify-center"
							>
									{isSubmittingProfile ? (
										<>
											<svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Saving...
										</>
									) : "Save"}
							</Button>
						</div>
					</form>
				</section>

				{/* Linked Account Section */}
				<section className="py-16 border-t border-b border-gray-200">
					<h2 className="text-lg font-medium mb-2">Linked account</h2>
					<p className="text-sm text-gray-500 mb-4">
						{profileData?.isgoogle_attacted ? "Your account is currently linked to Google account." : "Your account is not linked to any Google account."}
					</p>
					{profileData?.isgoogle_attacted && (
						<Button
							text="Unlink my Google account"
							size="smallin"
							nohover={true}
							onClick={() => openPopup('unlinkGoogle')}
							customclassName="!bg-black !text-white"
						/>
					)}
				</section>

				{/* Password Section */}
				<section className="py-16 border-b border-gray-200">
					<h2 className="text-lg font-medium mb-2">Password</h2>
					{!profileData?.password && (
						<p className="text-sm text-gray-500 mb-4">You have not created any password for your account.</p>
					)}
					<form onSubmit={handlePasswordSave} className="space-y-4">
						{profileData?.password && (
							<div className="relative">
								<input
									disabled={isSubmittingPassword}
									type={showCurrentPassword ? "text" : "password"}
									id="current-password-input"
									placeholder="Current password"
									className={clsx(inputFloatingClasses, fullNameError && "!border-red-500", "bg-white !border-gray-200")}
									value={currentPassword}
									onChange={(e) => setCurrentPassword(e.target.value)}
								/>
								<label htmlFor="current-password-input" className={clsx(labelFloatingClasses, '!text-black')}>
									Current password
								</label>
								<button
									type="button"
									className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
									onClick={() => setShowCurrentPassword(!showCurrentPassword)}
								>
									{showCurrentPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
								</button>
								{currentPasswordError && <p className="text-red-500 text-xs mt-1">{currentPasswordError}</p>}
							</div>
						)}
						<div className="relative">
							<input
								disabled={isSubmittingPassword}
								type={showNewPassword ? "text" : "password"}
								id="new-password-input"
								placeholder="New password"
								className={clsx(inputFloatingClasses, fullNameError && "!border-red-500", "bg-white !border-gray-200")}
								value={newPassword}
								onChange={(e) => setNewPassword(e.target.value)}
							/>
							<label htmlFor="new-password-input" className={clsx(labelFloatingClasses, '!text-black')}>
								New password
							</label>
							<button
								type="button"
								className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
								onClick={() => setShowNewPassword(!showNewPassword)}
							>
								{showNewPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
							</button>
							{newPasswordError && <p className="text-red-500 text-xs mt-1">{newPasswordError}</p>}
						</div>
						<div className="relative">
							<input
								disabled={isSubmittingPassword}
								type={showConfirmPassword ? "text" : "password"}
								id="re-enter-password-input"
								placeholder="Re-enter password"
								className={clsx(inputFloatingClasses, fullNameError && "!border-red-500", "bg-white !border-gray-200")}
								value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)}
							/>
							<label htmlFor="re-enter-password-input" className={clsx(labelFloatingClasses, '!text-black')}>
								Re-enter password
							</label>
							<button
								type="button"
								className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
								onClick={() => setShowConfirmPassword(!showConfirmPassword)}
							>
								{showConfirmPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
							</button>
							{confirmPasswordError && <p className="text-red-500 text-xs mt-1">{confirmPasswordError}</p>}
						</div>
						<div className='pt-4'>
							<Button
								size="smallin"
								nohover={true}
								disabled={isSubmittingPassword}
								onClick={handlePasswordSave}
								customclassName="!bg-gray-300 !text-black !border-none flex items-center justify-center"
							>
									{isSubmittingPassword ? (
										<>
											<svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Saving...
										</>
									) : "Save"}
							</Button>
						</div>
					</form>
				</section>

				{/* Email Notifications Section */}
				<section className="py-16 border-b border-gray-200">
					<h2 className="text-lg font-medium mb-2">Email notifications</h2>
					<p className="text-sm text-gray-500 mb-4">You can select the type of email notifications you want to opt in and out of sent by Dr. Jerome Joseph.</p>
					<form onSubmit={handleNotificationsSave} className="space-y-3">
						<div className="flex items-start">
							<input
								type="checkbox"
								id="allEmails"
								disabled={isSubmittinNotifications}
								className="mt-1 h-4 w-4 bg-white"
								checked={emailNotifications.allEmails}
								onChange={() => handleCheckboxChange('allEmails')}
							/>
							<label htmlFor="allEmails" className="ml-2 text-sm text-gray-500">
								Stay up to date with Dr. Jerome Joseph emails (Optional)
							</label>
						</div>
						<div className="flex items-start">
							<input
								type="checkbox"
								id="courseRecommendations"
								disabled={isSubmittinNotifications}
								className="mt-1 h-4 w-4 bg-white"
								checked={emailNotifications.courseRecommendations}
								onChange={() => handleCheckboxChange('courseRecommendations')}
							/>
							<label htmlFor="courseRecommendations" className="ml-2 text-sm text-gray-500">
								Weekly personalized course recommendations
							</label>
						</div>
						<div className="flex items-start">
							<input
								type="checkbox"
								id="promotions"
								disabled={isSubmittinNotifications}
								className="mt-1 h-4 w-4 bg-white"
								checked={emailNotifications.promotions}
								onChange={() => handleCheckboxChange('promotions')}
							/>
							<label htmlFor="promotions" className="ml-2 text-sm text-gray-500">
								Weekly notifications about promotions, new courses and programs, and special events
							</label>
						</div>
						<div className="flex items-start">
							<input
								type="checkbox"
								id="events"
								disabled={isSubmittinNotifications}
								className="mt-1 h-4 w-4 bg-white"
								checked={emailNotifications.events}
								onChange={() => handleCheckboxChange('events')}
							/>
							<label htmlFor="events" className="ml-2 text-sm text-gray-500">
								Information on events by Dr. Jerome Joseph
							</label>
						</div>
						<div className="flex items-start">
							<input
								type="checkbox"
								id="surveys"
								disabled={isSubmittinNotifications}
								className="mt-1 h-4 w-4 bg-white"
								checked={emailNotifications.surveys}
								onChange={() => handleCheckboxChange('surveys')}
							/>
							<label htmlFor="surveys" className="ml-2 text-sm text-gray-500">
								Surveys and invitations to help us improve Dr. Jerome Joseph content and your experience
							</label>
						</div>
						<div className="pt-6">
							<Button
								size="smallin"
								nohover={true}
								disabled={isSubmittinNotifications}
								onClick={handleNotificationsSave}
								customclassName="!bg-gray-300 !text-black !border-none flex items-center justify-center"
							>
									{isSubmittinNotifications ? (
										<>
											<svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Saving...
										</>
									) : "Save"}
							</Button>
						</div>
					</form>
				</section>

				<section className='py-16'>
					<h2 className="text-lg font-medium mb-2">Delete account</h2>
					<p className="text-sm text-gray-500 mb-4">
						If you delete your account, your personal information will be wiped from Dr. Jerome Joseph&apos;s servers, all of your course activity will be anonymized and any certificates earned will be deleted. This action cannot be undone!
					</p>
					<Button
						text="Delete account"
						nohover={true}
						size="smallin"
						onClick={() => openPopup('accountDeletion')}
						customclassName="!bg-black !text-white"
					/>
				</section>
			<PopupOverlayWhite isOpen={isPopupOpen} onClose={() => closePopup()}>
				{popupType === 'accountDeletion' && (
					<div className="p-0 bg-white rounded-lg max-w-md mx-auto">
						<h3 className="text-lg font-medium mb-2">Confirm Account Deletion</h3>
						<p className="text-sm text-gray-500 mb-4">
							Are you sure you want to delete your account? This action cannot be undone.
						</p>
						<div className="flex justify-end gap-4">
							<Button
								text="Cancel"
								nohover={true}
								disabled={isSubmittingDelete}
								size="smallin"
								onClick={closePopup}
								customclassName="!bg-gray-300 !text-black"
							/>
							<Button
								text="Delete"
								nohover={true}
								disabled={isSubmittingDelete}
								size="smallin"
								onClick={handleDeleteAccount}
								customclassName="!bg-red-600 !text-white"
							/>
						</div>
					</div>
				)}
				{popupType === 'unlinkGoogle' && (
					<div className="p-0 bg-white rounded-lg max-w-md mx-auto">
						<h3 className="text-lg font-medium mb-2">Unlink Google Account</h3>
						<p className="text-sm text-gray-500 mb-4">
							Are you sure you want to unlink your Google account? You won’t be able to use it to sign in again unless you re-link it. This action won’t delete your account data.
						</p>
						<div className="flex justify-end gap-4">
							<Button
								text="Cancel"
								nohover={true}
								disabled={isSubmittingUnlinkGoogle}
								size="smallin"
								onClick={closePopup}
								customclassName="!bg-gray-300 !text-black"
							/>
							<Button
								text="Unlink Google"
								nohover={true}
								disabled={isSubmittingUnlinkGoogle}
								size="smallin"
								onClick={handleUnlinkGoogle}
								customclassName="!bg-red-600 !text-white"
							/>
						</div>
					</div>
				)}
			</PopupOverlayWhite>
			<Form ref={logoutFormRef} method="post" action="/logout" className='opacity-0 pointer-events-none'>
				<button
					type="submit"
					className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-gray-50 w-full text-left"
				>
					Logout
				</button>
			</Form>
</div>
		</div>
	);
}
