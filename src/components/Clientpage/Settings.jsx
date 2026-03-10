import React, { useState } from "react";
import { FiUser, FiMoon, FiBell, FiX } from "react-icons/fi";

const Modal = ({ show, title, onClose, children }) => {
  if (!show) return null;
  return (
    <div
      className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-xl w-full max-w-md border shadow-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-4 border-b pb-2 flex items-center">{title}</h3>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          <FiX size={24} />
        </button>
        <div className="space-y-4">{children}</div>
      </div>
    </div>
  );
};

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [username, setUsername] = useState("JohnDoe");
  const [email, setEmail] = useState("john@example.com");
  const [profileImage, setProfileImage] = useState(
    "https://placehold.co/100x100/A78BFA/ffffff?text=JP"
  );

  const Toggle = ({ label, value, onToggle }) => (
    <div className="flex justify-between items-center py-2">
      <span className="text-gray-700">{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={onToggle}
        className="w-5 h-5 accent-purple-500"
      />
    </div>
  );

  const Input = ({ label, value, onChange, type = "text" }) => (
    <div className="py-2">
      <label className="text-gray-700 block mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full p-2 rounded-lg bg-gray-100 border border-gray-300 focus:border-purple-500"
      />
    </div>
  );

  return (
    <div
      className="min-h-screen p-6 flex justify-center"
      style={{ backgroundColor: "#F4F6F9" }}
    >
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
          Settings
        </h1>

        {/* Profile */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow">
          <h2 className="flex items-center text-xl font-semibold mb-4 text-gray-800">
            <FiUser className="mr-2 text-purple-500" /> Profile
          </h2>
          <button
            onClick={() => setShowProfile(true)}
            className="w-full py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg mb-2"
          >
            Edit Profile
          </button>
          <button className="w-full py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg">
            Change Password
          </button>
        </div>

        {/* Appearance */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow">
          <h2 className="flex items-center text-xl font-semibold mb-4 text-gray-800">
            <FiMoon className="mr-2 text-purple-500" /> Appearance
          </h2>
          <Toggle
            label="Dark Mode"
            value={darkMode}
            onToggle={() => setDarkMode(!darkMode)}
          />
        </div>

        {/* Notifications */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow">
          <h2 className="flex items-center text-xl font-semibold mb-4 text-gray-800">
            <FiBell className="mr-2 text-purple-500" /> Notifications
          </h2>
          <Toggle
            label="Enable Notifications"
            value={notifications}
            onToggle={() => setNotifications(!notifications)}
          />
        </div>

        {/* Profile Modal */}
        <Modal
          show={showProfile}
          title="Edit Profile"
          onClose={() => setShowProfile(false)}
        >
          <div className="flex items-center space-x-4">
            <img
              src={profileImage}
              alt="Profile"
              className="w-24 h-24 rounded-full border-2 border-purple-500"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                e.target.files[0] &&
                setProfileImage(URL.createObjectURL(e.target.files[0]))
              }
            />
          </div>
          <Input
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="flex justify-end mt-4 space-x-2">
            <button
              onClick={() => setShowProfile(false)}
              className="py-2 px-4 bg-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button className="py-2 px-4 bg-purple-500 text-white rounded-lg">
              Save
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Settings;
