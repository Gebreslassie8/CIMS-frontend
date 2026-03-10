import React, { useState } from "react";
import PropTypes from "prop-types";
import { 
  FaTachometerAlt, 
  FaFileUpload, 
  FaClipboardList,
  FaCalendarAlt,
  FaDownload,
  FaSearch,
  FaComments,
  FaUserCog,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight,
  FaEye,
  FaPaperPlane,
  FaHistory,
  FaBell,
  FaUser,
  FaKey,
  FaBalanceScale,
  FaUsers,
  FaFileAlt
} from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import Colors from "../../stayles/Colors";
import Sidebar from "../../layouts/Sidebar";

// Lawyer-specific menu items with nested structure
const lawyerMenuItems = [
  // Single menu items
  { 
    name: "Dashboard Overview", 
    icon: <FaTachometerAlt size={20} />, 
    path: "/lawyerdashboard/overview",
    type: "single"
  },
  
  // Case Management Group
  { 
    name: "Case Management", 
    icon: <FaClipboardList size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "View Assigned Cases", icon: <FaEye size={18} />, path: "/lawyerdashboard/assigned-cases" },
      { name: "Track Case Progress", icon: <FaSearch size={18} />, path: "/lawyerdashboard/case-progress" },
      { name: "Case History", icon: <FaHistory size={18} />, path: "/lawyerdashboard/case-history" }
    ]
  },
  
  // Documents Group
  { 
    name: "Documents", 
    icon: <FaFileUpload size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "Submit Legal Documents", icon: <FaFileUpload size={18} />, path: "/lawyerdashboard/submit-documents" },
      { name: "Upload Petitions", icon: <FaPaperPlane size={18} />, path: "/lawyerdashboard/upload-petitions" },
      { name: "Download Judgments", icon: <FaDownload size={18} />, path: "/lawyerdashboard/download-judgments" },
      { name: "View Filed Documents", icon: <FaFileAlt size={18} />, path: "/lawyerdashboard/view-filled-documents" }
    ]
  },
  
  // Court Proceedings Group
  { 
    name: "Court Proceedings", 
    icon: <FaBalanceScale size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "Hearing Calendar", icon: <FaCalendarAlt size={18} />, path: "/lawyerdashboard/hearing-calendar" },
      { name: "Hearing Schedule", icon: <FaCalendarAlt size={18} />, path: "/lawyerdashboard/hearing-schedule" },
      { name: "Court Notices", icon: <FaBell size={18} />, path: "/lawyerdashboard/court-notices" }
    ]
  },
  
  // Client Management Group
  { 
    name: "Client Management", 
    icon: <FaUsers size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "My Clients", icon: <FaUser size={18} />, path: "/lawyerdashboard/my-clients" },
      { name: "Client Communication", icon: <FaComments size={18} />, path: "/lawyerdashboard/client-communication" },
      { name: "Client Updates", icon: <FaBell size={18} />, path: "/lawyerdashboard/client-updates" }
    ]
  },
  
  // Notifications (Single)
  { 
    name: "Notifications", 
    icon: <FaBell size={20} />, 
    path: "/lawyerdashboard/notifications",
    type: "single",
    badge: "3"
  },
  
  // Settings Group
  { 
    name: "Account Settings", 
    icon: <FaUserCog size={20} />, 
    path: "#",
    type: "group",
    submenu: [
      { name: "Profile Settings", icon: <FaUser size={18} />, path: "/lawyerdashboard/profile" },
      { name: "System Settings", icon: <IoMdSettings size={18} />, path: "/lawyerdashboard/settings" },
      { name: "Change Password", icon: <FaKey size={18} />, path: "/lawyerdashboard/change-password" },
      { name: "Logout", icon: <FaSignOutAlt size={18} />, path: "/logout", type: "logout" }
    ]
  }
];

