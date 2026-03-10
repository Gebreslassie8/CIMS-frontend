import React, { useState } from 'react';
import Colors from "../../stayles/Colors";
import ReusableButton from '../../forms/ReusableButton';

// Mock data for schedules
const initialSchedules = [
  {
    id: 1,
    title: "Weekly Court Session",
    description: "Regular weekly court proceedings for civil cases",
    date: "2024-01-15",
    time: "09:00",
    duration: "4 hours",
    judge: "Judge Alemayehu",
    courtRoom: "Room 101",
    caseType: "Civil",
    priority: "High",
    status: "Active"
  },
  {
    id: 2,
    title: "Case Review Meeting",
    description: "Review of pending criminal cases",
    date: "2024-01-16",
    time: "14:00",
    duration: "2 hours",
    judge: "Judge Solomon",
    courtRoom: "Room 205",
    caseType: "Criminal",
    priority: "Medium",
    status: "Active"
  },
  {
    id: 3,
    title: "Training Session",
    description: "Digital court management system training for staff",
    date: "2024-01-17",
    time: "10:30",
    duration: "3 hours",
    judge: "Administrator",
    courtRoom: "Training Hall",
    caseType: "Administrative",
    priority: "Medium",
    status: "Upcoming"
  },
  {
    id: 4,
    title: "Monthly Performance Review",
    description: "Monthly review of court performance metrics",
    date: "2024-01-20",
    time: "11:00",
    duration: "2 hours",
    judge: "Court Administrator",
    courtRoom: "Conference Room",
    caseType: "Administrative",
    priority: "High",
    status: "Upcoming"
  }
];

