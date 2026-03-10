import React, { useState } from 'react';

// Reusable Modal Component
const Modal = ({ show, title, onClose, children }) => {
  if (!show) {
    return null;
  }

  // Prevents clicks inside the modal from closing it
  const handleModalContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    // Backdrop for the modal, closes modal if clicked outside content
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      {/* Modal content container */}
      <div
        className="bg-gray-800 p-6 rounded-xl shadow-lg w-full max-w-md border border-gray-700 relative"
        onClick={handleModalContentClick}
      >
        {/* Modal title */}
        <h3 className="text-2xl font-bold text-white mb-4 border-b border-gray-700 pb-2">
          {title}
        </h3>
        {/* Close button for the modal */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        {/* Modal content area */}
        <div className="space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};


// Main Settings component
const Settings = () => {
  // State for various settings
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [username, setUsername] = useState('JohnDoe'); // Keep state for modal
  const [email, setEmail] = useState('john.doe@example.com'); // Keep state for modal
  const [language, setLanguage] = useState('en');
  const [privacyLevel, setPrivacyLevel] = useState('public');
  // State for profile image
  const [profileImage, setProfileImage] = useState('https://placehold.co/100x100/A78BFA/ffffff?text=JP'); // Default placeholder image

  // State for modal visibility
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showAddAccountModal, setShowAddAccountModal] = useState(false);

  // SVG Icons
  const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-purple-400 text-2xl">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-purple-400 text-2xl">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  );

  const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-purple-400 text-2xl">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  );

  const ShieldIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-purple-400 text-2xl">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );

  const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-purple-400 text-2xl">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  );

  const PlusCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-purple-400 text-2xl">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
  );

  // Helper component for a settings section
  const SettingsSection = ({ icon: Icon, title, children }) => (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-6 border border-gray-700">
      <h2 className="flex items-center text-xl font-semibold text-white mb-4 pb-2 border-b border-gray-700">
        {Icon && <Icon />}
        {title}
      </h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );

  // Helper component for a toggle switch setting
  const ToggleSetting = ({ label, description, value, onToggle }) => (
    <div className="flex items-center justify-between py-2">
      <div>
        <label htmlFor={`toggle-${label.replace(/\s/g, '-')}`} className="block text-gray-200 font-medium cursor-pointer">
          {label}
        </label>
        {description && <p className="text-sm text-gray-400">{description}</p>}
      </div>
      <label htmlFor={`toggle-${label.replace(/\s/g, '-')}`} className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          id={`toggle-${label.replace(/\s/g, '-')}`}
          className="sr-only peer"
          checked={value}
          onChange={onToggle}
        />
        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
      </label>
    </div>
  );

  // Helper component for a text input setting
  const InputSetting = ({ label, type = 'text', value, onChange, placeholder }) => (
    <div className="py-2">
      <label htmlFor={`input-${label.replace(/\s/g, '-')}`} className="block text-gray-200 font-medium mb-1">
        {label}
      </label>
      <input
        type={type}
        id={`input-${label.replace(/\s/g, '-')}`}
        className="w-full p-2.5 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );

  // Helper component for a file input for images
  const ImageInput = ({ label, onImageChange, currentImage }) => {
    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onImageChange(reader.result); // Pass base64 data URL
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="py-2">
        <label htmlFor="profile-image-upload" className="block text-gray-200 font-medium mb-2">
          {label}
        </label>
        <div className="flex items-center space-x-4">
          <img
            src={currentImage}
            alt="Profile Preview"
            className="w-24 h-24 rounded-full object-cover border-2 border-purple-500"
          />
          <input
            type="file"
            id="profile-image-upload"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
          />
        </div>
      </div>
    );
  };


  // Helper component for a select dropdown setting
  const SelectSetting = ({ label, value, onChange, options }) => (
    <div className="py-2">
      <label htmlFor={`select-${label.replace(/\s/g, '-')}`} className="block text-gray-200 font-medium mb-1">
        {label}
      </label>
      <select
        id={`select-${label.replace(/\s/g, '-')}`}
        className="w-full p-2.5 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-purple-500 focus:border-purple-500 appearance-none"
        value={value}
        onChange={onChange}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  // Handlers for profile modal
  const handleProfileSave = () => {
    // In a real application, you would send this data (username, email, profileImage) to your backend
    console.log('Saving profile:', { username, email, profileImage });
    setShowProfileModal(false);
  };

  // Handlers for password modal
  const handleChangePasswordSave = () => {
    // In a real application, you would send password change request to your backend
    console.log('Changing password...');
    setShowPasswordModal(false);
  };

  // Handlers for add account modal
  const handleAddAccountSave = () => {
    // In a real application, you would add new account logic here
    console.log('Adding new account...');
    setShowAddAccountModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-6 sm:p-8 lg:p-10 flex items-center justify-center">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold text-center text-purple-400 mb-8 sm:mb-10">
          Settings
        </h1>

        {/* Profile Management */}
        <SettingsSection icon={UserIcon} title="Profile Management">
          <p className="text-gray-300">
            Manage your personal information, including username, email, and profile picture.
          </p>
          <button
            onClick={() => setShowProfileModal(true)}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-4"
          >
            Edit Profile
          </button>
          <button
            onClick={() => setShowPasswordModal(true)}
            className="w-full py-2.5 px-4 bg-yellow-600 hover:bg-yellow-700 text-white font-bold rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 mt-2"
          >
            Change Password
          </button>
        </SettingsSection>

        {/* Account Management */}
        <SettingsSection icon={PlusCircleIcon} title="Account Management">
          <p className="text-gray-300">
            Add or manage additional accounts linked to your profile.
          </p>
          <button
            onClick={() => setShowAddAccountModal(true)}
            className="w-full py-2.5 px-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 mt-4"
          >
            Add New Account
          </button>
          {/* You could list existing accounts here if implementing full account management */}
        </SettingsSection>

        {/* Appearance Settings */}
        <SettingsSection icon={MoonIcon} title="Appearance">
          <ToggleSetting
            label="Dark Mode"
            description="Toggle between light and dark themes."
            value={darkModeEnabled}
            onToggle={() => setDarkModeEnabled(!darkModeEnabled)}
          />
          <SelectSetting
            label="Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            options={[
              { value: 'en', label: 'English' },
              { value: 'es', label: 'Spanish' },
              { value: 'fr', label: 'French' },
            ]}
          />
        </SettingsSection>

        {/* Notification Settings */}
        <SettingsSection icon={BellIcon} title="Notifications">
          <ToggleSetting
            label="Enable All Notifications"
            description="Receive all updates and alerts."
            value={notificationsEnabled}
            onToggle={() => setNotificationsEnabled(!notificationsEnabled)}
          />
          <p className="text-sm text-gray-400">
            Customize specific notification types in your app preferences.
          </p>
        </SettingsSection>

        {/* Privacy & Security Settings */}
        <SettingsSection icon={ShieldIcon} title="Privacy & Security">
          <SelectSetting
            label="Privacy Level"
            value={privacyLevel}
            onChange={(e) => setPrivacyLevel(e.target.value)}
            options={[
              { value: 'public', label: 'Public' },
              { value: 'friends', label: 'Friends Only' },
              { value: 'private', label: 'Private' },
            ]}
          />
          <button className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50">
            Delete Account
          </button>
        </SettingsSection>

        {/* About Section (Optional) */}
        <SettingsSection icon={InfoIcon} title="About">
          <p className="text-gray-300">
            Version: 1.0.0
          </p>
          <p className="text-gray-300">
            &copy; 2023 Your Company. All rights reserved.
          </p>
        </SettingsSection>

        {/* Save/Apply Button (if settings need explicit saving) */}
        <div className="flex justify-center mt-8">
          <button className="w-full sm:w-auto py-3 px-8 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-75">
            Save Changes
          </button>
        </div>

      </div>

      {/* Profile Change Modal */}
      <Modal show={showProfileModal} title="Edit Profile" onClose={() => setShowProfileModal(false)}>
        <ImageInput
          label="Profile Picture"
          currentImage={profileImage}
          onImageChange={setProfileImage}
        />
        <InputSetting
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="New username"
        />
        <InputSetting
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="New email"
        />
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={() => setShowProfileModal(false)}
            className="py-2 px-4 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg transition duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleProfileSave}
            className="py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition duration-200"
          >
            Save Changes
          </button>
        </div>
      </Modal>

      {/* Change Password Modal */}
      <Modal show={showPasswordModal} title="Change Password" onClose={() => setShowPasswordModal(false)}>
        <InputSetting
          label="Current Password"
          type="password"
          placeholder="Enter current password"
        />
        <InputSetting
          label="New Password"
          type="password"
          placeholder="Enter new password"
        />
        <InputSetting
          label="Confirm New Password"
          type="password"
          placeholder="Confirm new password"
        />
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={() => setShowPasswordModal(false)}
            className="py-2 px-4 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg transition duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleChangePasswordSave}
            className="py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition duration-200"
          >
            Change Password
          </button>
        </div>
      </Modal>

      {/* Add Account Modal */}
      <Modal show={showAddAccountModal} title="Add New Account" onClose={() => setShowAddAccountModal(false)}>
        <InputSetting
          label="Account Name"
          placeholder="e.g., Work Account, Personal Blog"
        />
        <SelectSetting
          label="Account Type"
          options={[
            { value: 'personal', label: 'Personal' },
            { value: 'business', label: 'Business' },
            { value: 'social', label: 'Social Media' },
          ]}
        />
        {/* You can add more fields like API keys, external service URLs etc. */}
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={() => setShowAddAccountModal(false)}
            className="py-2 px-4 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg transition duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleAddAccountSave}
            className="py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition duration-200"
          >
            Add Account
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