// Default sidebar styles
const lawyerSidebarStyles = {
  background: `linear-gradient(to bottom, ${Colors.deepTeal}, ${Colors.deepBlue})`,
  color: Colors.white,
  width: "280px",
  boxShadow: "2px 0 10px rgba(0, 0, 0, 0.1)"
};

function Lawyersidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobile,
  menuItems = lawyerMenuItems,
  sidebarStyles = lawyerSidebarStyles,
  activePath,
  onMenuClick
}) {
  const [openGroups, setOpenGroups] = useState({
    "Case Management": true,
    "Documents": true,
    "Court Proceedings": true,
    "Client Management": false,
    "Account Settings": false
  });

  const toggleGroup = (groupName) => {
    setOpenGroups(prev => ({
      ...prev,
      [groupName]: !prev[groupName]
    }));
  };

  // Custom render function for nested menus
  const renderNestedMenu = () => {
    return (
      <div className="sidebar-nested-menu h-full flex flex-col">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/10">
          <h2 className="text-white font-bold text-xl">Lawyer Portal</h2>
          <p className="text-white/70 text-sm mt-1">Court Information System</p>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item, index) => {
            if (item.type === "single") {
              return (
                <a
                  key={index}
                  href={item.path}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                    activePath === item.path
                      ? "bg-white/20 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    onMenuClick && onMenuClick(item);
                  }}
                >
                  <div className="flex items-center">
                    <span className="mr-3">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            }

            if (item.type === "group") {
              const isOpen = openGroups[item.name];
              
              return (
                <div key={index} className="menu-group">
                  {/* Group Header */}
                  <button
                    className={`flex items-center justify-between w-full p-3 rounded-lg transition-all ${
                      isOpen ? "bg-white/15 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                    onClick={() => toggleGroup(item.name)}
                  >
                    <div className="flex items-center">
                      <span className="mr-3">{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                    <span>
                      {isOpen ? <FaChevronDown size={14} /> : <FaChevronRight size={14} />}
                    </span>
                  </button>

                  {/* Submenu Items */}
                  {isOpen && item.submenu && (
                    <div className="ml-8 mt-1 space-y-1">
                      {item.submenu.map((subItem, subIndex) => (
                        <a
                          key={subIndex}
                          href={subItem.path}
                          className={`flex items-center p-2 pl-3 rounded-lg transition-all text-sm ${
                            activePath === subItem.path
                              ? "bg-white/20 text-white"
                              : "text-white/70 hover:bg-white/10 hover:text-white"
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            onMenuClick && onMenuClick(subItem);
                          }}
                        >
                          <span className="mr-2">{subItem.icon}</span>
                          <span>{subItem.name}</span>
                          {subItem.type === "logout" && (
                            <span className="ml-auto text-red-300 text-xs">(Logout)</span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="text-center">
            <p className="text-white/60 text-xs">Logged in as <span className="font-semibold">Adv. Solomon G.</span></p>
            <p className="text-white/50 text-xs mt-1">Bar No: BAR-2023-0456</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Sidebar
      isSidebarOpen={isSidebarOpen}
      setIsSidebarOpen={setIsSidebarOpen}
      isMobile={isMobile}
      menuItems={menuItems}
      sidebarStyles={sidebarStyles}
      customRender={renderNestedMenu}
    />
  );
}

Lawyersidebar.propTypes = {
  isSidebarOpen: PropTypes.bool.isRequired,
  setIsSidebarOpen: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
  menuItems: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.element.isRequired,
      path: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["single", "group"]),
      badge: PropTypes.string,
      submenu: PropTypes.arrayOf(
        PropTypes.shape({
          name: PropTypes.string.isRequired,
          icon: PropTypes.element.isRequired,
          path: PropTypes.string.isRequired,
          type: PropTypes.string
        })
      )
    })
  ),
  sidebarStyles: PropTypes.shape({
    background: PropTypes.string,
    color: PropTypes.string,
    width: PropTypes.string,
    boxShadow: PropTypes.string
  }),
  activePath: PropTypes.string,
  onMenuClick: PropTypes.func
};

export default Lawyersidebar;