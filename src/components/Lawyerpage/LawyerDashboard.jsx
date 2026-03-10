import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Lawyersidebar from "./Lawyersidebar";
import DashboardHeader from "../../layouts/DashboardHeader";
import Colors from "../../stayles/Colors";

// Import lawyer-specific pages/components
import LawyerDashboardOverview from "./LawyerOverview";
import AssignedCases from "./AssignedCases";
import CaseProgress from "./CaseProgress";
import CaseHistory from "./CaseHistory";
import SubmitDocuments from "./SubmitDocuments";
import UploadPetitions from "./UploadPetitions";
import DownloadJudgments from "./DownloadJudgments";
import ViewFilledDocuments from "./ViewFilledDocuments";
import HearingCalendar from "./HearingCalendar";
import HearingSchedule from "./HearingSchedule";
import CourtNotices from "./CourtNotices";
import MyClients from "./MyClients";
import ClientCommunication from "./ClientCommunication";
import ClientUpdates from "./ClientUpdates";
import Notifications from "./Notifications";
import Settings from "./Settings";

const LawyerDashboard = () => {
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
      <Lawyersidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobile={isMobile}
      />
      {/* Content */}
      <div
        className="flex-1 flex flex-col overflow-hidden transition-all duration-300"
        style={{
          marginLeft: isMobile ? 0 : (isSidebarOpen ? "20rem" : "0"), // move content away from sidebar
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
            <Route path="overview" element={<LawyerDashboardOverview />} />
            <Route path="assigned-cases" element={<AssignedCases />} />
            <Route path="case-progress" element={<CaseProgress />} />
            <Route path="case-history" element={<CaseHistory />} />
            <Route path="submit-documents" element={<SubmitDocuments />} />
            <Route path="upload-petitions" element={<UploadPetitions />} />
            <Route path="download-judgments" element={<DownloadJudgments />} />
            <Route path="view-filled-documents" element={<ViewFilledDocuments />} />
            <Route path="hearing-calendar" element={<HearingCalendar />} />
            <Route path="hearing-schedule" element={<HearingSchedule />} />
            <Route path="court-notices" element={<CourtNotices />} />
            <Route path="my-clients" element={<MyClients />} />
            <Route path="client-communication" element={<ClientCommunication />} />
            <Route path="client-updates" element={<ClientUpdates />} />
            
            <Route path="notifications" element={<Notifications />} />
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

export default LawyerDashboard;
