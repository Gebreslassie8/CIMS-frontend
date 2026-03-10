import React, { useState } from "react";
import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import Colors from "../stayles/Colors";
import courtLogo from "../assets/courtLogo.jpg";
import { FaCaretDown, FaCaretRight } from "react-icons/fa";

const Sidebar = ({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobile,
  menuItems,
  sidebarStyles,
}) => {
  const [expandedMenus, setExpandedMenus] = useState({});
  const [hoveredItem, setHoveredItem] = useState(null);

  const toggleSubmenu = (menuName) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  // Helper function to get background color
  const getBackgroundColor = (itemName, isActive = false) => {
    if (hoveredItem === itemName) return Colors.skyTeal;
    if (isActive) return Colors.deepAqua;
    return "transparent";
  };

  return (
    <div
      className={`fixed top-0 left-0 h-full transition-all duration-300 z-50 shadow-lg ${
        isSidebarOpen ? "w-[300px] sm:w-[350px]" : "w-0 lg:w-[350px]"
      } ${isMobile && !isSidebarOpen ? "hidden" : "block"}`}
      style={{
        background:
          sidebarStyles?.background ||
          `linear-gradient(to bottom, ${Colors.deepTeal}, ${Colors.deepBlue})`,
      }}
    >
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          className="absolute top-4 right-4 p-2 text-white hover:bg-gray-200 rounded-xl z-50"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Menu size={30} />
        </button>
      )}

      {/* Full Sidebar Scrollable */}
      <div className="flex flex-col h-full overflow-y-auto">
        {/* Logo at the top */}
        <div className="flex justify-center py-6">
          <img
            src={courtLogo}
            alt="Logo"
            className="w-[140px] h-[140px] md:w-[160px] md:h-[160px] object-cover rounded-full brightness-110 contrast-150"
          />
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2 px-2 pb-6">
          {menuItems.map((item) => {
            // If item has submenu (type: "group")
            if (item.submenu && item.type === "group") {
              return (
                <div key={item.name} className="mb-2">
                  {/* Group header */}
                  <button
                    onClick={() => toggleSubmenu(item.name)}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all duration-300 text-white text-sm md:text-base lg:text-lg"
                    style={{
                      backgroundColor: getBackgroundColor(item.name)
                    }}
                    onMouseEnter={() => setHoveredItem(item.name)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <div className="flex items-center">
                      <span className="text-base md:text-lg">{item.icon}</span>
                      <span className="ml-3">{item.name}</span>
                    </div>
                    <span className="text-sm">
                      {expandedMenus[item.name] ? <FaCaretDown /> : <FaCaretRight />}
                    </span>
                  </button>

                  {/* Submenu items */}
                  {expandedMenus[item.name] && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.submenu.map((subItem) => (
                        <NavLink
                          key={subItem.name}
                          to={subItem.path}
                          className={({ isActive }) => 
                            `flex items-center px-4 py-2 rounded-lg transition-all duration-300 text-sm ${
                              isActive 
                                ? "bg-blue-700 text-white" 
                                : "text-gray-200 hover:bg-blue-500 hover:text-white"
                            }`
                          }
                          onMouseEnter={() => setHoveredItem(subItem.name)}
                          onMouseLeave={() => setHoveredItem(null)}
                        >
                          <span className="text-sm mr-2">{subItem.icon}</span>
                          <span>{subItem.name}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // Regular single menu item
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 rounded-lg transition-all duration-300 text-white text-sm md:text-base lg:text-lg ${
                    isActive 
                      ? "bg-blue-700" 
                      : "hover:bg-blue-600"
                  }`
                }
              >
                <span className="text-base md:text-lg">{item.icon}</span>
                <span className="ml-3">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

Sidebar.propTypes = {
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
  ).isRequired,
  sidebarStyles: PropTypes.shape({
    background: PropTypes.string,
  }),
};

export default Sidebar;