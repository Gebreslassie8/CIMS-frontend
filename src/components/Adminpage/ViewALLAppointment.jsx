import React, { useState } from 'react';
import Colors from "../../stayles/Colors";

const ViewAllAppointments = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      appointmentId: "APT-001",
      caseNumber: "CR-2024-001",
      clientName: "Alemayehu Kebede",
      caseType: "Criminal",
      appointmentDate: "2024-01-15",
      appointmentTime: "09:00 AM",
      judge: "Judge Solomon",
      courtRoom: "Room 101",
      purpose: "Initial Hearing",
      status: "Scheduled",
      notes: "Bring all supporting documents"
    },
    {
      id: 2,
      appointmentId: "APT-002",
      caseNumber: "CV-2024-015",
      clientName: "Mekdes Abebe",
      caseType: "Civil",
      appointmentDate: "2024-01-16",
      appointmentTime: "10:30 AM",
      judge: "Judge Alemayehu",
      courtRoom: "Room 205",
      purpose: "Case Review",
      status: "Confirmed",
      notes: "Witness testimony scheduled"
    },
    {
      id: 3,
      appointmentId: "APT-003",
      caseNumber: "FM-2024-008",
      clientName: "Tesfaye Girma",
      caseType: "Family",
      appointmentDate: "2024-01-17",
      appointmentTime: "02:00 PM",
      judge: "Judge Samuel",
      courtRoom: "Room 103",
      purpose: "Mediation Session",
      status: "Completed",
      notes: "Parties reached agreement"
    },
    {
      id: 4,
      appointmentId: "APT-004",
      caseNumber: "CR-2024-005",
      clientName: "Birhanu Assefa",
      caseType: "Criminal",
      appointmentDate: "2024-01-18",
      appointmentTime: "11:00 AM",
      judge: "Judge Solomon",
      courtRoom: "Room 101",
      purpose: "Bail Hearing",
      status: "Pending",
      notes: "Prosecution evidence review"
    },
    {
      id: 5,
      appointmentId: "APT-005",
      caseNumber: "CV-2024-020",
      clientName: "Kebede Tesfaye",
      caseType: "Civil",
      appointmentDate: "2024-01-19",
      appointmentTime: "03:00 PM",
      judge: "Judge Alemayehu",
      courtRoom: "Room 205",
      purpose: "Hearing",
      status: "Scheduled",
      notes: "Property dispute case"
    },
    {
      id: 6,
      appointmentId: "APT-006",
      caseNumber: "FM-2024-012",
      clientName: "Aregash Teshome",
      caseType: "Family",
      appointmentDate: "2024-01-20",
      appointmentTime: "10:00 AM",
      judge: "Judge Samuel",
      courtRoom: "Room 103",
      purpose: "Child Custody Hearing",
      status: "Confirmed",
      notes: "Both parties present with lawyers"
    }
  ]);

  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingAppointment, setViewingAppointment] = useState(null);

  // Filter appointments
  const filteredAppointments = appointments.filter(appointment => {
    if (filter === 'All') return true;
    if (filter === 'Scheduled') return appointment.status === 'Scheduled';
    if (filter === 'Confirmed') return appointment.status === 'Confirmed';
    if (filter === 'Completed') return appointment.status === 'Completed';
    if (filter === 'Pending') return appointment.status === 'Pending';
    return true;
  }).filter(appointment => 
    appointment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.judge.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.appointmentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Scheduled': return Colors.deepAqua;
      case 'Confirmed': return Colors.lightTeal;
      case 'Completed': return Colors.deepBlueShade;
      case 'Pending': return Colors.skyTeal;
      case 'Cancelled': return Colors.red;
      default: return Colors.gray;
    }
  };

  // Get case type color
  const getCaseTypeColor = (type) => {
    switch(type.toLowerCase()) {
      case 'criminal': return Colors.red;
      case 'civil': return Colors.deepTeal;
      case 'family': return Colors.skyTeal;
      default: return Colors.deepBlue;
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
            Administrator - View Appointments
          </h1>
          <p className="text-lg" style={{ color: Colors.smokyGray }}>
            Monitor all court appointments and schedules
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Total Appointments</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{appointments.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepAqua}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Scheduled</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
              {appointments.filter(a => a.status === 'Scheduled').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.lightTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Confirmed</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
              {appointments.filter(a => a.status === 'Confirmed').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepBlueShade}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Completed</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
              {appointments.filter(a => a.status === 'Completed').length}
            </p>
          </div>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search appointments by client, case, judge, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: Colors.lightGray,
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue
                  }}
                />
                <svg 
                  className="absolute left-3 top-3.5 h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{ color: Colors.gray }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>Filter:</span>
              <div className="flex gap-2">
                {['All', 'Scheduled', 'Confirmed', 'Completed', 'Pending'].map((filterType) => (
                  <button
                    key={filterType}
                    onClick={() => setFilter(filterType)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      filter === filterType ? 'text-white' : Colors.deepBlue
                    }`}
                    style={{
                      backgroundColor: filter === filterType ? Colors.deepTeal : Colors.white,
                      color: filter === filterType ? Colors.white : Colors.deepBlue,
                      border: filter === filterType ? 'none' : `1px solid ${Colors.deepBlueShade}`
                    }}
                  >
                    {filterType}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Today's Appointments */}
          <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: Colors.lightTealShade, border: `1px solid ${Colors.lightTeal}` }}>
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span className="font-medium" style={{ color: Colors.deepBlue }}>Today's Appointments:</span>
              <span className="font-bold" style={{ color: Colors.deepTeal }}>
                {appointments.filter(a => a.appointmentDate === new Date().toISOString().split('T')[0]).length}
              </span>
            </div>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ backgroundColor: Colors.lightGray }}>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Appointment ID</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Client Information</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Case Details</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Schedule</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Status</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr key={appointment.id} className="border-b hover:bg-gray-50 transition-colors duration-150" style={{ borderColor: Colors.lightGray }}>
                    <td className="p-4">
                      <div className="font-bold" style={{ color: Colors.deepTeal }}>{appointment.appointmentId}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>{appointment.caseNumber}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>{appointment.clientName}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span 
                          className="px-2 py-1 text-xs rounded-full font-medium"
                          style={{ 
                            backgroundColor: `${getCaseTypeColor(appointment.caseType)}20`,
                            color: getCaseTypeColor(appointment.caseType)
                          }}
                        >
                          {appointment.caseType}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>{appointment.purpose}</div>
                      <div className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
                        <span className="font-medium">Judge:</span> {appointment.judge}
                      </div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>
                        <span className="font-medium">Room:</span> {appointment.courtRoom}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>{formatDate(appointment.appointmentDate)}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>{appointment.appointmentTime}</div>
                    </td>
                    <td className="p-4">
                      <span 
                        className="inline-block px-3 py-1.5 rounded-full text-sm font-semibold"
                        style={{ 
                          backgroundColor: `${getStatusColor(appointment.status)}20`,
                          color: getStatusColor(appointment.status)
                        }}
                      >
                        {appointment.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => setViewingAppointment(appointment)}
                        className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.deepTeal,
                          color: Colors.white
                        }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Empty State */}
            {filteredAppointments.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                  No appointments found
                </h3>
                <p style={{ color: Colors.smokyGray }}>
                  {searchTerm ? 'Try a different search term' : 'No appointments scheduled in the system'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* View Appointment Modal */}
      {viewingAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                  Appointment Details
                </h2>
                <button
                  onClick={() => setViewingAppointment(null)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  style={{ color: Colors.smokyGray }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Appointment Header */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${Colors.deepAqua}` }}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                        {viewingAppointment.appointmentId}
                      </h3>
                      <p className="text-gray-600">Case Number: {viewingAppointment.caseNumber}</p>
                    </div>
                    <span 
                      className="px-3 py-1 rounded-full text-sm font-semibold"
                      style={{ 
                        backgroundColor: `${getStatusColor(viewingAppointment.status)}20`,
                        color: getStatusColor(viewingAppointment.status)
                      }}
                    >
                      {viewingAppointment.status}
                    </span>
                  </div>
                </div>

                {/* Appointment Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem 
                    label="Client Name" 
                    value={viewingAppointment.clientName}
                    icon="user"
                  />
                  <DetailItem 
                    label="Case Type" 
                    value={viewingAppointment.caseType}
                    icon="folder"
                  />
                  <DetailItem 
                    label="Appointment Date" 
                    value={formatDate(viewingAppointment.appointmentDate)}
                    icon="calendar"
                  />
                  <DetailItem 
                    label="Appointment Time" 
                    value={viewingAppointment.appointmentTime}
                    icon="clock"
                  />
                  <DetailItem 
                    label="Presiding Judge" 
                    value={viewingAppointment.judge}
                    icon="scale"
                  />
                  <DetailItem 
                    label="Court Room" 
                    value={viewingAppointment.courtRoom}
                    icon="location"
                  />
                  <DetailItem 
                    label="Purpose" 
                    value={viewingAppointment.purpose}
                    icon="document"
                  />
                  <DetailItem 
                    label="Appointment ID" 
                    value={viewingAppointment.appointmentId}
                    icon="id"
                  />
                </div>

                {/* Notes Section */}
                <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                    Notes & Instructions
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600">{viewingAppointment.notes}</p>
                  </div>
                </div>

                {/* Admin Actions */}
                <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                    Administrative Actions
                  </h4>
                  <div className="flex gap-3">
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: Colors.white,
                        color: Colors.deepTeal,
                        border: `1px solid ${Colors.deepTeal}`
                      }}
                    >
                      Print Appointment
                    </button>
                    <button
                      onClick={() => alert('Email sent to client')}
                      className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: Colors.deepAqua,
                        color: Colors.white
                      }}
                    >
                      Send Reminder
                    </button>
                    <button
                      onClick={() => alert('Appointment updated in system')}
                      className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: Colors.deepTeal,
                        color: Colors.white
                      }}
                    >
                      Update Status
                    </button>
                  </div>
                </div>

                {/* Close Button */}
                <div className="flex justify-end pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <button
                    onClick={() => setViewingAppointment(null)}
                    className="px-6 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.deepBlueShade}`
                    }}
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for detail items
const DetailItem = ({ label, value, icon }) => {
  const getIcon = (iconName) => {
    const iconStyle = { color: Colors.deepTeal };
    
    switch(iconName) {
      case 'user':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
          </svg>
        );
      case 'calendar':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
        );
      case 'clock':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      case 'scale':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        );
      case 'location':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        );
      case 'document':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
          </svg>
        );
      case 'id':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-start gap-3">
      <div className="mt-1">{getIcon(icon)}</div>
      <div className="flex-1">
        <p className="text-sm font-medium mb-1" style={{ color: Colors.gray }}>{label}</p>
        <p className="font-medium" style={{ color: Colors.deepBlue }}>{value}</p>
      </div>
    </div>
  );
};

export default ViewAllAppointments;