const PostSchedules = () => {
  const [schedules, setSchedules] = useState(initialSchedules);
  const [showModal, setShowModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [viewingSchedule, setViewingSchedule] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: '',
    judge: '',
    courtRoom: '',
    caseType: '',
    priority: 'Medium',
    status: 'Upcoming'
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingSchedule) {
      // Update existing schedule
      setSchedules(prev => prev.map(schedule => 
        schedule.id === editingSchedule.id 
          ? { ...schedule, ...formData }
          : schedule
      ));
      setEditingSchedule(null);
    } else {
      // Add new schedule
      const newSchedule = {
        id: Date.now(),
        ...formData
      };
      setSchedules(prev => [...prev, newSchedule]);
    }
    
    // Reset form and close modal
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      duration: '',
      judge: '',
      courtRoom: '',
      caseType: '',
      priority: 'Medium',
      status: 'Upcoming'
    });
    setShowModal(false);
  };

  // Handle edit
  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    setFormData(schedule);
    setShowModal(true);
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      setSchedules(prev => prev.filter(schedule => schedule.id !== id));
    }
  };

  // Filter schedules based on selected filter
  const filteredSchedules = schedules.filter(schedule => {
    if (filter === 'All') return true;
    if (filter === 'Active') return schedule.status === 'Active';
    if (filter === 'Upcoming') return schedule.status === 'Upcoming';
    if (filter === 'High Priority') return schedule.priority === 'High';
    return true;
  }).filter(schedule => 
    schedule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    schedule.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    schedule.judge.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get priority badge color
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return Colors.red;
      case 'Medium': return Colors.deepAqua;
      case 'Low': return Colors.deepBlueShade;
      default: return Colors.gray;
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return Colors.lightTeal;
      case 'Upcoming': return Colors.skyTeal;
      case 'Completed': return Colors.deepBlueShade;
      default: return Colors.gray;
    }
  };

  // Format date for display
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
            Schedule Management
          </h1>
          <p className="text-lg" style={{ color: Colors.smokyGray }}>
            Manage court sessions, meetings, and appointments
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-md" style={{ border: `1px solid ${Colors.lightGray}` }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search schedules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: Colors.lightGray,
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue
                  }}
                />
                <svg 
                  className="absolute left-3 top-3 h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{ color: Colors.gray }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {['All', 'Active', 'Upcoming', 'High Priority'].map((filterType) => (
                  <button
                    key={filterType}
                    onClick={() => setFilter(filterType)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      filter === filterType 
                        ? 'text-white' 
                        : Colors.deepBlue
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
              
              <ReusableButton
                label="+ Add New Schedule"
                onClick={() => {
                  setEditingSchedule(null);
                  setFormData({
                    title: '',
                    description: '',
                    date: '',
                    time: '',
                    duration: '',
                    judge: '',
                    courtRoom: '',
                    caseType: '',
                    priority: 'Medium',
                    status: 'Upcoming'
                  });
                  setShowModal(true);
                }}
                className="px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                style={{
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
              />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>Total Schedules</p>
              <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{schedules.length}</p>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4" style={{ borderLeft: `4px solid ${Colors.lightTeal}` }}>
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>Active</p>
              <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                {schedules.filter(s => s.status === 'Active').length}
              </p>
            </div>
            <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 rounded-xl p-4" style={{ borderLeft: `4px solid ${Colors.skyTeal}` }}>
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>Upcoming</p>
              <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                {schedules.filter(s => s.status === 'Upcoming').length}
              </p>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-4" style={{ borderLeft: `4px solid ${Colors.red}` }}>
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>High Priority</p>
              <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                {schedules.filter(s => s.priority === 'High').length}
              </p>
            </div>
          </div>
        </div>

        {/* Schedules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchedules.map((schedule) => (
            <div 
              key={schedule.id} 
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              style={{ border: `1px solid ${Colors.lightGray}` }}
            >
              {/* Schedule Header */}
              <div className="p-5" style={{ borderBottom: `1px solid ${Colors.lightGray}` }}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold truncate" style={{ color: Colors.deepBlue }}>
                      {schedule.title}
                    </h3>
                    <p className="text-sm truncate" style={{ color: Colors.smokyGray }}>
                      {schedule.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ 
                        backgroundColor: `${getPriorityColor(schedule.priority)}20`,
                        color: getPriorityColor(schedule.priority)
                      }}
                    >
                      {schedule.priority}
                    </span>
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ 
                        backgroundColor: `${getStatusColor(schedule.status)}20`,
                        color: getStatusColor(schedule.status)
                      }}
                    >
                      {schedule.status}
                    </span>
                  </div>
                </div>

                {/* Schedule Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                      {formatDate(schedule.date)}
                    </span>
                    <span className="text-sm" style={{ color: Colors.gray }}>•</span>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>
                      {schedule.time} ({schedule.duration})
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>
                      <span className="font-medium" style={{ color: Colors.deepBlue }}>Judge:</span> {schedule.judge}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>
                      <span className="font-medium" style={{ color: Colors.deepBlue }}>Room:</span> {schedule.courtRoom}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
                      <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                      <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H2h2a2 2 0 002-2v-2z" />
                    </svg>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>
                      <span className="font-medium" style={{ color: Colors.deepBlue }}>Type:</span> {schedule.caseType}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-5 py-4 flex justify-between items-center" style={{ backgroundColor: Colors.lightGray }}>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewingSchedule(schedule)}
                    className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.deepBlueShade}`
                    }}
                  >
                    View Details
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(schedule)}
                    className="p-2 rounded-lg transition-colors duration-200 hover:bg-white"
                    style={{ color: Colors.deepAqua }}
                    title="Edit"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(schedule.id)}
                    className="p-2 rounded-lg transition-colors duration-200 hover:bg-white"
                    style={{ color: Colors.red }}
                    title="Delete"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSchedules.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
              No schedules found
            </h3>
            <p className="mb-6" style={{ color: Colors.smokyGray }}>
              {searchTerm ? 'Try a different search term' : 'Create your first schedule'}
            </p>
            {!searchTerm && (
              <ReusableButton
                label="+ Create New Schedule"
                onClick={() => setShowModal(true)}
                className="px-6 py-3 rounded-lg font-semibold"
                style={{
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
              />
            )}
          </div>
        )}
      </div>

      {/* Add/Edit Schedule Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                  {editingSchedule ? 'Edit Schedule' : 'Create New Schedule'}
                </h2>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingSchedule(null);
                  }}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  style={{ color: Colors.smokyGray }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue,
                        focusBorderColor: Colors.deepTeal
                      }}
                      placeholder="Enter schedule title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Case Type *
                    </label>
                    <select
                      name="caseType"
                      value={formData.caseType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                    >
                      <option value="">Select case type</option>
                      <option value="Civil">Civil</option>
                      <option value="Criminal">Criminal</option>
                      <option value="Family">Family</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Administrative">Administrative</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Time *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Duration *
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                    >
                      <option value="">Select duration</option>
                      <option value="1 hour">1 hour</option>
                      <option value="2 hours">2 hours</option>
                      <option value="3 hours">3 hours</option>
                      <option value="4 hours">4 hours</option>
                      <option value="Full day">Full day</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Priority *
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200 resize-none"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                      placeholder="Enter schedule description"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Judge/Responsible Person *
                    </label>
                    <input
                      type="text"
                      name="judge"
                      value={formData.judge}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                      placeholder="Enter judge's name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Court Room/Venue *
                    </label>
                    <input
                      type="text"
                      name="courtRoom"
                      value={formData.courtRoom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                      placeholder="Enter room number or venue"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Status *
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200"
                      style={{ 
                        backgroundColor: Colors.lightGray,
                        borderColor: Colors.deepBlueShade,
                        color: Colors.deepBlue
                      }}
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <ReusableButton
                    type="button"
                    label="Cancel"
                    onClick={() => {
                      setShowModal(false);
                      setEditingSchedule(null);
                    }}
                    className="px-6 py-3 rounded-lg font-medium transition-all duration-200"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.deepBlueShade}`
                    }}
                  />
                  <ReusableButton
                    type="submit"
                    label={editingSchedule ? 'Update Schedule' : 'Create Schedule'}
                    className="px-6 py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Schedule Modal */}
      {viewingSchedule && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                  Schedule Details
                </h2>
                <button
                  onClick={() => setViewingSchedule(null)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  style={{ color: Colors.smokyGray }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Schedule Header */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                        {viewingSchedule.title}
                      </h3>
                      <p className="text-gray-600">{viewingSchedule.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <span 
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{ 
                          backgroundColor: `${getPriorityColor(viewingSchedule.priority)}20`,
                          color: getPriorityColor(viewingSchedule.priority)
                        }}
                      >
                        {viewingSchedule.priority}
                      </span>
                      <span 
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{ 
                          backgroundColor: `${getStatusColor(viewingSchedule.status)}20`,
                          color: getStatusColor(viewingSchedule.status)
                        }}
                      >
                        {viewingSchedule.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Schedule Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem 
                    label="Date & Time" 
                    value={`${formatDate(viewingSchedule.date)} at ${viewingSchedule.time}`}
                    icon="calendar"
                  />
                  <DetailItem 
                    label="Duration" 
                    value={viewingSchedule.duration}
                    icon="clock"
                  />
                  <DetailItem 
                    label="Judge" 
                    value={viewingSchedule.judge}
                    icon="user"
                  />
                  <DetailItem 
                    label="Court Room" 
                    value={viewingSchedule.courtRoom}
                    icon="location"
                  />
                  <DetailItem 
                    label="Case Type" 
                    value={viewingSchedule.caseType}
                    icon="folder"
                  />
                  <DetailItem 
                    label="Schedule ID" 
                    value={`SC-${viewingSchedule.id.toString().padStart(4, '0')}`}
                    icon="id"
                  />
                </div>

                {/* Additional Information */}
                <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                    Additional Information
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600">
                      This schedule was created as part of the court's regular proceedings. 
                      All participants are expected to arrive 15 minutes before the scheduled time.
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4 pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <ReusableButton
                    label="Close"
                    onClick={() => setViewingSchedule(null)}
                    className="px-6 py-3 rounded-lg font-medium"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.deepBlueShade}`
                    }}
                  />
                  <ReusableButton
                    label="Edit Schedule"
                    onClick={() => {
                      handleEdit(viewingSchedule);
                      setViewingSchedule(null);
                    }}
                    className="px-6 py-3 rounded-lg font-medium"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for detail items in view modal
const DetailItem = ({ label, value, icon }) => {
  const getIcon = (iconName) => {
    switch(iconName) {
      case 'calendar':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
        );
      case 'clock':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      case 'user':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      case 'location':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        );
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
            <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
          </svg>
        );
      case 'id':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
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
      <div>
        <p className="text-sm font-medium" style={{ color: Colors.gray }}>{label}</p>
        <p className="font-medium" style={{ color: Colors.deepBlue }}>{value}</p>
      </div>
    </div>
  );
};

export default PostSchedules;