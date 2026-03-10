import React, { useState, useEffect } from 'react';
import * as yup from 'yup';
import Colors from '../../stayles/Colors'; // Assuming you have Colors.js in same directory

const ClientCommunication = () => {
  const initialMessages = [
    {
      id: 1,
      clientId: 1,
      clientName: 'Rajesh Kumar',
      type: 'Email',
      subject: 'Case Update - Hearing Scheduled',
      message: 'Dear Rajesh, your hearing has been scheduled for Jan 20th. Please bring all documents.',
      date: '2024-01-10 14:30',
      status: 'Sent',
      priority: 'High'
    },
    {
      id: 2,
      clientId: 2,
      clientName: 'Priya Sharma',
      type: 'SMS',
      subject: 'Document Submission Reminder',
      message: 'Reminder: Please submit required documents by Friday',
      date: '2024-01-12 10:15',
      status: 'Delivered',
      priority: 'Medium'
    },
    {
      id: 3,
      clientId: 3,
      clientName: 'Amit Patel',
      type: 'Call',
      subject: 'Case Settlement Discussion',
      message: 'Called to discuss settlement options. Client agreed to terms.',
      date: '2024-01-08 16:45',
      status: 'Completed',
      priority: 'High'
    },
    {
      id: 4,
      clientId: 4,
      clientName: 'Sunita Reddy',
      type: 'Email',
      subject: 'Court Order Copy',
      message: 'Please find attached the court order copy for your reference.',
      date: '2024-01-09 11:20',
      status: 'Sent',
      priority: 'Low'
    },
    {
      id: 5,
      clientId: 1,
      clientName: 'Rajesh Kumar',
      type: 'WhatsApp',
      subject: 'Quick Update',
      message: 'Please check your email for important updates regarding your case',
      date: '2024-01-11 09:30',
      status: 'Read',
      priority: 'Medium'
    },
    {
      id: 6,
      clientId: 2,
      clientName: 'Priya Sharma',
      type: 'Email',
      subject: 'Hearing Adjourned',
      message: 'The hearing scheduled for tomorrow has been adjourned to next week.',
      date: '2024-01-14 16:20',
      status: 'Delivered',
      priority: 'High'
    },
    {
      id: 7,
      clientId: 3,
      clientName: 'Amit Patel',
      type: 'Call',
      subject: 'Final Settlement Papers',
      message: 'Please sign the final settlement papers at your earliest convenience.',
      date: '2024-01-15 11:45',
      status: 'Completed',
      priority: 'Medium'
    },
    {
      id: 8,
      clientId: 4,
      clientName: 'Sunita Reddy',
      type: 'SMS',
      subject: 'Payment Reminder',
      message: 'Reminder: Legal fees payment is due by end of this week.',
      date: '2024-01-16 09:15',
      status: 'Sent',
      priority: 'Medium'
    },
    {
      id: 9,
      clientId: 5,
      clientName: 'Vikram Singh',
      type: 'Email',
      subject: 'Case Consultation',
      message: 'Please schedule a consultation to discuss your property case.',
      date: '2024-01-17 14:30',
      status: 'Sent',
      priority: 'Low'
    },
    {
      id: 10,
      clientId: 1,
      clientName: 'Rajesh Kumar',
      type: 'WhatsApp',
      subject: 'Important Documents',
      message: 'Please upload the required documents to the client portal.',
      date: '2024-01-18 10:00',
      status: 'Read',
      priority: 'High'
    },
    {
      id: 11,
      clientId: 2,
      clientName: 'Priya Sharma',
      type: 'Email',
      subject: 'Case Status Update',
      message: 'Your case is progressing well. Next hearing is scheduled for next month.',
      date: '2024-01-19 15:45',
      status: 'Sent',
      priority: 'Medium'
    }
  ];

  // Yup validation schema
  const messageSchema = yup.object().shape({
    clientId: yup
      .string()
      .required('Please select a client'),
    type: yup
      .string()
      .required('Message type is required'),
    subject: yup
      .string()
      .required('Subject is required')
      .min(5, 'Subject must be at least 5 characters')
      .max(100, 'Subject cannot exceed 100 characters'),
    message: yup
      .string()
      .required('Message is required')
      .min(10, 'Message must be at least 10 characters')
      .max(1000, 'Message cannot exceed 1000 characters'),
    priority: yup
      .string()
      .required('Priority is required')
  });

  const [messages, setMessages] = useState(initialMessages);
  const [filteredMessages, setFilteredMessages] = useState(initialMessages);
  const [openNewMessage, setOpenNewMessage] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const clients = [
    { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 9876543210' },
    { id: 2, name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 9876543211' },
    { id: 3, name: 'Amit Patel', email: 'amit@example.com', phone: '+91 9876543212' },
    { id: 4, name: 'Sunita Reddy', email: 'sunita@example.com', phone: '+91 9876543213' },
    { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 9876543214' }
  ];

  const [newMessage, setNewMessage] = useState({
    clientId: '',
    type: 'Email',
    subject: '',
    message: '',
    priority: 'Medium'
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredMessages.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMessages = filteredMessages.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    filterMessages();
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchTerm, filterType, filterStatus, messages]);

  const filterMessages = () => {
    let filtered = [...messages];

    if (searchTerm) {
      filtered = filtered.filter(msg =>
        msg.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(msg => msg.type === filterType);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(msg => msg.status === filterStatus);
    }

    setFilteredMessages(filtered);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate form using Yup
      await messageSchema.validate(newMessage, { abortEarly: false });
      
      const client = clients.find(c => c.id === parseInt(newMessage.clientId));
      const newMsg = {
        id: messages.length + 1,
        clientId: newMessage.clientId,
        clientName: client?.name || 'Unknown',
        type: newMessage.type,
        subject: newMessage.subject,
        message: newMessage.message,
        date: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'Sent',
        priority: newMessage.priority
      };

      setMessages(prev => [newMsg, ...prev]);
      setNewMessage({
        clientId: '',
        type: 'Email',
        subject: '',
        message: '',
        priority: 'Medium'
      });
      setOpenNewMessage(false);
      setSelectedMessage(newMsg);
      showNotification('Message sent successfully', 'success');
      setFormErrors({});
    } catch (err) {
      const errors = {};
      if (err.inner) {
        err.inner.forEach(error => {
          errors[error.path] = error.message;
        });
      }
      setFormErrors(errors);
      showNotification('Please fix the validation errors', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReply = () => {
    if (selectedMessage) {
      setNewMessage({
        clientId: selectedMessage.clientId,
        type: 'Email',
        subject: `Re: ${selectedMessage.subject}`,
        message: `\n\n--- Original Message ---\n${selectedMessage.message}`,
        priority: 'Medium'
      });
      setOpenNewMessage(true);
      showNotification('Reply template created', 'info');
    }
  };

  const handleResend = (message) => {
    if (window.confirm(`Resend this message to ${message.clientName}?`)) {
      const updatedMessages = messages.map(msg =>
        msg.id === message.id ? { ...msg, status: 'Sent', date: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        })} : msg
      );
      setMessages(updatedMessages);
      showNotification(`Message resent to ${message.clientName}`, 'success');
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'Email': return '📧';
      case 'SMS': return '📱';
      case 'Call': return '📞';
      case 'WhatsApp': return '💬';
      default: return '✉️';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Sent': return Colors.deepTeal;
      case 'Delivered': return Colors.lightTeal;
      case 'Read': return Colors.deepAqua;
      case 'Completed': return Colors.skyTeal;
      default: return Colors.smokyGray;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'Sent': return 'Sent';
      case 'Delivered': return 'Delivered';
      case 'Read': return 'Read';
      case 'Completed': return 'Completed';
      default: return 'Unknown';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return Colors.red;
      case 'Medium': return '#f39c12';
      case 'Low': return Colors.lightTeal;
      default: return Colors.smokyGray;
    }
  };

  const getPriorityText = (priority) => {
    switch(priority) {
      case 'High': return 'High';
      case 'Medium': return 'Medium';
      case 'Low': return 'Low';
      default: return 'Unknown';
    }
  };

  const formatDateTime = (dateTime) => {
    return dateTime.replace(', ', ' at ');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMessage(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const stats = {
    total: messages.length,
    email: messages.filter(m => m.type === 'Email').length,
    calls: messages.filter(m => m.type === 'Call').length,
    pending: messages.filter(m => m.status === 'Sent').length,
    delivered: messages.filter(m => m.status === 'Delivered' || m.status === 'Read').length
  };

  // Pagination functions
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="min-h-screen p-5" style={{ backgroundColor: Colors.backgroundColor }}>
      {/* Header with MyClients styling */}
      <div className="p-6 rounded-xl shadow-lg mb-6" style={{ 
        backgroundColor: Colors.deepBlue,
        color: Colors.white
      }}>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <span>💬</span> Client Communication
        </h1>
        <p className="mb-6 opacity-90" style={{ color: Colors.deepBlueShade }}>
          Manage all client communications in one place
        </p>
        
        {/* Stats Cards with MyClients styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {/* Total Messages */}
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>💬</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Total Messages
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.total}</p>
          </div>
          
          {/* Emails Sent */}
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>📧</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Emails Sent
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.email}</p>
          </div>
          
          {/* Calls Made */}
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>📞</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Calls Made
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.calls}</p>
          </div>
          
          {/* Pending Messages */}
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>⏳</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Pending
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.pending}</p>
          </div>
        </div>
      </div>

      {/* Action Bar with MyClients styling */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-6" style={{ border: `1px solid ${Colors.lightGray}` }}>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <button 
            className="px-6 py-3 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md"
            style={{ 
              backgroundColor: Colors.deepTeal,
              boxShadow: `0 2px 5px ${Colors.deepTeal}30`
            }}
            onClick={() => setOpenNewMessage(true)}
          >
            <span>📝</span> New Message
          </button>

          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Search messages..."
              className="px-4 py-2 rounded-lg border-2 focus:outline-none transition-all shadow-sm"
              style={{ 
                width: '250px',
                borderColor: Colors.lightGray,
                backgroundColor: Colors.white,
                color: Colors.deepBlue
              }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <select 
              className="px-4 py-2 rounded-lg border-2 focus:outline-none cursor-pointer transition-all shadow-sm min-w-[150px]"
              style={{ 
                borderColor: Colors.lightGray,
                backgroundColor: Colors.white,
                color: Colors.deepBlue
              }}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="Email">Email</option>
              <option value="SMS">SMS</option>
              <option value="Call">Call</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>

            <select 
              className="px-4 py-2 rounded-lg border-2 focus:outline-none cursor-pointer transition-all shadow-sm min-w-[150px]"
              style={{ 
                borderColor: Colors.lightGray,
                backgroundColor: Colors.white,
                color: Colors.deepBlue
              }}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="Sent">Sent</option>
              <option value="Delivered">Delivered</option>
              <option value="Read">Read</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Message List */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-md overflow-hidden" style={{ border: `1px solid ${Colors.lightGray}` }}>
          <div className="p-5 border-b" style={{ borderColor: Colors.lightGray, backgroundColor: Colors.lightTealShade }}>
            <h3 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>Recent Communications</h3>
            <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
              {filteredMessages.length} messages • Page {currentPage} of {totalPages}
            </p>
          </div>
          <div className="overflow-y-auto max-h-[calc(100vh-300px)]">
            {currentMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`p-4 border-b cursor-pointer transition-colors ${
                  selectedMessage?.id === msg.id ? 'bg-blue-50 border-l-4' : 'hover:bg-gray-50'
                }`}
                style={{ 
                  borderBottomColor: Colors.lightGray,
                  borderLeftColor: selectedMessage?.id === msg.id ? Colors.deepTeal : 'transparent'
                }}
                onClick={() => setSelectedMessage(msg)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getTypeIcon(msg.type)}</span>
                    <div>
                      <div className="font-semibold" style={{ color: Colors.deepBlue }}>{msg.clientName}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>{msg.subject}</div>
                    </div>
                  </div>
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
                    style={{ backgroundColor: getPriorityColor(msg.priority) }}
                  >
                    {getPriorityText(msg.priority)}
                  </span>
                </div>
                <div className="mt-2 text-sm line-clamp-2" style={{ color: Colors.smokyGray }}>
                  {msg.message}
                </div>
                <div className="flex justify-between items-center mt-3">
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
                    style={{ backgroundColor: getStatusColor(msg.status) }}
                  >
                    {getStatusText(msg.status)}
                  </span>
                  <span className="text-xs" style={{ color: Colors.gray }}>
                    {formatDateTime(msg.date)}
                  </span>
                </div>
              </div>
            ))}
            
            {/* Pagination for Message List */}
            {totalPages > 1 && (
              <div className="p-4 border-t" style={{ borderColor: Colors.lightGray, backgroundColor: Colors.lightTealShade }}>
                <div className="flex justify-center items-center gap-2">
                  <button 
                    className={`px-3 py-1 rounded border text-sm ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                    style={{ 
                      borderColor: Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                  >
                    ←
                  </button>
                  <span className="text-sm" style={{ color: Colors.smokyGray }}>
                    Page {currentPage} of {totalPages}
                  </span>
                  <button 
                    className={`px-3 py-1 rounded border text-sm ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                    style={{ 
                      borderColor: Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                  >
                    →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6" style={{ border: `1px solid ${Colors.lightGray}` }}>
          {selectedMessage ? (
            <>
              <div className="border-b pb-6 mb-6" style={{ borderColor: Colors.lightGray }}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                      {selectedMessage.subject}
                    </h2>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getTypeIcon(selectedMessage.type)}</span>
                        <span className="font-semibold" style={{ color: Colors.deepTeal }}>{selectedMessage.clientName}</span>
                      </div>
                      <span 
                        className="px-3 py-1 rounded-full text-sm font-semibold text-white shadow-sm"
                        style={{ backgroundColor: getPriorityColor(selectedMessage.priority) }}
                      >
                        {getPriorityText(selectedMessage.priority)} Priority
                      </span>
                    </div>
                  </div>
                  <div className="text-sm" style={{ color: Colors.gray }}>
                    {formatDateTime(selectedMessage.date)}
                  </div>
                </div>
              </div>
              
              <div className="p-6 rounded-lg mb-6" style={{ backgroundColor: Colors.lightTealShade }}>
                <div className="prose max-w-none">
                  <div className="whitespace-pre-wrap" style={{ color: Colors.deepBlue }}>
                    {selectedMessage.message}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button 
                  className="px-4 py-2 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: Colors.smokyGray }}
                  onClick={() => handleResend(selectedMessage)}
                >
                  <span>↻</span> Resend
                </button>
                <button 
                  className="px-4 py-2 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: Colors.deepTeal }}
                  onClick={handleReply}
                >
                  <span>✏️</span> Reply
                </button>
                <button 
                  className="px-4 py-2 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: Colors.lightTeal }}
                  onClick={() => showNotification(`Calling ${selectedMessage.clientName}...`, 'info')}
                >
                  <span>📞</span> Call Client
                </button>
                <button 
                  className="px-4 py-2 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ backgroundColor: Colors.deepAqua }}
                  onClick={() => {
                    navigator.clipboard.writeText(selectedMessage.message);
                    showNotification('Message copied to clipboard', 'success');
                  }}
                >
                  <span>📋</span> Copy
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4" style={{ color: Colors.lightGray }}>💬</div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>Select a message to view</h3>
              <p style={{ color: Colors.smokyGray }}>Choose a conversation from the list to see details</p>
            </div>
          )}
        </div>
      </div>

      {/* New Message Dialog */}
      {openNewMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto" style={{ border: `1px solid ${Colors.lightGray}` }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: Colors.deepBlue }}>
              <span>📝</span> New Message
            </h2>
            <form onSubmit={handleSendMessage}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Select Client *
                  </label>
                  <select
                    name="clientId"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                      formErrors.clientId 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.clientId ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newMessage.clientId}
                    onChange={handleInputChange}
                  >
                    <option value="">Choose a client</option>
                    {clients.map(client => (
                      <option key={client.id} value={client.id}>
                        {client.name} ({client.email})
                      </option>
                    ))}
                  </select>
                  {formErrors.clientId && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.clientId}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Communication Type *
                  </label>
                  <select
                    name="type"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                      formErrors.type 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.type ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newMessage.type}
                    onChange={handleInputChange}
                  >
                    <option value="Email">Email</option>
                    <option value="SMS">SMS</option>
                    <option value="Call">Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                  {formErrors.type && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.type}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                      formErrors.subject 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.subject ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newMessage.subject}
                    onChange={handleInputChange}
                    placeholder="Enter message subject"
                  />
                  {formErrors.subject && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Priority *
                  </label>
                  <select
                    name="priority"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                      formErrors.priority 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.priority ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newMessage.priority}
                    onChange={handleInputChange}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  {formErrors.priority && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.priority}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm min-h-[200px] ${
                      formErrors.message 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.message ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newMessage.message}
                    onChange={handleInputChange}
                    placeholder="Type your message here..."
                  />
                  {formErrors.message && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.message}</p>
                  )}
                  <div className="text-sm mt-1" style={{ color: Colors.gray }}>
                    {newMessage.message.length}/1000 characters
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-4 mt-8 pt-6" style={{ borderTopColor: Colors.lightGray }}>
                <button 
                  type="button" 
                  className="px-5 py-2.5 rounded-lg font-medium transition-all hover:-translate-y-0.5 shadow-sm"
                  style={{ 
                    backgroundColor: Colors.smokyGray,
                    color: Colors.white
                  }}
                  onClick={() => {
                    setOpenNewMessage(false);
                    setFormErrors({});
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ 
                    backgroundColor: Colors.deepTeal,
                    color: Colors.white
                  }}
                  disabled={isSubmitting}
                >
                  {isSubmitting && (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  )}
                  <span>📤</span> Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification.show && (
        <div className={`fixed bottom-6 right-6 p-5 rounded-lg shadow-lg text-white font-medium flex items-center gap-3 z-50 min-w-[350px] ${
          notification.type === 'success' ? 'bg-green-500' : 
          notification.type === 'error' ? 'bg-red-500' : 
          notification.type === 'warning' ? 'bg-yellow-500' : 
          notification.type === 'info' ? 'bg-blue-500' : 'bg-purple-500'
        }`}>
          <span>
            {notification.type === 'success' ? '✅' : 
             notification.type === 'error' ? '❌' : 
             notification.type === 'warning' ? '⚠️' : 
             notification.type === 'info' ? 'ℹ️' : '💬'}
          </span>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default ClientCommunication;