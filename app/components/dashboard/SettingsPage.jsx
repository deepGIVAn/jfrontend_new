import { useState, useRef, useEffect } from 'react';
import { useNavigate } from '@remix-run/react';
import { IconCamera, IconEye, IconEyeOff, IconX } from '@tabler/icons-react';
import clsx from 'clsx';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { inputFloatingClasses, labelFloatingClasses } from '../../lib/utils';
import Button from '../Button';
import { useAuthService } from '../../services/authService';

export default function SettingsPage({user}) {
  console.log(user);
  const navigate = useNavigate();
  const { getProfile } = useAuthService();
  
  const profile = async() => {
    if (!profileData) {
      const res = await getProfile({user});
      if (res?.status == 200) {
        setProfileData(res?.data?.data);
      }
    }
  } 

  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    profile();
  }, [])

  // State for form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+65');
  const [userType, setUserType] = useState('Student');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  // Error states
  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  // Success messages
  const [profileSuccess, setProfileSuccess] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [notificationsSuccess, setNotificationsSuccess] = useState('');

  // Password visibility toggles
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // State for email notifications
  const [emailNotifications, setEmailNotifications] = useState({
    allEmails: true,
    courseRecommendations: false,
    promotions: false,
    events: false,
    surveys: true
  });

  useEffect(() => {
    
  }, [])

  // Update form fields when user data changes
  // useEffect(() => {
  //   if (user) {
  //     // setFullName(user.name || '');
  //     // setEmail(user.email || '');
  //     // setPhoneNumber(user.phone || '+65');
  //   }
  // }, [user]);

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
  const handlePersonalDetailsSave = (e) => {
    e.preventDefault();

    // Clear previous success message
    setProfileSuccess('');

    // Validate form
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
    }

    if (isValid) {
      // Update profile in Redux and localStorage
      // updateUserProfile({
      //   name: fullName,
      //   email: email,
      //   phone: phoneNumber
      // });

      // Show success message
      setProfileSuccess('Personal details updated successfully');

      console.log('Personal details saved:', { fullName, email, phoneNumber, userType });
    }
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();

    // Clear previous success message
    setPasswordSuccess('');

    // Validate password form
    let isValid = true;

    if (!currentPassword) {
      setPasswordError('Current password is required');
      isValid = false;
    } else {
      setPasswordError('');
    }

    if (!newPassword) {
      setPasswordError('New password is required');
      isValid = false;
    } else if (newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      isValid = false;
    } else {
      setPasswordError('');
    }

    if (newPassword !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      isValid = false;
    } else {
      setConfirmPasswordError('');
    }

    if (isValid) {
      // In a real app, you would call an API to update the password
      console.log('Password updated');

      // Show success message
      setPasswordSuccess('Password updated successfully');

      // Clear form fields
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  const handleNotificationsSave = (e) => {
    e.preventDefault();

    // Show success message
    setNotificationsSuccess('Notification preferences saved successfully');

    console.log('Notification preferences saved:', emailNotifications);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // In a real app, you would call an API to delete the account
      // logout();
      navigate('/');
    }
  };

  const handleUnlinkGoogle = () => {
    if (window.confirm('Are you sure you want to unlink your Google account?')) {
      // In a real app, you would call an API to unlink the account
      console.log('Google account unlinked');
    }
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
                      src={selectedImage.url} 
                      alt="Profile Preview" 
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <button
                      type="button"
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
                  className={phoneNumberError ? "!border-red-500" : "!border-gray-200 border-b"}
                />
                {phoneNumberError && <p className="text-red-500 text-xs mt-1">{phoneNumberError}</p>}
              </div>

              <div className="relative">
                <select
                  id="business-type"
                  className={clsx(inputFloatingClasses, "bg-white !border-gray-200")}
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                >
                  <option value="" disabled>Select</option>
                  {["Business", "Individual", "Agency", "Enterprise"].map((item, index) => (
                    <option key={`option1_${index}`} className="text-black" value={item}>{item}</option>
                  ))}
                </select>
                <label htmlFor="business-type" className={clsx(labelFloatingClasses)}>
                  Business
                </label>
              </div>
            </div>
            <div className="mt-8">
              <Button
                text="Save"
                size="smallin"
                nohover={true}
                onClick={handlePersonalDetailsSave}
                customclassName="!bg-gray-300 !text-black !border-none"
              />
              {profileSuccess && (
                <p className="text-green-600 text-sm mt-2">{profileSuccess}</p>
              )}
            </div>
          </form>
        </section>

        {/* Linked Account Section */}
        <section className="py-16 border-t border-b border-gray-200">
          <h2 className="text-lg font-medium mb-2">Linked account</h2>
          <p className="text-sm text-gray-500 mb-4">Your account is currently linked to Google account.</p>
          <Button
            text="Unlink my Google account"
            size="smallin"
            onClick={handleUnlinkGoogle}
            customclassName="!bg-black !text-white"
          />
        </section>

        {/* Password Section */}
        <section className="py-16 border-b border-gray-200">
          <h2 className="text-lg font-medium mb-2">Password</h2>
          <p className="text-sm text-gray-500 mb-4">You have not created any password for your account.</p>
          <form onSubmit={handlePasswordSave} className="space-y-4">
            <div className="relative">
              <input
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
              {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
            </div>
            <div className="relative">
              <input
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
            </div>
            <div className="relative">
              <input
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
                text="Save"
                size="smallin"
                onClick={handlePasswordSave}
                customclassName="!bg-gray-300 !text-black !border-none"
              />
              {passwordSuccess && (
                <p className="text-green-600 text-sm mt-2">{passwordSuccess}</p>
              )}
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
                text="Save"
                size="smallin"
                onClick={handleNotificationsSave}
                customclassName="!bg-gray-300 !text-black !border-none"
              />
              {notificationsSuccess && (
                <p className="text-green-600 text-sm mt-2">{notificationsSuccess}</p>
              )}
            </div>
          </form>
        </section>

        {/* Delete Account Section */}
        <section className='py-16'>
          <h2 className="text-lg font-medium mb-2">Delete account</h2>
          <p className="text-sm text-gray-500 mb-4">
            If you delete your account, your personal information will be wiped from Dr. Jerome Joseph&apos;s servers, all of your course activity will be anonymized and any certificates earned will be deleted. This action cannot be undone!
          </p>
          <Button
            text="Delete account"
            size="smallin"
            onClick={handleDeleteAccount}
            customclassName="!bg-black !text-white"
          />
        </section>
      </div>
    </div>
  );
}
