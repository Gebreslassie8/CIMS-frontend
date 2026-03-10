import React, { useState, useEffect } from 'react';
import Colors from "../../stayles/Colors";
import {
  FiUser, FiBell, FiShield, FiMonitor, FiGlobe,
  FiDatabase, FiKey, FiUsers, FiDownload, FiTrash2,
  FiMail, FiPhone, FiCamera, FiEye, FiEyeOff,
  FiLock, FiLogOut, FiCheck, FiSave, FiEdit2,
  FiSettings, FiActivity, FiLink, FiSun, FiMoon,
  FiCalendar, FiMapPin, FiClock, FiCheckCircle,
  FiXCircle, FiAlertCircle, FiHelpCircle, FiCreditCard,
  FiMessageSquare, FiFileText, FiBarChart2, FiPackage
} from 'react-icons/fi';
import {
  FaGoogle, FaGithub, FaTwitter, FaFacebook, FaLinkedin,
  FaApple, FaWindows, FaLinux
} from 'react-icons/fa';

// Reusable Modal Component
const Modal = ({ show, title, onClose, children, size = 'md' }) => {
  if (!show) {
    return null;
  }

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
      style={{ backgroundColor: Colors.deepBlue + 'CC' }}
      onClick={onClose}
    >
      <div
        className={`rounded-2xl shadow-2xl w-full ${sizeClasses[size]} border relative animate-slideUp`}
        style={{ 
          backgroundColor: Colors.white,
          borderColor: Colors.deepBlueShade
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
              {title}
            </h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-all duration-200"
              style={{ color: Colors.gray }}
              aria-label="Close modal"
            >
              <FiXCircle className="w-6 h-6" />
            </button>
          </div>
          <div className="space-y-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Settings component
const Settings = () => {
  // States for various settings
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sound: false,
      marketing: false,
      billing: true,
      security: true
    },
    appearance: {
      theme: 'system',
      fontSize: 'medium',
      density: 'comfortable',
      animations: true,
      compactMode: false
    },
    privacy: {
      profileVisibility: 'friends',
      activityStatus: true,
      dataSharing: false,
      searchVisibility: true,
      twoFactor: false
    },
    account: {
      username: 'JohnDoe',
      email: 'john.doe@example.com',
      phone: '+251911223344',
      language: 'en',
      timezone: 'EAT',
      currency: 'ETB'
    }
  });

  // Profile image state
  const [profileImage, setProfileImage] = useState('https://placehold.co/200x200/007590/ffffff?text=JD');
  const [connectedAccounts, setConnectedAccounts] = useState([
    { id: 1, name: 'Google', email: 'john@gmail.com', connected: true, icon: FaGoogle, color: '#DB4437' },
    { id: 2, name: 'GitHub', email: 'john@github.com', connected: true, icon: FaGithub, color: '#333333' },
    { id: 3, name: 'Twitter', email: null, connected: false, icon: FaTwitter, color: '#1DA1F2' },
    { id: 4, name: 'Facebook', email: null, connected: false, icon: FaFacebook, color: '#1877F2' },
    { id: 5, name: 'LinkedIn', email: null, connected: false, icon: FaLinkedin, color: '#0077B5' }
  ]);

  // Modal states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showAdvancedModal, setShowAdvancedModal] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);

  // Password visibility
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  // Activity log
  const [activityLog, setActivityLog] = useState([
    { id: 1, action: 'Password changed', time: '2 hours ago', ip: '192.168.1.100', icon: FiKey, type: 'security' },
    { id: 2, action: 'Email updated', time: '1 day ago', ip: '192.168.1.100', icon: FiMail, type: 'account' },
    { id: 3, action: 'Profile picture updated', time: '3 days ago', ip: '192.168.1.101', icon: FiUser, type: 'profile' },
    { id: 4, action: 'Login from new device', time: '1 week ago', ip: '203.0.113.5', icon: FiMonitor, type: 'security' },
    { id: 5, action: 'Billing information updated', time: '2 weeks ago', ip: '192.168.1.100', icon: FiCreditCard, type: 'billing' }
  ]);

  // Initialize settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = () => {
    setIsLoading(true);
    setSaveStatus('saving');
    
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('userSettings', JSON.stringify(settings));
      setIsLoading(false);
      setSaveStatus('saved');
      
      // Reset status after 3 seconds
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1000);
  };

  // Update settings helper
  const updateSettings = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  // Theme options
  const themeOptions = [
    { value: 'light', label: 'Light', icon: FiSun, color: Colors.deepTeal },
    { value: 'dark', label: 'Dark', icon: FiMoon, color: Colors.deepBlue },
    { value: 'system', label: 'System', icon: FiMonitor, color: Colors.deepAqua }
  ];

  // Language options
  const languageOptions = [
    { value: 'en', label: 'English', icon: '🇺🇸' },
    { value: 'am', label: 'አማርኛ', icon: '🇪🇹' },
    { value: 'es', label: 'Español', icon: '🇪🇸' },
    { value: 'fr', label: 'Français', icon: '🇫🇷' },
    { value: 'ar', label: 'العربية', icon: '🇸🇦' }
  ];

  // Timezone options
  const timezoneOptions = [
    { value: 'EAT', label: 'East Africa Time (EAT)' },
    { value: 'UTC', label: 'Coordinated Universal Time (UTC)' },
    { value: 'EST', label: 'Eastern Standard Time (EST)' },
    { value: 'CET', label: 'Central European Time (CET)' },
    { value: 'IST', label: 'Indian Standard Time (IST)' }
  ];

  // Currency options
  const currencyOptions = [
    { value: 'ETB', label: 'Ethiopian Birr (ETB)' },
    { value: 'USD', label: 'US Dollar (USD)' },
    { value: 'EUR', label: 'Euro (EUR)' },
    { value: 'GBP', label: 'British Pound (GBP)' },
    { value: 'JPY', label: 'Japanese Yen (JPY)' }
  ];

  // Settings Section Component
  const SettingsSection = ({ 
    title, 
    description, 
    icon: Icon, 
    actionLabel, 
    onAction, 
    children,
    borderColor = Colors.deepBlueShade,
    bgColor = Colors.white
  }) => (
    <div 
      className="rounded-2xl p-6 mb-6 transition-all duration-300 hover:shadow-lg"
      style={{ 
        backgroundColor: bgColor,
        border: `1px solid ${borderColor}`
      }}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div 
            className="p-3 rounded-xl"
            style={{ backgroundColor: Colors.lightTealShade }}
          >
            <Icon className="w-6 h-6" style={{ color: Colors.deepTeal }} />
          </div>
          <div>
            <h3 className="text-xl font-bold" style={{ color: Colors.deepBlue }}>
              {title}
            </h3>
            <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
              {description}
            </p>
          </div>
        </div>
        {actionLabel && (
          <button
            onClick={onAction}
            className="px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95"
            style={{ 
              backgroundColor: Colors.deepTeal,
              color: Colors.white
            }}
          >
            {actionLabel}
          </button>
        )}
      </div>
      {children}
    </div>
  );

  // Setting Item Component
  const SettingItem = ({ 
    label, 
    description, 
    type = 'toggle', 
    value, 
    onChange,
    options,
    icon: Icon,
    disabled = false,
    buttonText
  }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <div 
        className={`py-4 px-2 rounded-lg transition-all duration-200 ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
        style={isHovered && !disabled ? { backgroundColor: Colors.lightGray } : {}}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            {Icon && (
              <div 
                className="p-2 rounded-lg transition-all duration-200"
                style={{ 
                  backgroundColor: isHovered ? Colors.lightTealShade : Colors.lightGray,
                  color: Colors.deepTeal
                }}
              >
                <Icon className="w-5 h-5" />
              </div>
            )}
            <div className="flex-1">
              <label className="block font-medium" style={{ color: Colors.deepBlue }}>
                {label}
              </label>
              {description && (
                <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
                  {description}
                </p>
              )}
            </div>
          </div>
          
          <div className="ml-4">
            {type === 'toggle' && (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={value}
                  onChange={disabled ? undefined : (e) => onChange(e.target.checked)}
                  disabled={disabled}
                />
                <div 
                  className="w-12 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500 bg-gray-300"
                ></div>
              </label>
            )}
            
            {type === 'select' && (
              <select
                value={value}
                onChange={disabled ? undefined : (e) => onChange(e.target.value)}
                disabled={disabled}
                className="px-4 py-2 rounded-lg border text-white focus:outline-none appearance-none"
                style={{ 
                  backgroundColor: Colors.deepBlue,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.white
                }}
              >
                {options?.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
            
            {type === 'button' && (
              <button
                onClick={disabled ? undefined : onChange}
                disabled={disabled}
                className="px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                style={{ 
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
              >
                {buttonText || 'Configure'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Account Card Component
  const AccountCard = ({ account }) => {
    const Icon = account.icon;
    return (
      <div 
        className="flex items-center justify-between p-4 rounded-lg mb-3 transition-colors duration-200 hover:shadow-md"
        style={{ 
          backgroundColor: Colors.backgroundColor,
          border: `1px solid ${Colors.deepBlueShade}`
        }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="p-3 rounded-lg"
            style={{ 
              backgroundColor: account.connected ? account.color + '20' : Colors.lightGray,
              color: account.connected ? account.color : Colors.gray
            }}
          >
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <p className="font-medium" style={{ color: Colors.deepBlue }}>
              {account.name}
            </p>
            {account.email && (
              <p className="text-sm" style={{ color: Colors.smokyGray }}>
                {account.email}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={() => {
            if (account.connected) {
              setConnectedAccounts(prev => 
                prev.map(acc => 
                  acc.id === account.id ? {...acc, connected: false} : acc
                )
              );
            } else {
              setConnectedAccounts(prev => 
                prev.map(acc => 
                  acc.id === account.id ? {...acc, connected: true} : acc
                )
              );
            }
          }}
          className={`px-4 py-2 rounded-lg transition-all duration-200 ${
            account.connected 
              ? 'hover:bg-red-50' 
              : 'hover:bg-green-50'
          }`}
          style={{ 
            color: account.connected ? Colors.red : Colors.deepTeal,
            border: `1px solid ${account.connected ? Colors.red : Colors.deepTeal}`
          }}
        >
          {account.connected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
    );
  };

  // Activity Item Component
  const ActivityItem = ({ activity }) => {
    const Icon = activity.icon;
    return (
      <div 
        className="p-3 rounded-lg mb-2 transition-colors duration-200 hover:shadow-sm"
        style={{ 
          backgroundColor: Colors.backgroundColor,
          border: `1px solid ${Colors.deepBlueShade}`
        }}
      >
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: Colors.lightTealShade }}
            >
              <Icon className="w-4 h-4" style={{ color: Colors.deepTeal }} />
            </div>
            <div>
              <p className="font-medium" style={{ color: Colors.deepBlue }}>
                {activity.action}
              </p>
              <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
                IP: {activity.ip}
              </p>
            </div>
          </div>
          <span className="text-sm" style={{ color: Colors.gray }}>
            {activity.time}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold" style={{ color: Colors.deepBlue }}>
                Account Settings
              </h1>
              <p className="mt-2" style={{ color: Colors.smokyGray }}>
                Manage your account preferences and security settings
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {saveStatus && (
                <div 
                  className="px-4 py-2 rounded-lg flex items-center gap-2"
                  style={{ 
                    backgroundColor: saveStatus === 'saved' ? Colors.lightTealShade : Colors.deepBlueShade,
                    color: saveStatus === 'saved' ? Colors.deepTeal : Colors.deepBlue
                  }}
                >
                  {saveStatus === 'saved' ? (
                    <>
                      <FiCheckCircle className="w-5 h-5" />
                      Settings saved
                    </>
                  ) : (
                    <>
                      <FiActivity className="w-5 h-5 animate-pulse" />
                      Saving...
                    </>
                  )}
                </div>
              )}
              
              <button
                onClick={saveSettings}
                disabled={isLoading}
                className="px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                style={{ 
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
              >
                {isLoading ? (
                  <>
                    <FiActivity className="animate-spin w-5 h-5" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FiSave className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile & Security */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Overview */}
            <SettingsSection 
              title="Profile Overview" 
              description="Manage your personal information and profile settings"
              icon={FiUser}
              actionLabel="Edit Profile"
              onAction={() => setShowProfileModal(true)}
            >
              <div className="flex flex-col md:flex-row items-center gap-6 p-4">
                <div className="relative">
                  <img 
                    src={profileImage} 
                    alt="Profile" 
                    className="w-24 h-24 rounded-2xl object-cover border-4"
                    style={{ borderColor: Colors.deepTeal }}
                  />
                  <button 
                    onClick={() => document.getElementById('profileUpload').click()}
                    className="absolute -bottom-2 -right-2 p-2 rounded-full transition-all duration-200 hover:scale-110"
                    style={{ 
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  >
                    <FiCamera className="w-4 h-4" />
                  </button>
                  <input 
                    type="file" 
                    id="profileUpload" 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setProfileImage(reader.result);
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
                
                <div className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm" style={{ color: Colors.smokyGray }}>Username</p>
                      <p className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                        {settings.account.username}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: Colors.smokyGray }}>Email</p>
                      <p className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                        {settings.account.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: Colors.smokyGray }}>Member since</p>
                      <p className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                        January 2023
                      </p>
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: Colors.smokyGray }}>Status</p>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium">
                        <FiCheckCircle className="w-3 h-3 mr-1" style={{ color: Colors.lightTeal }} />
                        <span style={{ color: Colors.deepTeal }}>Active</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SettingsSection>

            {/* Account Security */}
            <SettingsSection 
              title="Account Security" 
              description="Manage your password and security settings"
              icon={FiShield}
              actionLabel="View All"
              onAction={() => setShowPrivacyModal(true)}
            >
              <div className="space-y-2">
                <SettingItem
                  label="Two-Factor Authentication"
                  description="Add an extra layer of security to your account"
                  type="toggle"
                  value={settings.privacy.twoFactor}
                  onChange={(value) => updateSettings('privacy', 'twoFactor', value)}
                  icon={FiKey}
                />
                <SettingItem
                  label="Change Password"
                  description="Last changed 2 hours ago"
                  type="button"
                  buttonText="Change Now"
                  onChange={() => setShowPasswordModal(true)}
                  icon={FiLock}
                />
                <SettingItem
                  label="Active Sessions"
                  description="3 devices currently logged in"
                  type="button"
                  buttonText="Manage Sessions"
                  onChange={() => alert('Manage sessions')}
                  icon={FiUsers}
                />
              </div>
            </SettingsSection>

            {/* Connected Accounts */}
            <SettingsSection 
              title="Connected Accounts" 
              description="Manage your linked social accounts"
              icon={FiLink}
            >
              <div className="space-y-3">
                {connectedAccounts.map(account => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </SettingsSection>

            {/* Notification Preferences */}
            <SettingsSection 
              title="Notifications" 
              description="Control what notifications you receive"
              icon={FiBell}
              actionLabel="Configure"
              onAction={() => setShowNotificationsModal(true)}
            >
              <div className="space-y-2">
                <SettingItem
                  label="Email Notifications"
                  description="Receive updates via email"
                  type="toggle"
                  value={settings.notifications.email}
                  onChange={(value) => updateSettings('notifications', 'email', value)}
                  icon={FiMail}
                />
                <SettingItem
                  label="Push Notifications"
                  description="Get alerts on your device"
                  type="toggle"
                  value={settings.notifications.push}
                  onChange={(value) => updateSettings('notifications', 'push', value)}
                  icon={FiBell}
                />
                <SettingItem
                  label="Billing Alerts"
                  description="Receive billing and payment updates"
                  type="toggle"
                  value={settings.notifications.billing}
                  onChange={(value) => updateSettings('notifications', 'billing', value)}
                  icon={FiCreditCard}
                />
              </div>
            </SettingsSection>
          </div>

          {/* Right Column - Settings & Activity */}
          <div className="space-y-6">
            {/* Appearance */}
            <SettingsSection 
              title="Appearance" 
              description="Customize how the app looks and feels"
              icon={FiMonitor}
              actionLabel="Customize"
              onAction={() => setShowAdvancedModal(true)}
            >
              <div className="space-y-2">
                <SettingItem
                  label="Theme"
                  type="select"
                  value={settings.appearance.theme}
                  onChange={(value) => updateSettings('appearance', 'theme', value)}
                  options={themeOptions}
                />
                <SettingItem
                  label="Language"
                  type="select"
                  value={settings.account.language}
                  onChange={(value) => updateSettings('account', 'language', value)}
                  options={languageOptions}
                />
                <SettingItem
                  label="Animations"
                  description="Enable interface animations"
                  type="toggle"
                  value={settings.appearance.animations}
                  onChange={(value) => updateSettings('appearance', 'animations', value)}
                  icon={FiActivity}
                />
              </div>
            </SettingsSection>

            {/* Regional Settings */}
            <SettingsSection 
              title="Regional Settings" 
              description="Set your location and regional preferences"
              icon={FiGlobe}
            >
              <div className="space-y-2">
                <SettingItem
                  label="Timezone"
                  type="select"
                  value={settings.account.timezone}
                  onChange={(value) => updateSettings('account', 'timezone', value)}
                  options={timezoneOptions}
                />
                <SettingItem
                  label="Currency"
                  type="select"
                  value={settings.account.currency}
                  onChange={(value) => updateSettings('account', 'currency', value)}
                  options={currencyOptions}
                />
              </div>
            </SettingsSection>

            {/* Recent Activity */}
            <SettingsSection 
              title="Recent Activity" 
              description="Your account's recent security events"
              icon={FiActivity}
            >
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {activityLog.map(activity => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
              </div>
            </SettingsSection>

            {/* Danger Zone */}
            <div 
              className="rounded-2xl p-6 border"
              style={{ 
                backgroundColor: Colors.white,
                borderColor: Colors.red,
                borderWidth: '2px'
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: Colors.red + '20' }}
                >
                  <FiAlertCircle className="w-6 h-6" style={{ color: Colors.red }} />
                </div>
                <div>
                  <h3 className="text-xl font-bold" style={{ color: Colors.deepBlue }}>
                    Danger Zone
                  </h3>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>
                    Irreversible actions - proceed with caution
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to export your data? This may take a few minutes.')) {
                      alert('Data export started. You will receive an email when it\'s ready.');
                    }
                  }}
                  className="w-full p-3 text-left rounded-lg transition-colors duration-200 flex items-center justify-between group hover:shadow-md"
                  style={{ 
                    backgroundColor: Colors.backgroundColor,
                    border: `1px solid ${Colors.deepBlueShade}`
                  }}
                >
                  <div className="flex items-center gap-3">
                    <FiDownload className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" style={{ color: Colors.deepTeal }} />
                    <span style={{ color: Colors.deepBlue }}>Export Account Data</span>
                  </div>
                  <span className="text-sm" style={{ color: Colors.gray }}>JSON, CSV</span>
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('This will log you out from all devices. Continue?')) {
                      alert('Logged out from all devices.');
                    }
                  }}
                  className="w-full p-3 text-left rounded-lg transition-colors duration-200 flex items-center justify-between group hover:shadow-md"
                  style={{ 
                    backgroundColor: Colors.backgroundColor,
                    border: `1px solid ${Colors.deepBlueShade}`
                  }}
                >
                  <div className="flex items-center gap-3">
                    <FiLogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" style={{ color: Colors.deepAqua }} />
                    <span style={{ color: Colors.deepBlue }}>Logout All Devices</span>
                  </div>
                  <span className="text-sm" style={{ color: Colors.gray }}>Immediate</span>
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('This will permanently delete your account and all associated data. This action cannot be undone.')) {
                      alert('Account deletion scheduled. You have 7 days to cancel.');
                    }
                  }}
                  className="w-full p-3 text-left rounded-lg transition-colors duration-200 flex items-center justify-between group hover:shadow-md"
                  style={{ 
                    backgroundColor: Colors.red + '10',
                    border: `1px solid ${Colors.red}`
                  }}
                >
                  <div className="flex items-center gap-3">
                    <FiTrash2 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" style={{ color: Colors.red }} />
                    <span style={{ color: Colors.red }}>Delete Account</span>
                  </div>
                  <span className="text-sm" style={{ color: Colors.red }}>Permanent</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Edit Modal */}
      <Modal show={showProfileModal} title="Edit Profile" onClose={() => setShowProfileModal(false)} size="lg">
        <div className="space-y-6">
          <div className="flex flex-col items-center">
            <img 
              src={profileImage} 
              alt="Profile" 
              className="w-32 h-32 rounded-2xl object-cover border-4 mb-4"
              style={{ borderColor: Colors.deepTeal }}
            />
            <input 
              type="file" 
              className="hidden" 
              id="profileImageUpload"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => setProfileImage(reader.result);
                  reader.readAsDataURL(file);
                }
              }}
            />
            <label 
              htmlFor="profileImageUpload" 
              className="cursor-pointer flex items-center gap-2 transition-colors duration-200 hover:underline"
              style={{ color: Colors.deepTeal }}
            >
              <FiCamera className="w-4 h-4" />
              Change Profile Picture
            </label>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Username
              </label>
              <input
                type="text"
                value={settings.account.username}
                onChange={(e) => updateSettings('account', 'username', e.target.value)}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Email
              </label>
              <input
                type="email"
                value={settings.account.email}
                onChange={(e) => updateSettings('account', 'email', e.target.value)}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Phone Number
              </label>
              <input
                type="tel"
                value={settings.account.phone}
                onChange={(e) => updateSettings('account', 'phone', e.target.value)}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Timezone
              </label>
              <select
                value={settings.account.timezone}
                onChange={(e) => updateSettings('account', 'timezone', e.target.value)}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
              >
                {timezoneOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowProfileModal(false)}
              className="px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              style={{ 
                backgroundColor: Colors.lightGray,
                color: Colors.deepBlue,
                border: `1px solid ${Colors.deepBlueShade}`
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                saveSettings();
                setShowProfileModal(false);
              }}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-200"
              style={{ 
                backgroundColor: Colors.deepTeal,
                color: Colors.white
              }}
            >
              <FiSave className="inline w-5 h-5 mr-2" />
              Save Changes
            </button>
          </div>
        </div>
      </Modal>

      {/* Password Change Modal */}
      <Modal show={showPasswordModal} title="Change Password" onClose={() => setShowPasswordModal(false)}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrentPassword ? "text" : "password"}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 pr-10"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
                placeholder="Enter current password"
              />
              <button
                type="button"
                className="absolute right-3 top-3"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                style={{ color: Colors.mediumGray }}
              >
                {showCurrentPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
              New Password
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 pr-10"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
                placeholder="Enter new password"
              />
              <button
                type="button"
                className="absolute right-3 top-3"
                onClick={() => setShowNewPassword(!showNewPassword)}
                style={{ color: Colors.mediumGray }}
              >
                {showNewPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
              Must be at least 8 characters with letters and numbers
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 pr-10"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue
                }}
                placeholder="Confirm new password"
              />
              <button
                type="button"
                className="absolute right-3 top-3"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{ color: Colors.mediumGray }}
              >
                {showConfirmPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowPasswordModal(false)}
              className="px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              style={{ 
                backgroundColor: Colors.lightGray,
                color: Colors.deepBlue,
                border: `1px solid ${Colors.deepBlueShade}`
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                alert('Password changed successfully!');
                setShowPasswordModal(false);
              }}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-200"
              style={{ 
                backgroundColor: Colors.deepTeal,
                color: Colors.white
              }}
            >
              <FiLock className="inline w-5 h-5 mr-2" />
              Update Password
            </button>
          </div>
        </div>
      </Modal>

      {/* Two-Factor Authentication Modal */}
      <Modal show={showTwoFactorModal} title="Two-Factor Authentication" onClose={() => setShowTwoFactorModal(false)}>
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center rounded-full" style={{ backgroundColor: Colors.lightTealShade }}>
              <FiShield className="w-12 h-12" style={{ color: Colors.deepTeal }} />
            </div>
            <h4 className="text-lg font-semibold mb-2" style={{ color: Colors.deepBlue }}>
              Enable Two-Factor Authentication
            </h4>
            <p className="text-sm" style={{ color: Colors.smokyGray }}>
              Add an extra layer of security to your account by requiring a verification code from your mobile device.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: Colors.lightGray }}>
              <h5 className="font-medium mb-2" style={{ color: Colors.deepBlue }}>How it works:</h5>
              <ul className="text-sm space-y-1" style={{ color: Colors.smokyGray }}>
                <li className="flex items-center gap-2">
                  <FiCheck className="w-4 h-4" style={{ color: Colors.lightTeal }} />
                  Download an authenticator app (Google Authenticator, Authy, etc.)
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="w-4 h-4" style={{ color: Colors.lightTeal }} />
                  Scan the QR code with your app
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="w-4 h-4" style={{ color: Colors.lightTeal }} />
                  Enter the 6-digit code from the app
                </li>
              </ul>
            </div>
            
            <div className="text-center p-4 border-2 border-dashed rounded-lg" style={{ borderColor: Colors.deepBlueShade }}>
              <div className="w-32 h-32 mx-auto mb-4 bg-white p-2">
                {/* QR Code placeholder */}
                <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
                  <span style={{ color: Colors.gray }}>QR Code</span>
                </div>
              </div>
              <p className="text-sm mb-2" style={{ color: Colors.deepBlue }}>Scan this QR code</p>
              <p className="text-xs" style={{ color: Colors.smokyGray }}>Or enter this code manually: ABCDEFGHIJKLMNOP</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Verification Code
              </label>
              <input
                type="text"
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 text-center tracking-widest text-lg"
                style={{ 
                  backgroundColor: Colors.lightGray,
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue,
                  letterSpacing: '0.5em'
                }}
                placeholder="000000"
                maxLength="6"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowTwoFactorModal(false)}
              className="px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              style={{ 
                backgroundColor: Colors.lightGray,
                color: Colors.deepBlue,
                border: `1px solid ${Colors.deepBlueShade}`
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                updateSettings('privacy', 'twoFactor', true);
                setShowTwoFactorModal(false);
                alert('Two-factor authentication enabled successfully!');
              }}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-200"
              style={{ 
                backgroundColor: Colors.deepTeal,
                color: Colors.white
              }}
            >
              <FiCheck className="inline w-5 h-5 mr-2" />
              Enable 2FA
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;