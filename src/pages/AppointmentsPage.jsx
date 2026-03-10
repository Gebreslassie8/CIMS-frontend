// AppointmentsPage.jsx
import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const appointments = [
  { 
    id: 1,
    name: "Amanuel T.", 
    caseNumber: "CIV-1234", 
    time: "June 3, 2025 - 10:00 AM",
    status: "scheduled",
    type: "Initial Consultation",
    location: "Room 4B",
    attorney: "Sarah Johnson, Esq."
  },
  { 
    id: 2,
    name: "Selam K.", 
    caseNumber: "CRM-5678", 
    time: "June 5, 2025 - 1:30 PM",
    status: "scheduled",
    type: "Case Review",
    location: "Room 2A",
    attorney: "Michael Chen, Esq."
  },
  { 
    id: 3,
    name: "Michael H.", 
    caseNumber: "FAM-9012", 
    time: "June 10, 2025 - 9:00 AM",
    status: "completed",
    type: "Mediation Session",
    location: "Conference Room C",
    attorney: "David Wilson, Esq."
  },
];

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-gray-100 text-gray-800",
};

const AppointmentsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCard, setExpandedCard] = useState(null);

  const filteredAppointments = appointments.filter(appt => 
    appt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appt.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appt.attorney.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-10 max-w-6xl">
        {/* Page Header */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Public Court Appointments</h1>
          <p className="text-gray-600 max-w-3xl mx-auto md:mx-0">
            View scheduled court appointments and hearings. All times are displayed in your local timezone.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by name, case number, or attorney..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors whitespace-nowrap shadow-sm">
              Search Appointments
            </button>
          </div>
        </div>

        {/* Appointments List */}
        <div className="bg-white shadow rounded-lg overflow-hidden mb-10">
          {/* Table Header (Desktop) */}
          <div className="grid grid-cols-12 bg-gray-100 p-4 font-medium text-gray-700 hidden sm:grid">
            <div className="col-span-3">Name</div>
            <div className="col-span-2">Case Number</div>
            <div className="col-span-2">Time</div>
            <div className="col-span-3">Attorney</div>
            <div className="col-span-2">Status</div>
          </div>

          {/* Appointments */}
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appt) => (
              <div 
                key={appt.id} 
                className="border-t border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => toggleExpand(appt.id)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 p-4 items-center">
                  <div className="col-span-3 font-medium mb-2 sm:mb-0">{appt.name}</div>
                  <div className="col-span-2 text-gray-600 mb-2 sm:mb-0">{appt.caseNumber}</div>
                  <div className="col-span-2 text-gray-600 mb-2 sm:mb-0">{appt.time}</div>
                  <div className="col-span-3 text-gray-600 mb-2 sm:mb-0">{appt.attorney}</div>
                  <div className="col-span-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColors[appt.status]}`}>
                      {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedCard === appt.id && (
                  <div className="bg-blue-50 p-6 border-t border-blue-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-800">Appointment Details</h4>
                        <p className="text-gray-700"><span className="font-medium">Type:</span> {appt.type}</p>
                        <p className="text-gray-700"><span className="font-medium">Location:</span> {appt.location}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-800">Requirements</h4>
                        <p className="text-gray-700">• Valid photo ID</p>
                        <p className="text-gray-700">• Case documents</p>
                        <p className="text-gray-700">• Mask (if required)</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-800">Directions</h4>
                        <p className="text-gray-700">Check in at Room 101 15 minutes before your appointment.</p>
                        <p className="text-gray-700">Parking available in the courthouse garage.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-700">No appointments found</h3>
              <p className="mt-1 text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}
        </div>

        {/* Need Help Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 md:p-8 lg:flex lg:items-center lg:justify-between">
            <div className="lg:flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Need Assistance?</h3>
              <p className="text-gray-600 max-w-3xl mb-4 lg:mb-0">
                Our court staff is ready to help with any questions about appointments, scheduling, 
                or procedures. Contact us through any of these methods:
              </p>
            </div>
            
            <div className="space-y-3 sm:space-y-0 sm:flex sm:space-x-4 lg:space-x-6">
              <a 
                href="tel:5551234567" 
                className="inline-flex items-center px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-xs hover:bg-blue-50 transition-colors"
              >
                <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="text-xs font-medium text-gray-500">Phone Support</p>
                  <p className="font-semibold text-gray-800">(555) 123-4567</p>
                </div>
              </a>
              
              <a 
                href="mailto:clerk@courtexample.gov" 
                className="inline-flex items-center px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-xs hover:bg-blue-50 transition-colors"
              >
                <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-xs font-medium text-gray-500">Email Support</p>
                  <p className="font-semibold text-gray-800">clerk@courtexample.gov</p>
                </div>
              </a>
            </div>
          </div>
          
          <div className="px-6 py-4 bg-blue-100/50 border-t border-blue-200/50">
            <div className="flex items-center justify-center md:justify-start">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Office Hours:</span> Monday-Friday, 8:30 AM - 4:30 PM
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AppointmentsPage;