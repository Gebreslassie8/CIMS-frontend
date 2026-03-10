import React from "react";
import PropTypes from "prop-types";
import { FaTachometerAlt,FaUsers,FaCalendarAlt,FaChartLine,FaSignOutAlt,FaUserCog,FaUserShield,FaClipboardList,FaComments,FaSearch,FaFileAlt,FaBookOpen,} from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import Colors from "../../stayles/Colors";
import Sidebar from "../../layouts/Sidebar";

// Cleaned admin menu items with duplicates removed
const adminMenuItems = [
  { name: "Admin Overview", icon: <FaTachometerAlt size={20} />, path: "/admindashboard/overview" },
  { name: "Manage Users", icon: <FaUserCog size={20} />, path: "/admindashboard/users" },
  { name: "Post Court Schedule", icon: <FaClipboardList size={20} />, path: "/admindashboard/post-schedule" },
  { name: "View ALL Appointments", icon: <FaCalendarAlt size={20} />, path: "/admindashboard/appointments" },
  { name: "View ALL Decisions", icon: <FaChartLine size={20} />, path: "/admindashboard/decisions" },
  { name: "View Feedback", icon: <FaComments size={20} />, path: "/admindashboard/feedback" },
  { name: "SearchCustomerInformation", icon: <FaSearch size={20} />, path: "/admindashboard/search" },
    { name: "SearchCaseInformation", icon: <FaSearch size={20} />, path: "/admindashboard/casesearch" },
  { name: "Generate Reports", icon: <FaFileAlt size={20} />, path: "/admindashboard/reports" },
  { name: "System Logs", icon: <FaBookOpen size={20} />, path: "/admindashboard/system-logs" },
  { name: "Settings", icon: <IoMdSettings size={20} />, path: "/admindashboard/settings" },
  { name: "Logout", icon: <FaSignOutAlt size={20} />, path: "/admindashboard/logout" },
];

// Fixed sidebar styles
const adminSidebarStyles = {
  background: `linear-gradient(to bottom, ${Colors.deepTeal}, ${Colors.deepBlue})`,
  position: "fixed",      // keep sidebar fixed
  top: 0,
  left: 0,
  height: "100vh",        // full viewport height
  width: "250px",         // adjust width as needed
  overflowY: "auto",      // scroll inside sidebar if items overflow
  display: "flex",
  flexDirection: "column",
  zIndex: 1000,           // above main content
};

function Adminsidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobile,
  menuItems = adminMenuItems,
  sidebarStyles = adminSidebarStyles,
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

Adminsidebar.propTypes = {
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

export default Adminsidebar;
