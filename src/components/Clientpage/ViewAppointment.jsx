import React, { useState, useEffect } from "react";
import { Calendar, Clock, MapPin, User, AlertCircle, Download, MessageSquare,Bell,CheckCircle,XCircle,Search, Filter, FileText, Shield, Lock, Eye,ChevronDown,ChevronUp,
  Printer,
  Share2,
  CalendarDays,
  MapPin as LocationIcon,
  Users,
  Briefcase,
  Home,
  Phone,
  Mail,
  Globe,
  Building,
  Scale,
  Gavel,
  BookOpen,
  FileCheck,
  FileSearch,
  FileClock,
  FileWarning,
  FileX,
  FileCheck as FileComplete,
  AlertTriangle,
  Info,
  HelpCircle
} from "lucide-react";
import Colors from "../../stayles/Colors";

// Authentication Context (would come from your auth system)
const useAuth = () => {
  // This would normally come from your authentication context/provider
  const getCurrentClient = () => {
    // Simulate getting client from localStorage or context
    const storedClient = localStorage.getItem('currentClient');
    if (storedClient) {
      return JSON.parse(storedClient);
    }
    
    // Default client for demo
    return {
      id: "CLIENT-001-2024",
      name: "John Michael Doe",
      email: "john.doe@example.com",
      phone: "+251 91 234 5678",
      address: "123 Main Street, Addis Ababa, Ethiopia",
      role: "Plaintiff", // or "Defendant"
      caseNumber: "CV-2024-00123",
      advocateId: "ADV-2024-045",
      registrationDate: "2024-01-15",
      isActive: true
    };
  };
  
  return { getCurrentClient };
};

// Helper function for status configuration
const getStatusConfig = (status) => {
  switch (status) {
    case "upcoming":
      return {
        bg: Colors.lightTealShade,
        text: Colors.deepTeal,
        border: Colors.lightTeal,
        icon: <Bell size={14} />,
        label: "Upcoming",
        description: "Scheduled for future date"
      };
    case "completed":
      return {
        bg: "#F0F9FF",
        text: "#0369A1",
        border: "#7DD3FC",
        icon: <CheckCircle size={14} />,
        label: "Completed",
        description: "Hearing has taken place"
      };
    case "cancelled":
      return {
        bg: "#FEF2F2",
        text: Colors.red,
        border: "#FCA5A5",
        icon: <XCircle size={14} />,
        label: "Cancelled",
        description: "Appointment was cancelled"
      };
    case "rescheduled":
      return {
        bg: "#FEF3C7",
        text: "#92400E",
        border: "#F59E0B",
        icon: <CalendarDays size={14} />,
        label: "Rescheduled",
        description: "Date has been changed"
      };
    case "postponed":
      return {
        bg: "#F5F5F5",
        text: Colors.smokyGray,
        border: Colors.lightGray,
        icon: <FileClock size={14} />,
        label: "Postponed",
        description: "Delayed to later date"
      };
    default:
      return {
        bg: Colors.backgroundColor,
        text: Colors.smokyGray,
        border: Colors.lightGray,
        icon: null,
        label: status,
        description: "Appointment status"
      };
  }
};

// Helper function to format dates
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (date.toDateString() === today.toDateString()) {
    return { display: "Today", relative: "today", isToday: true };
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return { display: "Tomorrow", relative: "tomorrow", isTomorrow: true };
  } else if (date.toDateString() === yesterday.toDateString()) {
    return { display: "Yesterday", relative: "yesterday", isYesterday: true };
  } else {
    return {
      display: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      relative: date > today ? "future" : "past",
      fullDate: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      shortDate: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      })
    };
  }
};

// Helper function to calculate time remaining
const getTimeRemaining = (dateString) => {
  const appointmentDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  appointmentDate.setHours(0, 0, 0, 0);
  
  const diffTime = appointmentDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return { text: "Today", days: 0, urgency: "high" };
  if (diffDays === 1) return { text: "Tomorrow", days: 1, urgency: "high" };
  if (diffDays > 1 && diffDays <= 3) return { text: `in ${diffDays} days`, days: diffDays, urgency: "medium" };
  if (diffDays > 3 && diffDays <= 7) return { text: `in ${diffDays} days`, days: diffDays, urgency: "low" };
  if (diffDays > 7) return { text: `in ${diffDays} days`, days: diffDays, urgency: "none" };
  if (diffDays < 0) return { text: `${Math.abs(diffDays)} days ago`, days: diffDays, urgency: "past" };
  return { text: "Scheduled", days: diffDays, urgency: "none" };
};

