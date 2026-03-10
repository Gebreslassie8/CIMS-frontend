import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, Bell, Sun, Moon, Camera, Shield, Globe, Edit3, Save, XCircle, Link as LinkIcon, ShieldCheck, Trash2, Loader2 } from 'lucide-react';

// Mock user data - in a real app, this would come from an API or auth context
const initialUserData = {
  firstName: 'Alex',
  lastName: 'Johnson',
  username: 'alexj',
  email: 'alex.johnson@example.com',
  bio: 'Loves coding, hiking, and photography. Building cool stuff with React!',
  profilePicture: 'https://placehold.co/128x128/E0E0E0/B0B0B0?text=AJ',
  notifications: {
    email: true,
    push: false,
    promotions: true,
  },
  theme: 'light', // 'light' or 'dark'
  language: 'en',
  profileVisibility: 'public', // 'public', 'friends', 'private'
  socialLinks: {
    twitter: '',
    linkedin: '',
    github: '',
  },
};

// Main App Component
export default function App() {
  const [userData, setUserData] = useState(initialUserData);
  const [formData, setFormData] = useState(initialUserData);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [activeTab, setActiveTab] = useState('personal'); // 'personal', 'account', 'notifications', 'display', 'privacy'

  // New state variables for added features
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' }); // type: 'success' or 'error'
  const [isLoading, setIsLoading] = useState(false); // For save button loading state

  // Effect to apply theme to the body
  useEffect(() => {
    if (formData.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [formData.theme]);

  // Function to clear notification after a delay
  const clearNotification = (delay = 3000) => {
    setTimeout(() => setNotification({ message: '', type: '' }), delay);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('notifications.')) {
      const key = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        notifications: { ...prev.notifications, [key]: type === 'checkbox' ? checked : value }
      }));
    } else if (name.startsWith('socialLinks.')) {
      const key = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        socialLinks: { ...prev.socialLinks, [key]: value }
      }));
    }
    else {
      setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
    if (!isEditing) setIsEditing(true);
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePicture: reader.result }));
        if (!isEditing) setIsEditing(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    setNotification({ message: '', type: '' }); // Clear previous
    // In a real app, send formData to the backend API
    console.log('Saving data:', formData);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
    setUserData(formData); // Update "master" user data
    setIsEditing(false);
    setIsLoading(false);
    setNotification({ message: 'Profile settings saved successfully!', type: 'success' });
    clearNotification();
  };

  const handleCancel = () => {
    setFormData(userData); // Revert to last saved state
    setIsEditing(false);
    setNotification({ message: '', type: '' }); // Clear any notifications
  };

  const handleChangePassword = async () => {
    setNotification({ message: '', type: '' });
    if (newPassword !== confirmNewPassword) {
      setNotification({ message: "New passwords don't match!", type: 'error' });
      clearNotification();
      return;
    }
    if (!currentPassword || !newPassword) {
      setNotification({ message: "Please fill in all password fields.", type: 'error' });
      clearNotification();
      return;
    }
    // Mock password change logic
    console.log('Changing password. Current:', currentPassword, 'New:', newPassword);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    setNotification({ message: 'Password changed successfully! (mock)', type: 'success' });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setShowPasswordModal(false);
    clearNotification();
  };

  const handleEnable2FA = () => {
    setNotification({ message: 'Navigating to 2FA setup (mock)...', type: 'success' });
    // In a real app, you'd navigate to a 2FA setup page or show a modal
    console.log('Enable 2FA clicked');
    clearNotification();
  };

  const handleDeleteAccount = async () => {
    setNotification({ message: '', type: '' });
    console.log('Deleting account (mock)...');
    // Simulate API call for deletion
    await new Promise(resolve => setTimeout(resolve, 1500));
    setShowDeleteModal(false);
    setNotification({ message: 'Account deletion process initiated (mock). You will be logged out shortly.', type: 'success' });
    // Resetting state for mock purpose
    setFormData(initialUserData);
    setUserData(initialUserData);
    setIsEditing(false);
    clearNotification(5000); // Longer display for this message
  };


  const renderSectionTitle = (title, icon) => (
    <div className="flex items-center space-x-3 mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
      {icon}
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{title}</h2>
    </div>
  );

  // Custom Notification Display Component
  const NotificationArea = () => {
    if (!notification.message) return null;
    return (
      <div className={`p-3 rounded-md mb-6 text-sm ${notification.type === 'success' ? 'bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-200' : 'bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-200'}`}>
        {notification.message}
      </div>
    );
  };

  const InputField = ({ id, label, type = 'text', value, name, onChange, icon, placeholder, disabled = false }) => (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      <div className="relative rounded-md shadow-sm">
        {icon && <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">{icon}</div>}
        <input
          type={type}
          name={name}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`block w-full ${icon ? 'pl-10' : 'pl-3'} pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500`}
        />
      </div>
    </div>
  );

  const ToggleSwitch = ({ id, label, checked, onChange, name }) => (
    <div className="flex items-center justify-between mb-3 py-2">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
      <label htmlFor={id} className="inline-flex relative items-center cursor-pointer">
        <input type="checkbox" name={name} checked={checked} onChange={onChange} id={id} className="sr-only peer" />
        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-500 peer-checked:bg-indigo-600"></div>
      </label>
    </div>
  );

  const TabButton = ({ tabName, label, currentTab, setTab }) => (
    <button
      onClick={() => setTab(tabName)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap
        ${currentTab === tabName 
          ? 'bg-indigo-600 text-white' 
          : 'text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-gray-700'
        }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8 font-inter">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Profile Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your personal information, account, and preferences.</p>
        </header>

        <div className="mb-6 flex space-x-1 sm:space-x-2 border-b border-gray-200 dark:border-gray-700 pb-2 overflow-x-auto">
            <TabButton tabName="personal" label="Personal Info" currentTab={activeTab} setTab={setActiveTab} />
            <TabButton tabName="account" label="Account" currentTab={activeTab} setTab={setActiveTab} />
            <TabButton tabName="notifications" label="Notifications" currentTab={activeTab} setTab={setActiveTab} />
            <TabButton tabName="display" label="Display" currentTab={activeTab} setTab={setActiveTab} />
            <TabButton tabName="privacy" label="Privacy" currentTab={activeTab} setTab={setActiveTab} />
        </div>

        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-lg p-6 sm:p-8">
          <NotificationArea /> {/* Display notifications here */}
          
          {/* Personal Information Section */}
          {activeTab === 'personal' && (
            <section id="personal-info">
              {renderSectionTitle("Personal Information", <User className="text-indigo-500 dark:text-indigo-400 w-7 h-7" />)}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mb-6"> {/* Changed items-center to items-start */}
                <div className="md:col-span-1 flex flex-col items-center">
                  <img 
                    src={formData.profilePicture} 
                    alt="Profile" 
                    className="w-32 h-32 rounded-full object-cover mb-3 shadow-md"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/128x128/E0E0E0/B0B0B0?text=Error'; }}
                  />
                  <label htmlFor="profilePictureInput" className="cursor-pointer inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:ring-offset-gray-800">
                    <Camera size={18} className="mr-2" />
                    Change Photo
                  </label>
                  <input type="file" id="profilePictureInput" className="hidden" accept="image/*" onChange={handleProfilePictureChange} />
                </div>
                <div className="md:col-span-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                    <InputField id="firstName" label="First Name" value={formData.firstName} name="firstName" onChange={handleInputChange} placeholder="Your first name" />
                    <InputField id="lastName" label="Last Name" value={formData.lastName} name="lastName" onChange={handleInputChange} placeholder="Your last name" />
                  </div>
                  <InputField id="username" label="Username" value={formData.username} name="username" onChange={handleInputChange} placeholder="Choose a username" icon={<User size={16} className="text-gray-400 dark:text-gray-500" />} />
                </div>
              </div>
              <InputField id="email" label="Email Address" type="email" value={formData.email} name="email" onChange={handleInputChange} placeholder="your.email@example.com" icon={<Mail size={16} className="text-gray-400 dark:text-gray-500" />} />
              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  rows="3"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Tell us a little about yourself..."
                  className="block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                ></textarea>
              </div>
              {/* Social Links Sub-section */}
              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1 flex items-center">
                    <LinkIcon size={20} className="mr-2 text-indigo-500 dark:text-indigo-400" /> Social Links
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Add links to your social media profiles.</p>
                <InputField id="twitterLink" label="Twitter Profile URL" value={formData.socialLinks.twitter} name="socialLinks.twitter" onChange={handleInputChange} placeholder="https://twitter.com/yourprofile" />
                <InputField id="linkedinLink" label="LinkedIn Profile URL" value={formData.socialLinks.linkedin} name="socialLinks.linkedin" onChange={handleInputChange} placeholder="https://linkedin.com/in/yourprofile" />
                <InputField id="githubLink" label="GitHub Profile URL" value={formData.socialLinks.github} name="socialLinks.github" onChange={handleInputChange} placeholder="https://github.com/yourusername" />
              </div>
            </section>
          )}

          {/* Account Settings Section */}
          {activeTab === 'account' && (
            <section id="account-settings">
              {renderSectionTitle("Account Settings", <Lock className="text-indigo-500 dark:text-indigo-400 w-7 h-7" />)}
              
              {/* Security Sub-section */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">Security</h3>
                <button
                    onClick={() => setShowPasswordModal(true)}
                    className="w-full sm:w-auto mb-4 flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:ring-offset-gray-800"
                >
                    <Edit3 size={18} className="mr-2" /> Change Password
                </button>
                <button
                    onClick={handleEnable2FA}
                    className="w-full sm:w-auto flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:ring-offset-gray-800"
                >
                    <ShieldCheck size={18} className="mr-2" /> Enable Two-Factor Authentication (2FA)
                </button>
              </div>

              {/* Language Settings */}
              <div className="mb-8">
                <label htmlFor="language" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Language
                </label>
                <div className="relative">
                  <Globe size={16} className="text-gray-400 dark:text-gray-500 pointer-events-none absolute top-1/2 left-3 transform -translate-y-1/2" />
                  <select
                    id="language"
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>
              </div>
              
              {/* Danger Zone - Account Deletion */}
              <div className="mt-8 pt-6 border-t border-red-300 dark:border-red-700">
                 <h3 className="text-lg font-medium text-red-600 dark:text-red-400 mb-3">Danger Zone</h3>
                 <button
                    onClick={() => setShowDeleteModal(true)}
                    className="w-full sm:w-auto flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:ring-offset-gray-800"
                >
                    <Trash2 size={18} className="mr-2" /> Delete Account
                </button>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Once you delete your account, there is no going back. Please be certain.</p>
              </div>
            </section>
          )}

          {/* Notification Preferences Section */}
          {activeTab === 'notifications' && (
            <section id="notification-preferences">
              {renderSectionTitle("Notification Preferences", <Bell className="text-indigo-500 dark:text-indigo-400 w-7 h-7" />)}
              <ToggleSwitch id="emailNotifications" label="Email Notifications" name="notifications.email" checked={formData.notifications.email} onChange={handleInputChange} />
              <ToggleSwitch id="pushNotifications" label="Push Notifications" name="notifications.push" checked={formData.notifications.push} onChange={handleInputChange} />
              <ToggleSwitch id="promotionsNotifications" label="Promotional Updates" name="notifications.promotions" checked={formData.notifications.promotions} onChange={handleInputChange} />
            </section>
          )}

          {/* Display Settings Section */}
          {activeTab === 'display' && (
            <section id="display-settings">
                {renderSectionTitle("Display Settings", formData.theme === 'light' ? <Sun className="text-indigo-500 dark:text-indigo-400 w-7 h-7" /> : <Moon className="text-indigo-500 dark:text-indigo-400 w-7 h-7" />)}
                <div className="flex items-center justify-between py-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</span>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => { setFormData(p => ({...p, theme: 'light'})); setIsEditing(true); }}
                            className={`p-2 rounded-md ${formData.theme === 'light' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'}`}
                            aria-pressed={formData.theme === 'light'}
                        >
                            <Sun size={20} />
                        </button>
                        <button
                            onClick={() => { setFormData(p => ({...p, theme: 'dark'})); setIsEditing(true); }}
                            className={`p-2 rounded-md ${formData.theme === 'dark' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'}`}
                            aria-pressed={formData.theme === 'dark'}
                        >
                            <Moon size={20} />
                        </button>
                    </div>
                </div>
            </section>
          )}
          
          {/* Privacy Settings Section */}
          {activeTab === 'privacy' && (
            <section id="privacy-settings">
                {renderSectionTitle("Privacy Settings", <Shield className="text-indigo-500 dark:text-indigo-400 w-7 h-7" />)}
                 <div>
                    <label htmlFor="profileVisibility" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Profile Visibility
                    </label>
                    <select
                        id="profileVisibility"
                        name="profileVisibility"
                        value={formData.profileVisibility}
                        onChange={handleInputChange}
                        className="block w-full pl-3 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                        <option value="public">Public (Visible to everyone)</option>
                        <option value="friends">Friends Only (Visible to your connections)</option>
                        <option value="private">Private (Visible only to you)</option>
                    </select>
                </div>
                {/* Add more privacy settings like data sharing options */}
            </section>
          )}


          {/* Action Buttons */}
          {isEditing && (
            <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3">
              <button
                type="button"
                onClick={handleCancel}
                disabled={isLoading}
                className="flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:ring-offset-gray-800 disabled:opacity-50"
              >
                <XCircle size={18} className="mr-2" />
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isLoading}
                className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:ring-offset-gray-800 disabled:opacity-50"
              >
                {isLoading ? <Loader2 size={18} className="mr-2 animate-spin" /> : <Save size={18} className="mr-2" />}
                {isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Change Password</h3>
            <InputField id="currentPassword" label="Current Password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Enter current password" />
            <InputField id="newPassword" label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" />
            <InputField id="confirmNewPassword" label="Confirm New Password" type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Confirm new password" />
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => {setShowPasswordModal(false); setNotification({message: '', type: ''});}} // Clear notification on cancel
                className="px-4 py-2 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleChangePassword}
                className="px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Delete Account</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">Are you sure you want to delete your account? This action cannot be undone.</p>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="px-4 py-2 text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
              >
                Yes, Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center mt-12 pb-6">
        <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Your Company. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

