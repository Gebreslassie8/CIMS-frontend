import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Adminsidebar from "./Adminsidebar";
import DashboardHeader from "../../layouts/DashboardHeader";
import AdminDashboardOverview from "./Overview";
import ManageUsers from "./Manageusers/UserRegistration";
import EditUser from "./Manageusers/EditUseres";
import PostSchedules from "./PostSchedules";
import ViewAllAppointment from "./ViewALLAppointment";
import AdminViewDecisions from "./AdminViewDecisions";
import AdminViewfeedback from "./AdminViewfeedback";
import SearchCustomerInformation from "./SearchCustomerInformation";
import SearchCaseInformation from "./SearchCaseInformation";
import GenerateReports from "./GenerateReports";
import SystemLog from "./SystemLog";
import Settings from "./Settings";
import Colors from "../../stayles/Colors";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      setIsSidebarOpen(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  // Sidebar width
  const sidebarWidth = isSidebarOpen ? 350 : 0; // match Adminsidebar width

  return (
    <div className="h-screen flex" style={{ backgroundColor: Colors.backgroundColor }}>
      <Adminsidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobile={isMobile}
      />

      {/* Content */}
      <div
        className="flex-1 flex flex-col overflow-hidden transition-all duration-300"
        style={{
          marginLeft: isMobile ? 0 : sidebarWidth, // move content away from sidebar
        }}
      >
        <DashboardHeader
          isMobile={isMobile}
          setIsSidebarOpen={setIsSidebarOpen}
          handleLogout={handleLogout}
        />

        <div
          className="flex-1 overflow-y-auto p-6 text-base md:text-xl"
          style={{ color: Colors.smokyGray }}
        >
          <Routes>
            <Route path="overview" element={<AdminDashboardOverview />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="users/edit/:id" element={<EditUser />} />
            <Route path="post-schedule" element={<PostSchedules />} />
            <Route path="appointments" element={<ViewAllAppointment />} />
            <Route path="decisions" element={<AdminViewDecisions />} />
            <Route path="feedback" element={<AdminViewfeedback />} />
            <Route path="search" element={<SearchCustomerInformation />} />
            <Route path="casesearch" element={<SearchCaseInformation />} />
            <Route path="reports" element={<GenerateReports />} />
            <Route path="system-logs" element={<SystemLog />} />
            <Route path="settings" element={<Settings />} />
            <Route path="logout" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="overview" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
