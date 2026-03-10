import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LawOfficersidebar from "./LawOfficersidebar";
import DashboardHeader from "../../layouts/DashboardHeader";
import Colors from "../../stayles/Colors";

// Law officer-specific pages/components
import Overview from "./LawOfficerOverview";
import RegisterCase from "./cases/RegisterCase";
import RegisterClient from "./client/RegisterClient";
import AssignCase from "./cases/AssignCase";
import CaseList from "./cases/CaseList";
import Schedule from "./client/Schedule";
import Search from "./client/Search";
import Comments from "./Comments";
import ProfileSettings from "../../overview/profileSettings/ProfileSettings";
import Settings from "./Settings";

const LawOfficerDashboard = () => {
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

  return (
    <div className="h-screen flex" style={{ backgroundColor: Colors.backgroundColor }}>
      <LawOfficersidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobile={isMobile}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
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
            <Route path="overview" element={<Overview />} />
            <Route path="/register-case" element={<RegisterCase />} />
            <Route path="/register-client" element={<RegisterClient />} />
            <Route path="assign-case" element={<AssignCase />} />
            <Route path="case-list" element={<CaseList />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="search" element={<Search />} />
            <Route path="comments" element={<Comments />} />
            <Route path="profile" element={<ProfileSettings />} />
            <Route path="settings" element={<Settings />} />
            <Route path="logout" element={<Navigate to="/login" replace />} />
            {/* Catch-all: redirect to overview */}
            <Route path="*" element={<Navigate to="overview" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default LawOfficerDashboard;
