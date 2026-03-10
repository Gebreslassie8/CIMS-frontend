import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ClientSidebar from "./ClientSidebar";
import DashboardHeader from "../../layouts/DashboardHeader";
import Colors from "../../stayles/Colors";
import TrackCase from "./TrackCase";
import ViewAdvocate from "./ViewAdvocate";
import Appointments from "./ViewAppointment";
import Judgments from "./ViewJudgments";
import Feedback from "./Feedback";
import Settings from "./Settings";

const ClientDashboard = () => {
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

  // Define sidebar width
  const sidebarWidth = isSidebarOpen ? "16rem" : "0";

  return (
    <div className="h-screen flex" style={{ backgroundColor: Colors.backgroundColor }}>
      <ClientSidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobile={isMobile}
      />
      
      {/* Content */}
      <div
        className="flex-1 flex flex-col overflow-hidden transition-all duration-300"
        style={{
          marginLeft: isMobile ? 0 : (isSidebarOpen ? "18rem" : "0"), // move content away from sidebar
        }}
      >
        <DashboardHeader
          isMobile={isMobile}
          setIsSidebarOpen={setIsSidebarOpen}
          handleLogout={handleLogout}
        />
        <div
          className="flex-1 overflow-y-auto p-6 text-base md:text-xl"
          style={{ 
            color: Colors.smokyGray,
            // Only shift the content area to the right
            marginLeft: isSidebarOpen && !isMobile ? "2rem" : "0",
            marginRight: isSidebarOpen && !isMobile ? "2rem" : "0",
            transition: "margin 0.3s ease",
          }}
        >
          <Routes>
            <Route path="track-case" element={<TrackCase />} />
            <Route path="view-advocate" element={<ViewAdvocate />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="judgments" element={<Judgments />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="settings" element={<Settings />} />
            <Route path="logout" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/clientdashboard/track-case" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;