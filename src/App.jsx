
import React from "react";
import { BrowserRouter, Routes, Route} from "react-router-dom";

// for Public acesse
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ResourcesPage from "./pages/ResourcesPage";
import CaseLookupPage from "./pages/CaseLookupPage";
import CalendarPage from "./pages/CalendarPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import BusinessRules from "./pages/BusinessRules";
import VirtualHearings from "./pages/VitualHearings";
import OnlineFinePayment from "./pages/OnlineFinePayment";
import CourtSchedule from "./pages/CourtSchedule";
import ClosedCaseSummaries from "./pages/ClosedCaseSummaries";
import AdvocateList from "./pages/AdvocateList";
//for registration
import Login from "./auth/Login";
import Signup from "./auth/SignUp";
import ForgotPassword from "./passwordchange/ForgotPassword";
import VerifyOtp from "./passwordchange/VerifyOtp";
import ResetPassword from "./passwordchange/ResetPassword";
import FileNewCase from "./pages/FileNewCase";
// for dashboards routing
import DashboardLayout from "./components/Adminpage/DashboardLayout";
import JDashboard from "./components/Judgepage/JDashboard";
import LawyerDashboard from "./components/Lawyerpage/LawyerDashboard";
import LawOfficerDashboard from "./components/Lowofficerpage/LawOfficerDashboard";
import ClientDashboard from "./components/Clientpage/ClientDashboard";

function App() {
  return (
    <BrowserRouter future={{v7_startTransition: true,v7_relativeSplatPath: true, }} >

      <Routes>
        {/* public pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
                       {/* drop down service */}
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/case-lookup" element={<CaseLookupPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/business-rules" element={<BusinessRules/>}/>
              <Route path="/virtual-hearings" element={<VirtualHearings/>}/>
              <Route path="/pay-fines" element={<OnlineFinePayment/>}/>
              <Route path="/file-case" element={<FileNewCase/>}/>
              <Route path="/court-schedule" element={<CourtSchedule/>}/>
              <Route path="/closed-case-summaries" element={<ClosedCaseSummaries/>}/>
              <Route path="/advocate-list" element={<AdvocateList/>}/>
        {/* authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/verifyotp" element={<VerifyOtp />} />
        <Route path="/resetpassword" element={<ResetPassword />} />

       {/* actores dashboard routes*/}
        <Route path="/admindashboard/*" element={<DashboardLayout />} />
        <Route path="/judgedashboard/*" element={<JDashboard />} />
        <Route path="/lawyerdashboard/*" element={<LawyerDashboard />} />
        <Route path="/lawofficerdashboard/*" element={<LawOfficerDashboard />} />
        <Route path="/clientdashboard/*" element={<ClientDashboard />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
