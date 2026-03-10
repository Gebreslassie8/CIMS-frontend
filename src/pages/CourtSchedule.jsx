import React, { useState, useEffect } from 'react';
import { 
  FaCalendarDay, 
  FaClock, 
  FaMapMarkerAlt, 
  FaChevronLeft, 
  FaChevronRight,
  FaGavel
} from 'react-icons/fa';
import Navbar from './Navbar';
import Footer from './Footer';

const CourtSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('daily');

  // Format date as YYYY-MM-DD
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  // Mock data - completely fixed syntax
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const mockSchedule = [
      {
        id: 1,
        date: formatDate(new Date()),
        time: "09:00",
        caseNumber: "CR-2023-0456",
        title: "State vs. Anderson",
        type: "Criminal",
        courtroom: "Courtroom 3",
        judge: "Hon. Sarah Williams",
        status: "Scheduled"
      },
      {
        id: 2,
        date: formatDate(new Date()),
        time: "10:30",
        caseNumber: "CV-2023-0789",
        title: "Smith vs. Johnson Properties",
        type: "Civil",
        courtroom: "Courtroom 1",
        judge: "Hon. Michael Brown",
        status: "Scheduled"
      },
      {
        id: 3,
        date: formatDate(tomorrow),
        time: "11:00",
        caseNumber: "FL-2023-0123",
        title: "In re: Martinez Family",
        type: "Family",
        courtroom: "Courtroom 2",
        judge: "Hon. Elizabeth Taylor",
        status: "Scheduled"
      },
      {
        id: 4,
        date: formatDate(tomorrow),
        time: "14:00",
        caseNumber: "CR-2023-0890",
        title: "State vs. Thompson",
        type: "Criminal",
        courtroom: "Courtroom 3",
        judge: "Hon. Robert Chen",
        status: "Scheduled"
      }
    ];

    setTimeout(() => {
      setSchedule(mockSchedule);
      setLoading(false);
    }, 1000);
  }, []);

  const getFilteredSchedule = () => {
    if (activeTab === 'daily') {
      return schedule.filter(item => item.date === formatDate(currentDate));
    } else {
      const nextWeek = new Date(currentDate);
      nextWeek.setDate(nextWeek.getDate() + 7);
      return schedule.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= currentDate && itemDate <= nextWeek;
      });
    }
  };

  const changeDate = (days) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const filteredSchedule = getFilteredSchedule();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />      
      <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Court Schedule</h2>
      
      <div className="bg-blue-50 p-4 rounded-lg mb-8">
        <p className="text-blue-800 text-center">
          <FaCalendarDay className="inline mr-2" />
          Note: This schedule shows public hearings only. Some cases may be rescheduled without notice.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => changeDate(-1)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <FaChevronLeft />
          </button>
          
          <h3 className="text-xl font-semibold text-gray-800">
            {activeTab === 'daily' 
              ? currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
              : `${currentDate.toLocaleDateString()} - ${new Date(currentDate.getTime() + 6 * 24 * 60 * 60 * 1000).toLocaleDateString()}`
            }
          </h3>
          
          <button 
            onClick={() => changeDate(1)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <FaChevronRight />
          </button>
          
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Today
          </button>
        </div>
        
        <div className="flex border border-gray-300 rounded-lg overflow-hidden">
          <button
            className={`px-4 py-2 ${activeTab === 'daily' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            onClick={() => setActiveTab('daily')}
          >
            Daily
          </button>
          <button
            className={`px-4 py-2 ${activeTab === 'weekly' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            onClick={() => setActiveTab('weekly')}
          >
            Weekly
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {filteredSchedule.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {filteredSchedule.map((item) => (
                <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex items-center">
                      <div className="bg-blue-100 p-3 rounded-lg text-center">
                        <div className="text-blue-800 font-bold text-lg">
                          <FaClock className="inline mr-1" />
                          {item.time}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {item.caseNumber}: {item.title}
                        </h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          item.type === 'Criminal' 
                            ? 'bg-red-100 text-red-800' 
                            : item.type === 'Civil'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}>
                          {item.type}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center text-gray-600">
                          <FaGavel className="mr-2" />
                          <span>{item.judge}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <FaMapMarkerAlt className="mr-2" />
                          <span>{item.courtroom}</span>
                        </div>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            item.status === 'Scheduled' 
                              ? 'bg-green-100 text-green-800' 
                              : item.status === 'Postponed'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">No hearings scheduled for this period</div>
              <button 
                onClick={() => setCurrentDate(new Date())}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Today's Schedule
              </button>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-8 bg-gray-50 p-4 rounded-lg">
        <h4 className="font-semibold mb-2">Court Hours:</h4>
        <ul className="space-y-1">
          <li>Monday - Friday: 8:30 AM to 4:30 PM</li>
          <li>Closed on weekends and public holidays</li>
          <li>Emergency hearings may be scheduled outside these hours</li>
        </ul>
      </div>

      <Footer />
    </div>
  );
};

export default CourtSchedule;