import React, { useState } from 'react';
import Colors from "../../stayles/Colors";

const AdminViewFeedback = () => {
  const [feedback, setFeedback] = useState([
    {
      id: 1,
      feedbackId: "FB-001",
      clientName: "Alemayehu Kebede",
      caseNumber: "CR-2024-001",
      email: "alemu@email.com",
      phone: "+251911223344",
      feedbackDate: "2024-01-12",
      feedbackTime: "14:30",
      category: "Service Quality",
      rating: 4,
      subject: "Excellent service from Judge Solomon",
      message: "I was very impressed with the professionalism and fairness shown by Judge Solomon during my case hearing. The court staff were also very helpful.",
      status: "New",
      priority: "Medium",
      response: "",
      respondedBy: "",
      responseDate: ""
    },
    {
      id: 2,
      feedbackId: "FB-002",
      clientName: "Mekdes Abebe",
      caseNumber: "CV-2024-015",
      email: "mekdes@email.com",
      phone: "+251922334455",
      feedbackDate: "2024-01-13",
      feedbackTime: "10:15",
      category: "Facility",
      rating: 3,
      subject: "Courtroom waiting area issues",
      message: "The waiting area needs better seating and ventilation. It was very crowded and uncomfortable during my appointment.",
      status: "In Progress",
      priority: "Low",
      response: "We acknowledge your feedback and will review the waiting area facilities.",
      respondedBy: "Admin User",
      responseDate: "2024-01-14"
    },
    {
      id: 3,
      feedbackId: "FB-003",
      clientName: "Tesfaye Girma",
      caseNumber: "FM-2024-008",
      email: "tesfaye@email.com",
      phone: "+251933445566",
      feedbackDate: "2024-01-14",
      feedbackTime: "16:45",
      category: "Process",
      rating: 5,
      subject: "Very efficient case processing",
      message: "My case was processed much faster than I expected. The online system made it easy to track my appointment and submit documents.",
      status: "Resolved",
      priority: "Medium",
      response: "Thank you for your positive feedback. We're glad our digital services are helping.",
      respondedBy: "Admin User",
      responseDate: "2024-01-15"
    },
    {
      id: 4,
      feedbackId: "FB-004",
      clientName: "Birhanu Assefa",
      caseNumber: "CR-2024-005",
      email: "birhanu@email.com",
      phone: "+251944556677",
      feedbackDate: "2024-01-15",
      feedbackTime: "09:20",
      category: "Staff Behavior",
      rating: 2,
      subject: "Unprofessional behavior from security",
      message: "The security guard at the entrance was rude and unhelpful. He needs better training in customer service.",
      status: "New",
      priority: "High",
      response: "",
      respondedBy: "",
      responseDate: ""
    },
    {
      id: 5,
      feedbackId: "FB-005",
      clientName: "Kebede Tesfaye",
      caseNumber: "CV-2024-020",
      email: "kebede@email.com",
      phone: "+251955667788",
      feedbackDate: "2024-01-16",
      feedbackTime: "11:30",
      category: "Technical",
      rating: 4,
      subject: "Website works well",
      message: "The court website is user-friendly and helped me prepare for my case. The online forms are easy to fill.",
      status: "Resolved",
      priority: "Low",
      response: "We appreciate your feedback on our digital platform.",
      respondedBy: "Admin User",
      responseDate: "2024-01-16"
    },
    {
      id: 6,
      feedbackId: "FB-006",
      clientName: "Aregash Teshome",
      caseNumber: "FM-2024-012",
      email: "aregash@email.com",
      phone: "+251966778899",
      feedbackDate: "2024-01-17",
      feedbackTime: "15:10",
      category: "Service Quality",
      rating: 1,
      subject: "Very long waiting time",
      message: "I waited for 3 hours past my scheduled appointment time. This is unacceptable and needs to be addressed.",
      status: "In Progress",
      priority: "High",
      response: "We apologize for the delay. We are reviewing our scheduling process.",
      respondedBy: "Admin User",
      responseDate: "2024-01-18"
    }
  ]);

  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingFeedback, setViewingFeedback] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [showResponseForm, setShowResponseForm] = useState(false);

  // Filter feedback
  const filteredFeedback = feedback.filter(item => {
    if (filter === 'All') return true;
    if (filter === 'New') return item.status === 'New';
    if (filter === 'In Progress') return item.status === 'In Progress';
    if (filter === 'Resolved') return item.status === 'Resolved';
    if (filter === 'High Priority') return item.priority === 'High';
    if (filter === 'Medium Priority') return item.priority === 'Medium';
    if (filter === 'Low Priority') return item.priority === 'Low';
    if (filter === 'With Rating') return item.rating > 0;
    return true;
  }).filter(item => 
    item.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.feedbackId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return Colors.deepAqua;
      case 'In Progress': return Colors.skyTeal;
      case 'Resolved': return Colors.lightTeal;
      default: return Colors.gray;
    }
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return Colors.red;
      case 'Medium': return Colors.deepAqua;
      case 'Low': return Colors.deepBlueShade;
      default: return Colors.gray;
    }
  };

  // Get rating stars
  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Handle response submission
  const handleSubmitResponse = (feedbackId) => {
    if (!responseText.trim()) return;
    
    setFeedback(prev => prev.map(item => {
      if (item.id === feedbackId) {
        return {
          ...item,
          response: responseText,
          respondedBy: "Administrator",
          responseDate: new Date().toISOString().split('T')[0],
          status: item.status === 'New' ? 'In Progress' : item.status
        };
      }
      return item;
    }));
    
    setResponseText('');
    setShowResponseForm(false);
    setViewingFeedback(null);
  };

  // Statistics
  const stats = {
    total: feedback.length,
    new: feedback.filter(f => f.status === 'New').length,
    inProgress: feedback.filter(f => f.status === 'In Progress').length,
    resolved: feedback.filter(f => f.status === 'Resolved').length,
    highPriority: feedback.filter(f => f.priority === 'High').length,
    averageRating: (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
            Administrator - View Feedback & Comments
          </h1>
          <p className="text-lg" style={{ color: Colors.smokyGray }}>
            Monitor and respond to client feedback and comments
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Total Feedback</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepAqua}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>New Feedback</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.new}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.skyTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>In Progress</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.inProgress}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.lightTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Resolved</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.resolved}</p>
          </div>
        </div>

        {/* Rating Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>Average Rating</h3>
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold" style={{ color: Colors.deepTeal }}>{stats.averageRating}</div>
              <div className="flex items-center">
                {renderStars(parseFloat(stats.averageRating))}
                <span className="ml-2 text-sm" style={{ color: Colors.smokyGray }}>
                  out of 5 stars
                </span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>Priority Breakdown</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: Colors.gray }}>High Priority</span>
                <span className="font-medium" style={{ color: Colors.red }}>{stats.highPriority}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full" 
                  style={{ 
                    backgroundColor: Colors.red,
                    width: `${(stats.highPriority / stats.total) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search feedback by client, case, subject, or ID..."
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
            
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {['All', 'New', 'In Progress', 'Resolved', 'High Priority', 'Medium Priority', 'Low Priority', 'With Rating'].map((filterType) => (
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
        </div>

        {/* Feedback Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ backgroundColor: Colors.lightGray }}>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Feedback ID</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Client & Case</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Feedback Details</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Rating</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Status & Priority</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFeedback.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors duration-150" style={{ borderColor: Colors.lightGray }}>
                    <td className="p-4">
                      <div className="font-bold" style={{ color: Colors.deepTeal }}>{item.feedbackId}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>{formatDate(item.feedbackDate)}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium mb-1" style={{ color: Colors.deepBlue }}>{item.clientName}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>Case: {item.caseNumber}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>{item.email}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium mb-1" style={{ color: Colors.deepBlue }}>{item.subject}</div>
                      <div className="text-sm mb-1" style={{ color: Colors.smokyGray }}>
                        <span className="font-medium">Category:</span> {item.category}
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.message}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {renderStars(item.rating)}
                        <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                          {item.rating}/5
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-2">
                        <span 
                          className="inline-block px-3 py-1 rounded-full text-sm font-semibold"
                          style={{ 
                            backgroundColor: `${getStatusColor(item.status)}20`,
                            color: getStatusColor(item.status)
                          }}
                        >
                          {item.status}
                        </span>
                        <div>
                          <span 
                            className="inline-block px-3 py-1 rounded-full text-sm font-semibold"
                            style={{ 
                              backgroundColor: `${getPriorityColor(item.priority)}20`,
                              color: getPriorityColor(item.priority)
                            }}
                          >
                            {item.priority} Priority
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => {
                            setViewingFeedback(item);
                            setShowResponseForm(false);
                          }}
                          className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                          style={{
                            backgroundColor: Colors.deepTeal,
                            color: Colors.white
                          }}
                        >
                          View Details
                        </button>
                        {item.status !== 'Resolved' && (
                          <button
                            onClick={() => {
                              setViewingFeedback(item);
                              setShowResponseForm(true);
                              setResponseText(item.response || '');
                            }}
                            className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                            style={{
                              backgroundColor: Colors.white,
                              color: Colors.deepTeal,
                              border: `1px solid ${Colors.deepTeal}`
                            }}
                          >
                            Respond
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Empty State */}
            {filteredFeedback.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                  No feedback found
                </h3>
                <p style={{ color: Colors.smokyGray }}>
                  {searchTerm ? 'Try a different search term' : 'No feedback has been submitted yet'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Summary Section */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>Feedback Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
              <p className="text-sm font-medium mb-2" style={{ color: Colors.deepTeal }}>Most Common Category</p>
              <p className="font-medium" style={{ color: Colors.deepBlue }}>Service Quality</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: Colors.lightGray }}>
              <p className="text-sm font-medium mb-2" style={{ color: Colors.gray }}>Response Rate</p>
              <p className="font-medium" style={{ color: Colors.deepBlue }}>
                {((feedback.filter(f => f.response).length / feedback.length) * 100).toFixed(0)}%
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
              <p className="text-sm font-medium mb-2" style={{ color: Colors.deepTeal }}>Average Response Time</p>
              <p className="font-medium" style={{ color: Colors.deepBlue }}>1.5 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* View Feedback Modal */}
      {viewingFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                  Feedback Details
                </h2>
                <button
                  onClick={() => {
                    setViewingFeedback(null);
                    setShowResponseForm(false);
                  }}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  style={{ color: Colors.smokyGray }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Feedback Header */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${getPriorityColor(viewingFeedback.priority)}` }}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                        {viewingFeedback.subject}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4">
                        <p className="text-gray-600">Feedback ID: {viewingFeedback.feedbackId}</p>
                        <p className="text-gray-600">Case: {viewingFeedback.caseNumber}</p>
                        <p className="text-gray-600">Category: {viewingFeedback.category}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        {renderStars(viewingFeedback.rating)}
                        <span className="font-medium" style={{ color: Colors.deepBlue }}>
                          {viewingFeedback.rating}/5
                        </span>
                      </div>
                      <span 
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{ 
                          backgroundColor: `${getStatusColor(viewingFeedback.status)}20`,
                          color: getStatusColor(viewingFeedback.status)
                        }}
                      >
                        {viewingFeedback.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Client Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <DetailItem 
                      label="Client Name" 
                      value={viewingFeedback.clientName}
                      icon="user"
                    />
                    <DetailItem 
                      label="Email Address" 
                      value={viewingFeedback.email}
                      icon="email"
                    />
                    <DetailItem 
                      label="Phone Number" 
                      value={viewingFeedback.phone}
                      icon="phone"
                    />
                  </div>
                  <div className="space-y-4">
                    <DetailItem 
                      label="Feedback Date" 
                      value={`${formatDate(viewingFeedback.feedbackDate)} at ${viewingFeedback.feedbackTime}`}
                      icon="calendar"
                    />
                    <DetailItem 
                      label="Case Number" 
                      value={viewingFeedback.caseNumber}
                      icon="folder"
                    />
                    <DetailItem 
                      label="Priority" 
                      value={viewingFeedback.priority}
                      icon="alert"
                    />
                  </div>
                </div>

                {/* Feedback Message */}
                <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                    Client's Message
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{viewingFeedback.message}</p>
                  </div>
                </div>

                {/* Existing Response */}
                {viewingFeedback.response && (
                  <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                    <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                      Previous Response
                    </h4>
                    <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                      <div className="mb-3">
                        <span className="text-sm font-medium" style={{ color: Colors.gray }}>
                          Responded by {viewingFeedback.respondedBy} on {formatDate(viewingFeedback.responseDate)}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">{viewingFeedback.response}</p>
                    </div>
                  </div>
                )}

                {/* Response Form */}
                {showResponseForm && (
                  <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                    <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                      {viewingFeedback.response ? 'Update Response' : 'Add Response'}
                    </h4>
                    <div className="space-y-4">
                      <textarea
                        value={responseText}
                        onChange={(e) => setResponseText(e.target.value)}
                        placeholder="Type your response here..."
                        className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2"
                        style={{ 
                          borderColor: Colors.deepBlueShade,
                          color: Colors.deepBlue,
                          minHeight: '150px'
                        }}
                        rows="5"
                      />
                      <div className="flex justify-end gap-3">
                        <button
                          onClick={() => {
                            setShowResponseForm(false);
                            setResponseText('');
                          }}
                          className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                          style={{
                            backgroundColor: Colors.white,
                            color: Colors.deepBlue,
                            border: `1px solid ${Colors.deepBlueShade}`
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSubmitResponse(viewingFeedback.id)}
                          disabled={!responseText.trim()}
                          className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{
                            backgroundColor: Colors.deepTeal,
                            color: Colors.white
                          }}
                        >
                          {viewingFeedback.response ? 'Update Response' : 'Submit Response'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                {!showResponseForm && (
                  <div className="flex flex-wrap gap-3 pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                    <button
                      onClick={() => setShowResponseForm(true)}
                      className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: Colors.deepTeal,
                        color: Colors.white
                      }}
                    >
                      {viewingFeedback.response ? 'Update Response' : 'Respond to Feedback'}
                    </button>
                    <button
                      onClick={() => {
                        setFeedback(prev => prev.map(item => 
                          item.id === viewingFeedback.id 
                            ? {...item, status: 'Resolved'}
                            : item
                        ));
                        setViewingFeedback(null);
                      }}
                      className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: Colors.lightTeal,
                        color: Colors.white
                      }}
                    >
                      Mark as Resolved
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: Colors.white,
                        color: Colors.deepTeal,
                        border: `1px solid ${Colors.deepTeal}`
                      }}
                    >
                      Print Feedback
                    </button>
                  </div>
                )}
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
      case 'email':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
        );
      case 'phone':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        );
      case 'calendar':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
        );
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
          </svg>
        );
      case 'alert':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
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

export default AdminViewFeedback;