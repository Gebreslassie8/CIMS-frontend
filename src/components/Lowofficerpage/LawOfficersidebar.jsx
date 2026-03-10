import React from "react";
import PropTypes from "prop-types";
import {
  FaTachometerAlt,
  FaUserPlus,
  FaClipboardList,
  FaCalendarAlt,
  FaSearch,
  FaComments,
  FaSignOutAlt,
  FaUserCog,
} from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import Colors from "../../stayles/Colors";
import Sidebar from "../../layouts/Sidebar";

// Law Officer-specific menu items
const lawOfficerMenuItems = [
  { name: "Overview", icon: <FaTachometerAlt size={20} />, path: "/lawofficerdashboard/overview" },
  { name: "Register New Case", icon: <FaUserPlus size={20} />, path: "/lawofficerdashboard/register-case" },
  { name: "Register Client & Defendant", icon: <FaUserPlus size={20} />, path: "/lawofficerdashboard/register-client" },
  { name: "Assign Judge & Advocate", icon: <FaClipboardList size={20} />, path: "/lawofficerdashboard/assign-case" },
  { name: "Manage Case List", icon: <FaClipboardList size={20} />, path: "/lawofficerdashboard/case-list" },
  { name: "Post Daily Schedule", icon: <FaCalendarAlt size={20} />, path: "/lawofficerdashboard/schedule" },
  { name: "Search Client/Case Info", icon: <FaSearch size={20} />, path: "/lawofficerdashboard/search" },
  { name: "View Comments", icon: <FaComments size={20} />, path: "/lawofficerdashboard/comments" },
  { name: "Profile Settings", icon: <FaUserCog size={20} />, path: "/lawofficerdashboard/profile" },
  { name: "Settings", icon: <IoMdSettings size={20} />, path: "/lawofficerdashboard/settings" },
  { name: "Logout", icon: <FaSignOutAlt size={20} />, path: "/lawofficerdashboard/logout" },
];

// Default sidebar styles
const lawOfficerSidebarStyles = {
  background: `linear-gradient(to bottom, ${Colors.deepTeal}, ${Colors.deepBlue})`,
};

function LawOfficersidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobile,
  menuItems = lawOfficerMenuItems,
  sidebarStyles = lawOfficerSidebarStyles,
}) {
  return (
    <Sidebar
      isSidebarOpen={isSidebarOpen}
      setIsSidebarOpen={setIsSidebarOpen}
      isMobile={isMobile}
      menuItems={menuItems}
      sidebarStyles={sidebarStyles}
    />
  );
}

LawOfficersidebar.propTypes = {
  isSidebarOpen: PropTypes.bool.isRequired,
  setIsSidebarOpen: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
  menuItems: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.element.isRequired,
      path: PropTypes.string.isRequired,
    })
  ),
  sidebarStyles: PropTypes.shape({
    background: PropTypes.string,
  }),
};

export default LawOfficersidebar;
