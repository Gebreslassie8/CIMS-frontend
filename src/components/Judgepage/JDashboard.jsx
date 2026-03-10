
import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Judgesidebar from "./Judgesidebar";
import DashboardHeader from "../../layouts/DashboardHeader";
import Colors from "../../stayles/Colors";
import JudgeOverview from "./JudgeOverview";
import ViewAssignedCase from "./ViewAssignedCase"
import GiveAppointment from "./GiveAppointment";
import ViewAppointmentDate from "./ViewAppointmentDates";
import RecordJudgment from "./RecordJudgment";
import SearchCaseClientInfo from "./SearchCaseClientInfo";
import ViewPastDecision from "./Viewpastdecission";
import GenerateReports from "../Adminpage/GenerateReports";
import Settings from "./Settings";
const JDashboard = () => {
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
      <Judgesidebar sidebar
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
            <Route path="overview" element={<JudgeOverview/>} />
            <Route path="assigned-cases" element={<ViewAssignedCase/>} />
            <Route path="view-appointments" element={<ViewAppointmentDate/>} />
            <Route path="give-appointment" element={<GiveAppointment/>} />
            <Route path="record-judgment" element={<RecordJudgment/>} />
            <Route path="past-decisions" element={<ViewPastDecision/>} />
            <Route path="search" element={<SearchCaseClientInfo/>} />
            <Route path="profile-settings" element={<Settings/>} />
            <Route path="generate-reports" element={<GenerateReports/>} />
            <Route path="logout" element={<Navigate to="/login" replace />} />
            {/* Catch-all: redirect to overview */}
            <Route path="*" element={<Navigate to="overview" replace />} />

          </Routes>
        </div>
      </div>
    </div>
  );
};

export default JDashboard;
