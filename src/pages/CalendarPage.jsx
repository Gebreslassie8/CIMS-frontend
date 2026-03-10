import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const CalendarPage = () => {
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'calendar'
  const [selectedDate, setSelectedDate] = useState(null);

  const courtEvents = [
    { 
      id: 1,
      date: "2025-06-01", 
      event: "Civil Case - 01234", 
      caseNumber: "CIV-2025-01234",
      judge: "Judge Alemu",
      type: "Hearing",
      location: "Courtroom 3A",
      time: "09:30 AM",
      status: "scheduled"
    },
    { 
      id: 2,
      date: "2025-06-03", 
      event: "Criminal Case - 56789", 
      caseNumber: "CRM-2025-56789",
      judge: "Judge Hana",
      type: "Trial",
      location: "Courtroom 1B",
      time: "01:15 PM",
      status: "confirmed"
    },
    { 
      id: 3,
      date: "2025-06-05", 
      event: "Preliminary Hearing", 
      caseNumber: "FAM-2025-00321",
      judge: "Judge Lema",
      type: "Hearing",
      location: "Chambers",
      time: "10:00 AM",
      status: "postponed"
    },
    { 
      id: 4,
      date: "2025-06-08", 
      event: "Sentencing", 
      caseNumber: "CRM-2025-04567",
      judge: "Judge Alemu",
      type: "Sentencing",
      location: "Courtroom 2C",
      time: "11:00 AM",
      status: "confirmed"
    },
    { 
      id: 5,
      date: "2025-06-12", 
      event: "Motion Hearing", 
      caseNumber: "CIV-2025-07890",
      judge: "Judge Hana",
      type: "Hearing",
      location: "Courtroom 3A",
      time: "02:30 PM",
      status: "scheduled"
    },
  ];

  const statusColors = {
    scheduled: "bg-blue-100 text-blue-800",
    confirmed: "bg-green-100 text-green-800",
    postponed: "bg-yellow-100 text-yellow-800",
    cancelled: "bg-red-100 text-red-800",
  };

  // Generate calendar days for the current month
  const generateCalendarDays = () => {
    const currentDate = new Date("2025-06-01"); // June 2025 for demo
    const daysInMonth = new Date(2025, 6, 0).getDate();
    const days = [];
    
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `2025-06-${i.toString().padStart(2, '0')}`;
      const dayEvents = courtEvents.filter(e => e.date === dateStr);
      days.push({
        date: i,
        dateStr,
        hasEvents: dayEvents.length > 0
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Court Calendar</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode("list")}
              className={`px-4 py-2 rounded-md ${viewMode === "list" ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              List View
            </button>
            <button
              onClick={() => setViewMode("calendar")}
              className={`px-4 py-2 rounded-md ${viewMode === "calendar" ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              Calendar View
            </button>
          </div>
        </div>

        {viewMode === "list" ? (
          <div className="space-y-4">
            {courtEvents.map((event) => (
              <div 
                key={event.id} 
                className="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedDate(event.dateStr)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center mb-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium mr-2 ${statusColors[event.status]}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </span>
                      <span className="text-sm text-gray-500">{event.date}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{event.event}</h3>
                    <p className="text-gray-600">{event.caseNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-800 font-medium">{event.time}</p>
                    <p className="text-sm text-gray-500">{event.location}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
                  <p className="text-sm text-gray-600">Judge: {event.judge}</p>
                  <p className="text-sm text-gray-600">{event.type}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-7 bg-gray-100 border-b border-gray-200">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-3 text-center font-medium text-gray-700">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {calendarDays.map((day) => {
                const dayEvents = courtEvents.filter(e => e.date === day.dateStr);
                return (
                  <div 
                    key={day.date}
                    className={`min-h-32 p-2 border border-gray-100 ${day.hasEvents ? 'bg-blue-50' : ''} ${selectedDate === day.dateStr ? 'ring-2 ring-blue-500' : ''}`}
                    onClick={() => setSelectedDate(day.dateStr)}
                  >
                    <div className="text-right font-medium">{day.date}</div>
                    {dayEvents.length > 0 && (
                      <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 2).map(event => (
                          <div 
                            key={event.id}
                            className="text-xs p-1 bg-white rounded shadow-xs truncate"
                            title={`${event.time}: ${event.event}`}
                          >
                            {event.time}: {event.event}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-blue-600">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {selectedDate && (
          <div className="mt-8 bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Events on {selectedDate}
              </h2>
              <button 
                onClick={() => setSelectedDate(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              {courtEvents
                .filter(event => event.date === selectedDate)
                .map(event => (
                  <div key={event.id} className="border-b border-gray-100 pb-4 last:border-0">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-medium text-gray-800">{event.event}</h3>
                        <p className="text-sm text-gray-600">{event.caseNumber}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[event.status]}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Time</p>
                        <p className="font-medium">{event.time}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Location</p>
                        <p className="font-medium">{event.location}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Judge</p>
                        <p className="font-medium">{event.judge}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Type</p>
                        <p className="font-medium">{event.type}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="mt-8 bg-blue-50 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Calendar Legend</h2>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-blue-100 mr-2 border border-blue-300"></span>
              <span className="text-sm">Scheduled</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-green-100 mr-2 border border-green-300"></span>
              <span className="text-sm">Confirmed</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-yellow-100 mr-2 border border-yellow-300"></span>
              <span className="text-sm">Postponed</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-red-100 mr-2 border border-red-300"></span>
              <span className="text-sm">Cancelled</span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="font-medium text-gray-800 mb-3">Upcoming Important Dates</h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span>Court Holiday</span>
                <span className="text-sm text-gray-500">June 19, 2025</span>
              </li>
              <li className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span>Judges' Conference</span>
                <span className="text-sm text-gray-500">June 25-26, 2025</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Quarterly Filing Deadline</span>
                <span className="text-sm text-gray-500">June 30, 2025</span>
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="font-medium text-gray-800 mb-3">Need Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Contact the court clerk's office for calendar-related inquiries.
            </p>
            <div className="flex space-x-3">
              <a href="tel:5551234567" className="flex items-center text-blue-600 text-sm">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (555) 123-4567
              </a>
              <a href="mailto:calendar@courtexample.gov" className="flex items-center text-blue-600 text-sm">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Clerk
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CalendarPage;