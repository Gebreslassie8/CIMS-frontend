import React, { useState, useEffect } from "react";
import { 
  FiCalendar, 
  FiClock, 
  FiChevronLeft, 
  FiChevronRight,
  FiSearch,
  FiPhone,
  FiMail,
  FiMapPin
} from "react-icons/fi";
import { FaUserCircle, FaRegCalendarAlt } from "react-icons/fa";

const ViewAppointmentDates = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Mock data - replace with API call in production
  useEffect(() => {
    // Simulate API call
    const mockAppointments = [
      {
        id: 1,
        clientName: "John Doe",
        caseNumber: "CR-2023-001",
        appointmentTime: "09:00 AM",
        duration: 30,
        type: "Initial Consultation",
        contact: "555-0101",
        email: "john.doe@example.com",
        location: "Courtroom 101",
        notes: "Bring all case documents",
        status: "Confirmed"
      },
      {
        id: 2,
        clientName: "Jane Smith",
        caseNumber: "CV-2023-045",
        appointmentTime: "11:30 AM",
        duration: 45,
        type: "Case Review",
        contact: "555-0202",
        email: "jane.smith@example.com",
        location: "Conference Room B",
        notes: "Discuss settlement options",
        status: "Confirmed"
      },
      {
        id: 3,
        clientName: "Robert Johnson",
        caseNumber: "FA-2023-012",
        appointmentTime: "02:15 PM",
        duration: 60,
        type: "Mediation Session",
        contact: "555-0303",
        email: "robert.j@example.com",
        location: "Mediation Room 3",
        notes: "Both parties attending",
        status: "Pending"
      }
    ];
    setAppointments(mockAppointments);
  }, []);

  // Navigate to previous day
  const prevDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    setCurrentDate(newDate);
  };

  // Navigate to next day
  const nextDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    setCurrentDate(newDate);
  };

  // Filter appointments based on search term
  const filteredAppointments = appointments.filter(appointment => 
    appointment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.caseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header with date navigation */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
          <FaRegCalendarAlt className="inline mr-2 text-blue-600" />
          Court Appointments
        </h1>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-white rounded-lg shadow-sm p-2">
            <button 
              onClick={prevDay}
              className="p-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <FiChevronLeft size={20} />
            </button>
            
            <div className="mx-4 text-center">
              <h2 className="font-semibold text-gray-800">
                {formatDate(currentDate)}
              </h2>
            </div>
            
            <button 
              onClick={nextDay}
              className="p-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by client name or case number..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointments list */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="font-medium text-gray-700">
                Scheduled Appointments ({filteredAppointments.length})
              </h3>
            </div>
            
            {filteredAppointments.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {filteredAppointments.map(appointment => (
                  <li 
                    key={appointment.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedAppointment?.id === appointment.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedAppointment(appointment)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {appointment.clientName}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {appointment.caseNumber} • {appointment.type}
                        </p>
                      </div>
                      <div className="flex items-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500">
                      <FiClock className="mr-1" />
                      {appointment.appointmentTime} ({appointment.duration} mins)
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <p>No appointments found for this date.</p>
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Appointment details */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-4">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="font-medium text-gray-700">
                Appointment Details
              </h3>
            </div>
            
            {selectedAppointment ? (
              <div className="p-4">
                <div className="flex items-center mb-4">
                  <FaUserCircle className="text-4xl text-gray-400 mr-3" />
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {selectedAppointment.clientName}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Case: {selectedAppointment.caseNumber}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Time & Location
                    </h5>
                    <div className="flex items-center text-sm text-gray-700 mb-1">
                      <FiCalendar className="mr-2 text-gray-400" />
                      {formatDate(currentDate)} at {selectedAppointment.appointmentTime}
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <FiMapPin className="mr-2 text-gray-400" />
                      {selectedAppointment.location}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Contact Information
                    </h5>
                    <div className="flex items-center text-sm text-gray-700 mb-1">
                      <FiPhone className="mr-2 text-gray-400" />
                      {selectedAppointment.contact}
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <FiMail className="mr-2 text-gray-400" />
                      {selectedAppointment.email}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Appointment Type
                    </h5>
                    <p className="text-sm text-gray-700">
                      {selectedAppointment.type}
                    </p>
                  </div>
                  
                  <div>
                    <h5 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Notes
                    </h5>
                    <p className="text-sm text-gray-700">
                      {selectedAppointment.notes || "No notes available"}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
                      Reschedule Appointment
                    </button>
                    <button className="w-full mt-2 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg transition-colors">
                      Cancel Appointment
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <p>Select an appointment to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAppointmentDates;