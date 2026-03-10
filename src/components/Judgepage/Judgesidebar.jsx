import React from "react";
import PropTypes from "prop-types";
import { 
  FaTachometerAlt, 
  FaBriefcase, 
  FaCalendarAlt, 
  FaUserCog, 
  FaSignOutAlt, 
  FaSearch, 
  FaClipboardCheck,
  FaFileAlt,
  FaCalendarCheck,
  FaHistory,
  FaChartBar,
  FaUser,
  FaKey
} from "react-icons/fa";
import Colors from "../../stayles/Colors";
import Sidebar from "../../layouts/Sidebar";

// Nested menu structure for judge
const judgeMenuItems = [
  // 🏠 Home
  { 
    name: "Dashboard", 
    icon: <FaTachometerAlt size={20} />, 
    path: "/judgedashboard/overview",
    type: "single"
  },
  
  // 📂 Case Management (with submenu)
  { 
    name: "Case Management", 
    icon: <FaBriefcase size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "View Assigned Cases", icon: <FaFileAlt size={18} />, path: "/judgedashboard/assigned-cases" },
      { name: "Record Decision", icon: <FaClipboardCheck size={18} />, path: "/judgedashboard/record-judgment" },
      { name: "View Past Decisions", icon: <FaHistory size={18} />, path: "/judgedashboard/past-decisions" }
    ]
  },
  
  // 📅 Appointments (with submenu)
  { 
    name: "Appointments", 
    icon: <FaCalendarAlt size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "Give Appointment", icon: <FaCalendarCheck size={18} />, path: "/judgedashboard/give-appointment" },
      { name: "View Appointments", icon: <FaCalendarAlt size={18} />, path: "/judgedashboard/view-appointments" }
    ]
  },
  
  // 🔍 Search
  { 
    name: "Search Customer Info", 
    icon: <FaSearch size={20} />, 
    path: "/judgedashboard/search",
    type: "single"
  },
  
  // 📊 Reports
  { 
    name: "Generate Report", 
    icon: <FaChartBar size={20} />, 
    path: "/judgedashboard/generate-reports",
    type: "single"
  },
  
  // ⚙️ Settings (with submenu)
  { 
    name: "Settings", 
    icon: <FaUserCog size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "My Profile", icon: <FaUser size={18} />, path: "/judgedashboard/profile-settings" },
      { name: "Change Password", icon: <FaKey size={18} />, path: "/judgedashboard/change-password" },
      { name: "Logout", icon: <FaSignOutAlt size={18} />, path: "/logout" }
    ]
  }
];

// Default sidebar styles
const judgeSidebarStyles = {
  background: `linear-gradient(to bottom, ${Colors.deepTeal}, ${Colors.deepBlue})`,
};


function Judgesidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobile,
  menuItems = judgeMenuItems,
  sidebarStyles = judgeSidebarStyles,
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

Judgesidebar.propTypes = {
  isSidebarOpen: PropTypes.bool.isRequired,
  setIsSidebarOpen: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
  menuItems: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.element.isRequired,
      path: PropTypes.string.isRequired,
      type: PropTypes.string,
      submenu: PropTypes.array,
    })
  ),
  sidebarStyles: PropTypes.shape({
    background: PropTypes.string,
  }),
};

export default Judgesidebar;