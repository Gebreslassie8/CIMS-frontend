import React from "react";
import PropTypes from "prop-types";
import { FaTachometerAlt,FaPlusCircle, FaSearch,FaGavel,FaUserShield,FaDownload,FaComments, FaUserCog,FaSignOutAlt,
} from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import Colors from "../../stayles/Colors";
import Sidebar from "../../layouts/Sidebar";
// Client/Public User sidebar menu items
const clientMenuItems = [
  { name: "Track Case", icon: <FaSearch size={20} />, path: "/clientdashboard/track-case" },
  { name: "View Advocate", icon: <FaUserShield size={20} />, path: "/clientdashboard/view-advocate" },
  { name: "View Appointment", icon:<FaUserShield size={20} />, path: "/clientdashboard/appointments" },
  { name: "View Judgments", icon: <FaUserShield size={20} />, path: "/clientdashboard/judgments" },
  { name: "Give Feedback", icon: <FaComments size={20} />, path: "/clientdashboard/feedback" },
  { name: "Settings", icon: <IoMdSettings size={20} />, path: "/clientdashboard/settings" },
  { name: "Logout", icon: <FaSignOutAlt size={20} />, path: "/clientdashboard/logout" },
];
const clientSidebarStyles = {
  background: `linear-gradient(to bottom, ${Colors.deepTeal}, ${Colors.deepBlue})`,
};

function ClientSidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobile,
  menuItems = clientMenuItems,
  sidebarStyles = clientSidebarStyles,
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

ClientSidebar.propTypes = {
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

export default ClientSidebar;