// Appointment Card Component
const AppointmentCard = ({ appointment, currentClient }) => {
  const [expanded, setExpanded] = useState(false);
  const statusConfig = getStatusConfig(appointment.status);
  const dateInfo = formatDate(appointment.appointmentDate);
  const timeRemaining = getTimeRemaining(appointment.appointmentDate);
  
  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case "high": return Colors.red;
      case "medium": return "#F59E0B";
      case "low": return Colors.deepTeal;
      case "past": return Colors.smokyGray;
      default: return Colors.deepBlue;
    }
  };

  return (
    <div className="bg-white rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-lg"
      style={{ borderColor: Colors.lightGray }}>
      
      {/* Card Header with Status */}
      <div className="p-4" style={{ 
        backgroundColor: statusConfig.bg,
        borderBottom: `2px solid ${statusConfig.border}`
      }}>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-2"
                style={{ 
                  backgroundColor: Colors.white, 
                  color: statusConfig.text,
                  border: `1px solid ${statusConfig.border}`
                }}>
                {statusConfig.icon}
                {statusConfig.label}
              </span>
              
              {appointment.priority === "high" && (
                <span className="text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1"
                  style={{ backgroundColor: "#FEF3C7", color: "#92400E" }}>
                  <AlertTriangle size={12} />
                  High Priority
                </span>
              )}
              
              {appointment.status === "upcoming" && timeRemaining.urgency !== "none" && (
                <span className="text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ 
                    backgroundColor: getUrgencyColor(timeRemaining.urgency) + "20",
                    color: getUrgencyColor(timeRemaining.urgency)
                  }}>
                  {timeRemaining.text}
                </span>
              )}
            </div>
            
            <h3 className="font-bold text-lg mb-1" style={{ color: Colors.deepBlue }}>
              {appointment.caseTitle}
            </h3>
            
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium" style={{ color: Colors.deepTeal }}>
                {appointment.caseReference}
              </span>
              <span className="text-gray-400">•</span>
              <span style={{ color: Colors.smokyGray }}>
                You are: <span className="font-semibold">{appointment.yourRole}</span>
              </span>
              <span className="text-gray-400">•</span>
              <span style={{ color: Colors.smokyGray }}>
                Stage: <span className="font-medium">{appointment.caseStage}</span>
              </span>
            </div>
          </div>
          
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-2 p-2 rounded-lg hover:bg-white/50 transition-colors"
            style={{ color: statusConfig.text }}
          >
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      {/* Basic Information (Always Visible) */}
      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Date & Time */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
                <Calendar size={20} style={{ color: Colors.deepTeal }} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold" style={{ color: Colors.smokyGray }}>
                  Date
                </div>
                <div className={`font-bold ${dateInfo.isToday ? 'text-lg' : 'text-md'}`} 
                  style={{ color: dateInfo.isToday ? Colors.deepTeal : Colors.deepBlue }}>
                  {dateInfo.display}
                </div>
                {dateInfo.shortDate && (
                  <div className="text-sm" style={{ color: Colors.smokyGray }}>
                    {dateInfo.shortDate}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
                <Clock size={20} style={{ color: Colors.deepTeal }} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold" style={{ color: Colors.smokyGray }}>
                  Time
                </div>
                <div className="font-bold text-lg" style={{ color: Colors.deepBlue }}>
                  {appointment.appointmentTime}
                </div>
                <div className="text-sm" style={{ color: Colors.smokyGray }}>
                  Expected duration: {appointment.duration || "1-2 hours"}
                </div>
              </div>
            </div>
          </div>

          {/* Location & Judge */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
                <LocationIcon size={20} style={{ color: Colors.deepTeal }} />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase tracking-wider font-semibold" style={{ color: Colors.smokyGray }}>
                  Location
                </div>
                <div className="font-bold" style={{ color: Colors.deepBlue }}>
                  {appointment.courtroom}
                </div>
                <div className="text-sm" style={{ color: Colors.smokyGray }}>
                  {appointment.courtAddress || "Sheka Zone 1st Instant Court"}
                </div>
                {appointment.floor && (
                  <div className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
                    Floor {appointment.floor}, Room {appointment.roomNumber}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
                <Gavel size={20} style={{ color: Colors.deepTeal }} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold" style={{ color: Colors.smokyGray }}>
                  Presiding Judge
                </div>
                <div className="font-bold" style={{ color: Colors.deepBlue }}>
                  {appointment.judgeName.split(' ')[0]} {appointment.judgeName.split(' ')[1]}
                </div>
                <div className="text-sm" style={{ color: Colors.smokyGray }}>
                  {appointment.judgeTitle || "Presiding Judge"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Opponent Information */}
        <div className="mb-4 p-3 rounded-lg border" style={{ 
          backgroundColor: Colors.backgroundColor,
          borderColor: Colors.lightGray
        }}>
          <div className="flex items-center gap-2 mb-2">
            <Users size={16} style={{ color: Colors.deepTeal }} />
            <span className="text-sm font-semibold" style={{ color: Colors.deepBlue }}>
              Parties Involved
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: Colors.lightTealShade }}>
                <span className="font-bold" style={{ color: Colors.deepTeal }}>
                  {currentClient.name.charAt(0)}
                </span>
              </div>
              <div>
                <div className="text-xs" style={{ color: Colors.smokyGray }}>You ({appointment.yourRole})</div>
                <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                  {currentClient.name}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#F0F9FF" }}>
                <span className="font-bold" style={{ color: "#0369A1" }}>
                  {appointment.opponent.charAt(0)}
                </span>
              </div>
              <div>
                <div className="text-xs" style={{ color: Colors.smokyGray }}>
                  {appointment.yourRole === "Plaintiff" ? "Defendant" : "Plaintiff"}
                </div>
                <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                  {appointment.opponent}
                </div>
                {appointment.opponentRepresentative && (
                  <div className="text-xs" style={{ color: Colors.smokyGray }}>
                    Represented by: {appointment.opponentRepresentative}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Detailed Information */}
        {expanded && (
          <div className="mt-4 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
            {/* Case Details */}
            <div className="mb-4">
              <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                <FileText size={16} />
                Case Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-medium mb-1" style={{ color: Colors.smokyGray }}>Case Type</div>
                  <div className="font-medium" style={{ color: Colors.deepBlue }}>{appointment.caseType}</div>
                </div>
                <div>
                  <div className="text-xs font-medium mb-1" style={{ color: Colors.smokyGray }}>File Number</div>
                  <div className="font-medium" style={{ color: Colors.deepBlue }}>{appointment.fileNumber}</div>
                </div>
                <div>
                  <div className="text-xs font-medium mb-1" style={{ color: Colors.smokyGray }}>Date Filed</div>
                  <div className="font-medium" style={{ color: Colors.deepBlue }}>{appointment.dateFiled}</div>
                </div>
                <div>
                  <div className="text-xs font-medium mb-1" style={{ color: Colors.smokyGray }}>Next Hearing Type</div>
                  <div className="font-medium" style={{ color: Colors.deepBlue }}>{appointment.hearingType}</div>
                </div>
              </div>
            </div>

            {/* Required Documents */}
            {appointment.documentsRequired && appointment.documentsRequired.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                  <FileCheck size={16} />
                  Required Documents ({appointment.documentsRequired.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {appointment.documentsRequired.map((doc, index) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-2 rounded-lg border"
                      style={{ 
                        backgroundColor: Colors.backgroundColor,
                        borderColor: Colors.lightGray
                      }}>
                      <FileText size={14} style={{ color: Colors.deepTeal }} />
                      <span className="text-sm" style={{ color: Colors.deepBlue }}>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Important Notes */}
            {appointment.importantNotes && (
              <div className="mb-4 p-3 rounded-lg" 
                style={{ backgroundColor: "#FEF3C7", border: `1px solid #F59E0B` }}>
                <div className="flex items-start gap-2">
                  <AlertCircle size={18} style={{ color: "#D97706", flexShrink: 0 }} />
                  <div>
                    <div className="font-semibold mb-1" style={{ color: "#92400E" }}>
                      Important Notes
                    </div>
                    <div className="text-sm" style={{ color: "#92400E" }}>
                      {appointment.importantNotes}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Previous Proceedings */}
            {appointment.previousProceedings && appointment.previousProceedings.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                  Previous Proceedings
                </h4>
                <div className="space-y-2">
                  {appointment.previousProceedings.map((proceeding, index) => (
                    <div key={index} className="flex items-start gap-2 p-2 rounded border"
                      style={{ borderColor: Colors.lightGray }}>
                      <div className="w-2 h-2 rounded-full mt-2" 
                        style={{ backgroundColor: Colors.deepTeal }}></div>
                      <div>
                        <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                          {proceeding.date} - {proceeding.type}
                        </div>
                        <div className="text-sm" style={{ color: Colors.smokyGray }}>
                          {proceeding.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Your Advocate */}
            {appointment.yourAdvocate && (
              <div className="mb-4 p-3 rounded-lg border" style={{ 
                backgroundColor: Colors.lightTealShade,
                borderColor: Colors.lightTeal
              }}>
                <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepTeal }}>
                  <User size={16} />
                  Your Legal Representative
                </h4>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: Colors.white, border: `2px solid ${Colors.lightTeal}` }}>
                    <span className="font-bold text-lg" style={{ color: Colors.deepTeal }}>
                      {appointment.yourAdvocate.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold" style={{ color: Colors.deepBlue }}>
                      {appointment.yourAdvocate.name}
                    </div>
                    <div className="text-sm" style={{ color: Colors.smokyGray }}>
                      {appointment.yourAdvocate.firm || "Independent Advocate"}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Phone size={12} style={{ color: Colors.deepTeal }} />
                      <span className="text-xs" style={{ color: Colors.smokyGray }}>
                        {appointment.yourAdvocate.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Court Instructions */}
            {appointment.courtInstructions && (
              <div className="mb-4 p-3 rounded-lg border" style={{ 
                backgroundColor: "#F0F9FF",
                borderColor: "#7DD3FC"
              }}>
                <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: "#0369A1" }}>
                  <Scale size={16} />
                  Court Instructions
                </h4>
                <div className="space-y-2">
                  {appointment.courtInstructions.map((instruction, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full mt-2" 
                        style={{ backgroundColor: "#0369A1" }}></div>
                      <div className="text-sm" style={{ color: Colors.deepBlue }}>
                        {instruction}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
          <button className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.deepTeal,
              color: Colors.white
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
            <Eye size={16} />
            View Full Details
          </button>
          
          {appointment.status === "upcoming" && appointment.canReschedule && (
            <button className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
              style={{
                backgroundColor: Colors.white,
                color: Colors.deepTeal,
                border: `1px solid ${Colors.deepTeal}`
              }}
              onMouseOver={e => {
                e.currentTarget.style.backgroundColor = Colors.lightTealShade;
                e.currentTarget.style.borderColor = Colors.skyTeal;
              }}
              onMouseOut={e => {
                e.currentTarget.style.backgroundColor = Colors.white;
                e.currentTarget.style.borderColor = Colors.deepTeal;
              }}>
              <Calendar size={16} />
              Reschedule
            </button>
          )}
          
          <button className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.backgroundColor,
              color: Colors.deepBlue,
              border: `1px solid ${Colors.lightGray}`
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.lightGray}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.backgroundColor}>
            <Printer size={16} />
            Print
          </button>
          
          <button className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.backgroundColor,
              color: Colors.deepBlue,
              border: `1px solid ${Colors.lightGray}`
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.lightGray}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.backgroundColor}>
            <Share2 size={16} />
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Client View Appointments Component
const ViewAppointment = () => {
  const { getCurrentClient } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [caseTypeFilter, setCaseTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
    today: 0,
    thisWeek: 0
  });
  
  const currentClient = getCurrentClient();

  // Fetch client's appointments (only their own)
  useEffect(() => {
    const fetchClientAppointments = async () => {
      try {
        setLoading(true);
        
        // In real implementation, this would be an API call:
        // const response = await fetch(`/api/clients/${currentClient.id}/appointments`);
        // const data = await response.json();
        
        // Mock data for demonstration - ONLY this client's appointments
        const mockAppointments = [
      
          {
            id: 4,
            caseTitle: "Personal Injury Compensation",
            caseReference: "Your Case: CV-2024-00267",
            caseType: "Civil Case - Tort",
            fileNumber: "CV/00267/2024",
            dateFiled: "February 18, 2024",
            appointmentDate: "2024-12-05",
            appointmentTime: "11:00 AM",
            judgeName: "Hon. Judge Hanna Solomon",
            courtroom: "Courtroom 4",
            status: "cancelled",
            yourRole: "Plaintiff",
            opponent: "City Transport Service",
            caseStage: "Cancelled",
            reason: "Out-of-court settlement reached on December 1, 2024",
            canReschedule: false
          },
          {
            id: 5,
            caseTitle: "Land Boundary Dispute",
            caseReference: "Your Case: CV-2024-00456",
            caseType: "Civil Case - Land Dispute",
            fileNumber: "CV/00456/2024",
            dateFiled: "September 12, 2024",
            appointmentDate: "2024-12-25",
            appointmentTime: "01:30 PM",
            duration: "2 hours",
            judgeName: "Hon. Judge Yonas Asrat",
            judgeTitle: "Land Court Judge",
            courtroom: "Courtroom 5 - Land Division",
            status: "upcoming",
            yourRole: "Defendant",
            opponent: "Neighbor Association of Kebele 05",
            caseStage: "Mediation Session",
            hearingType: "Boundary Verification",
            priority: "low",
            canReschedule: true,
            documentsRequired: [
              "Land Certificate",
              "Survey Map from Land Bureau",
              "Historical Photos of Property",
              "Neighborhood Committee Report"
            ]
          },
     
        ];

        // Filter to only show this client's appointments
        const clientAppointments = mockAppointments.filter(app => 
          app.caseReference.includes(currentClient.caseNumber) || 
          app.id <= 6 // For demo purposes
        );

        setAppointments(clientAppointments);
        setFilteredAppointments(clientAppointments);
        
        // Calculate statistics
        const today = new Date().toDateString();
        const thisWeekStart = new Date();
        thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
        
        const stats = {
          total: clientAppointments.length,
          upcoming: clientAppointments.filter(app => app.status === "upcoming").length,
          completed: clientAppointments.filter(app => app.status === "completed").length,
          today: clientAppointments.filter(app => 
            app.status === "upcoming" && 
            new Date(app.appointmentDate).toDateString() === today
          ).length,
          thisWeek: clientAppointments.filter(app => 
            app.status === "upcoming" && 
            new Date(app.appointmentDate) >= thisWeekStart
          ).length
        };
        
        setStats(stats);
        
      } catch (error) {
        console.error("Error fetching appointments:", error);
        // For demo, use empty array on error
        setAppointments([]);
        setFilteredAppointments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClientAppointments();
  }, [currentClient]);

  // Filter appointments
  useEffect(() => {
    let filtered = appointments;

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(app =>
        app.caseTitle.toLowerCase().includes(searchLower) ||
        app.caseReference.toLowerCase().includes(searchLower) ||
        app.judgeName.toLowerCase().includes(searchLower) ||
        app.opponent.toLowerCase().includes(searchLower) ||
        app.courtroom.toLowerCase().includes(searchLower)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(app => app.status === statusFilter);
    }

    // Date filter
    const today = new Date();
    if (dateFilter === "today") {
      const todayString = today.toDateString();
      filtered = filtered.filter(app => 
        new Date(app.appointmentDate).toDateString() === todayString
      );
    } else if (dateFilter === "thisWeek") {
      const weekStart = new Date(today);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      filtered = filtered.filter(app => {
        const appDate = new Date(app.appointmentDate);
        return appDate >= weekStart && appDate <= weekEnd;
      });
    } else if (dateFilter === "nextWeek") {
      const nextWeekStart = new Date(today);
      nextWeekStart.setDate(nextWeekStart.getDate() + (7 - nextWeekStart.getDay()));
      const nextWeekEnd = new Date(nextWeekStart);
      nextWeekEnd.setDate(nextWeekEnd.getDate() + 6);
      filtered = filtered.filter(app => {
        const appDate = new Date(app.appointmentDate);
        return appDate >= nextWeekStart && appDate <= nextWeekEnd;
      });
    } else if (dateFilter === "thisMonth") {
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
      const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      filtered = filtered.filter(app => {
        const appDate = new Date(app.appointmentDate);
        return appDate >= monthStart && appDate <= monthEnd;
      });
    }

    // Case type filter
    if (caseTypeFilter !== "all") {
      filtered = filtered.filter(app => 
        app.caseType.toLowerCase().includes(caseTypeFilter.toLowerCase())
      );
    }

    // Sort by date (upcoming first)
    filtered.sort((a, b) => {
      if (a.status === "upcoming" && b.status !== "upcoming") return -1;
      if (a.status !== "upcoming" && b.status === "upcoming") return 1;
      return new Date(a.appointmentDate) - new Date(b.appointmentDate);
    });

    setFilteredAppointments(filtered);
  }, [searchTerm, statusFilter, dateFilter, caseTypeFilter, appointments]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8"
        style={{ backgroundColor: Colors.backgroundColor }}>
        <div className="text-center max-w-md">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 mb-4" 
            style={{ borderColor: Colors.deepTeal }}></div>
          <h2 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
            Loading Your Appointments
          </h2>
          <p className="mb-4" style={{ color: Colors.smokyGray }}>
            Please wait while we securely fetch your court appointment information...
          </p>
          <div className="flex items-center justify-center gap-2 text-sm" style={{ color: Colors.deepTeal }}>
            <Lock size={14} />
            <span>Secure connection • Private data</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6" style={{ backgroundColor: Colors.backgroundColor }}>
      {/* Header with Client Info */}
      <div className="mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-full" style={{ backgroundColor: Colors.lightTealShade }}>
                <Calendar size={24} style={{ color: Colors.deepTeal }} />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold" style={{ color: Colors.deepBlue }}>
                  My Court Appointments
                </h1>
                <p className="text-base mt-1" style={{ color: Colors.smokyGray }}>
                  View and manage your scheduled court hearings
                </p>
              </div>
            </div>
            
            {/* Client Information Card */}
            <div className="mt-4 bg-white rounded-xl p-4 border inline-flex items-center gap-4"
              style={{ borderColor: Colors.lightGray }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: Colors.lightTealShade, border: `2px solid ${Colors.lightTeal}` }}>
                <User size={24} style={{ color: Colors.deepTeal }} />
              </div>
              <div>
                <div className="font-bold text-lg" style={{ color: Colors.deepBlue }}>
                  {currentClient.name}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="px-2 py-1 rounded-full" 
                    style={{ 
                      backgroundColor: currentClient.role === "Plaintiff" ? Colors.lightTealShade : "#F0F9FF",
                      color: currentClient.role === "Plaintiff" ? Colors.deepTeal : "#0369A1"
                    }}>
                    {currentClient.role}
                  </span>
                  <span style={{ color: Colors.smokyGray }}>•</span>
                  <span style={{ color: Colors.smokyGray }}>Case: {currentClient.caseNumber}</span>
                  <span style={{ color: Colors.smokyGray }}>•</span>
                  <span style={{ color: Colors.smokyGray }}>ID: {currentClient.id}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl p-4 border text-center"
              style={{ borderColor: Colors.lightGray }}>
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                {stats.total}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                Total Cases
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 border text-center"
              style={{ borderColor: Colors.lightGray }}>
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: Colors.skyTeal }}>
                {stats.upcoming}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                Upcoming
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 border text-center"
              style={{ borderColor: Colors.lightGray }}>
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: "#0369A1" }}>
                {stats.today}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                Today
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 border text-center"
              style={{ borderColor: Colors.lightGray }}>
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: Colors.deepBlue }}>
                {stats.thisWeek}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                This Week
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="flex items-start gap-3 p-3 rounded-lg mb-4"
          style={{ backgroundColor: Colors.lightTealShade, border: `1px solid ${Colors.lightTeal}` }}>
          <Shield size={20} style={{ color: Colors.deepTeal, flexShrink: 0 }} />
          <div className="flex-1">
            <p className="font-medium text-sm" style={{ color: Colors.deepTeal }}>
              Privacy Protected
            </p>
            <p className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
              You are viewing only your appointments. Other clients' information is protected and cannot be accessed.
              All data is encrypted and securely stored.
            </p>
          </div>
          <Lock size={16} style={{ color: Colors.deepTeal, flexShrink: 0 }} />
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6 border" 
        style={{ borderColor: Colors.lightGray }}>
        <div className="flex flex-col gap-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" 
              size={20} style={{ color: Colors.mediumGray }} />
            <input
              type="text"
              placeholder="Search your appointments by case title, judge, opponent, or courtroom..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-base"
              style={{
                backgroundColor: Colors.backgroundColor,
                borderColor: Colors.lightGray,
                color: Colors.deepBlue,
                focusRingColor: Colors.deepTeal
              }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                <div className="flex items-center gap-2">
                  <Bell size={16} />
                  Status
                </div>
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-30 appearance-none"
                style={{
                  backgroundColor: Colors.white,
                  borderColor: Colors.lightGray,
                  color: Colors.deepBlue
                }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="rescheduled">Rescheduled</option>
                <option value="postponed">Postponed</option>
              </select>
            </div>

            {/* Date Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  Date Range
                </div>
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-30 appearance-none"
                style={{
                  backgroundColor: Colors.white,
                  borderColor: Colors.lightGray,
                  color: Colors.deepBlue
                }}
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              >
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="thisWeek">This Week</option>
                <option value="nextWeek">Next Week</option>
                <option value="thisMonth">This Month</option>
              </select>
            </div>

            {/* Case Type Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                <div className="flex items-center gap-2">
                  <Scale size={16} />
                  Case Type
                </div>
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-30 appearance-none"
                style={{
                  backgroundColor: Colors.white,
                  borderColor: Colors.lightGray,
                  color: Colors.deepBlue
                }}
                value={caseTypeFilter}
                onChange={(e) => setCaseTypeFilter(e.target.value)}
              >
                <option value="all">All Case Types</option>
                <option value="civil">Civil Cases</option>
                <option value="criminal">Criminal Cases</option>
                <option value="family">Family Cases</option>
                <option value="commercial">Commercial Cases</option>
                <option value="labor">Labor Cases</option>
                <option value="land">Land Cases</option>
              </select>
            </div>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                statusFilter === "upcoming" && dateFilter === "today" ? '' : 'opacity-70'
              }`}
              style={{
                backgroundColor: statusFilter === "upcoming" && dateFilter === "today" ? 
                  Colors.lightTealShade : Colors.backgroundColor,
                color: statusFilter === "upcoming" && dateFilter === "today" ? 
                  Colors.deepTeal : Colors.smokyGray,
                border: `1px solid ${statusFilter === "upcoming" && dateFilter === "today" ? 
                  Colors.lightTeal : Colors.lightGray}`
              }}
              onClick={() => {
                setStatusFilter("upcoming");
                setDateFilter("today");
              }}
            >
              <AlertCircle size={14} />
              Today's Hearings
            </button>
            
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                statusFilter === "upcoming" && dateFilter === "thisWeek" ? '' : 'opacity-70'
              }`}
              style={{
                backgroundColor: statusFilter === "upcoming" && dateFilter === "thisWeek" ? 
                  Colors.lightTealShade : Colors.backgroundColor,
                color: statusFilter === "upcoming" && dateFilter === "thisWeek" ? 
                  Colors.deepTeal : Colors.smokyGray,
                border: `1px solid ${statusFilter === "upcoming" && dateFilter === "thisWeek" ? 
                  Colors.lightTeal : Colors.lightGray}`
              }}
              onClick={() => {
                setStatusFilter("upcoming");
                setDateFilter("thisWeek");
              }}
            >
              <Calendar size={14} />
              This Week
            </button>
            
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                statusFilter === "completed" ? '' : 'opacity-70'
              }`}
              style={{
                backgroundColor: statusFilter === "completed" ? 
                  "#F0F9FF" : Colors.backgroundColor,
                color: statusFilter === "completed" ? 
                  "#0369A1" : Colors.smokyGray,
                border: `1px solid ${statusFilter === "completed" ? 
                  "#7DD3FC" : Colors.lightGray}`
              }}
              onClick={() => setStatusFilter("completed")}
            >
              <CheckCircle size={14} />
              Completed Cases
            </button>
            
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              style={{
                backgroundColor: Colors.backgroundColor,
                color: Colors.deepBlue,
                border: `1px solid ${Colors.lightGray}`
              }}
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setDateFilter("all");
                setCaseTypeFilter("all");
              }}
            >
              <Filter size={14} />
              Clear All Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold" style={{ color: Colors.deepBlue }}>
            {filteredAppointments.length} Appointment{filteredAppointments.length !== 1 ? 's' : ''} Found
          </h2>
          <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
            Showing only your appointments {searchTerm ? `matching "${searchTerm}"` : ''}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.white,
              color: Colors.deepTeal,
              border: `1px solid ${Colors.deepTeal}`
            }}
            onMouseOver={e => {
              e.currentTarget.style.backgroundColor = Colors.lightTealShade;
              e.currentTarget.style.borderColor = Colors.skyTeal;
            }}
            onMouseOut={e => {
              e.currentTarget.style.backgroundColor = Colors.white;
              e.currentTarget.style.borderColor = Colors.deepTeal;
            }}>
            <Download size={18} />
            Export List
          </button>
          
          <button className="px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.deepTeal,
              color: Colors.white
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
            <Printer size={18} />
            Print Schedule
          </button>
        </div>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length > 0 ? (
        <div className="space-y-6">
          {filteredAppointments.map((appointment) => (
            <AppointmentCard 
              key={appointment.id} 
              appointment={appointment} 
              currentClient={currentClient}
            />
          ))}
        </div>
      ) : (
        /* No Appointments Found */
        <div className="bg-white rounded-xl border p-8 md:p-12 text-center"
          style={{ borderColor: Colors.lightGray }}>
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: Colors.backgroundColor }}>
              <Calendar size={32} style={{ color: Colors.lightGray }} />
            </div>
            
            <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
              No Appointments Found
            </h3>
            
            <p className="mb-6" style={{ color: Colors.smokyGray }}>
              {searchTerm || statusFilter !== "all" || dateFilter !== "all" || caseTypeFilter !== "all"
                ? "No appointments match your current filters. Try adjusting your search criteria."
                : "You don't have any court appointments scheduled at this time."}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {(searchTerm || statusFilter !== "all" || dateFilter !== "all" || caseTypeFilter !== "all") && (
                <button
                  className="px-6 py-3 rounded-lg font-medium transition-colors"
                  style={{
                    backgroundColor: Colors.deepTeal,
                    color: Colors.white
                  }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                    setDateFilter("all");
                    setCaseTypeFilter("all");
                  }}
                >
                  Clear All Filters
                </button>
              )}
              
              <button
                className="px-6 py-3 rounded-lg font-medium transition-colors"
                style={{
                  backgroundColor: Colors.white,
                  color: Colors.deepTeal,
                  border: `1px solid ${Colors.deepTeal}`
                }}
                onMouseOver={e => {
                  e.currentTarget.style.backgroundColor = Colors.lightTealShade;
                  e.currentTarget.style.borderColor = Colors.skyTeal;
                }}
                onMouseOut={e => {
                  e.currentTarget.style.backgroundColor = Colors.white;
                  e.currentTarget.style.borderColor = Colors.deepTeal;
                }}
              >
                <div className="flex items-center gap-2">
                  <HelpCircle size={18} />
                  Contact Court Clerk
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ViewAppointment;