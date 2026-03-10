import React, { useState, useEffect } from 'react';
import Colors from '../../stayles/Colors';

const MyClients = () => {
  const initialClients = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh@example.com',
      phone: '+91 9876543210',
      caseType: 'Civil',
      caseNumber: 'CIV-2023-001',
      status: 'Active',
      lastContact: '2024-01-10',
      nextHearing: '2024-01-20',
      address: '123 MG Road, Delhi',
      notes: 'Important client, prefers email communication'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '+91 9876543211',
      caseType: 'Criminal',
      caseNumber: 'CRI-2023-015',
      status: 'Active',
      lastContact: '2024-01-12',
      nextHearing: '2024-01-25',
      address: '456 Park Street, Mumbai',
      notes: 'Follow up needed on documents'
    },
    {
      id: 3,
      name: 'Amit Patel',
      email: 'amit@example.com',
      phone: '+91 9876543212',
      caseType: 'Corporate',
      caseNumber: 'CORP-2023-008',
      status: 'Closed',
      lastContact: '2023-12-15',
      nextHearing: null,
      address: '789 Business Bay, Bangalore',
      notes: 'Case settled successfully'
    },
    {
      id: 4,
      name: 'Sunita Reddy',
      email: 'sunita@example.com',
      phone: '+91 9876543213',
      caseType: 'Family',
      caseNumber: 'FAM-2023-005',
      status: 'Active',
      lastContact: '2024-01-08',
      nextHearing: '2024-02-05',
      address: '321 Lake View, Chennai',
      notes: 'Sensitive case, handle carefully'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      phone: '+91 9876543214',
      caseType: 'Property',
      caseNumber: 'PROP-2023-012',
      status: 'Inactive',
      lastContact: '2023-11-30',
      nextHearing: null,
      address: '654 Hillside, Pune',
      notes: 'Awaiting client response'
    },
    {
      id: 6,
      name: 'Rahul Mehta',
      email: 'rahul@example.com',
      phone: '+91 9876543215',
      caseType: 'Civil',
      caseNumber: 'CIV-2023-003',
      status: 'Active',
      lastContact: '2024-01-14',
      nextHearing: '2024-02-10',
      address: '987 Gandhi Road, Ahmedabad',
      notes: 'Regular updates needed'
    },
    {
      id: 7,
      name: 'Sneha Joshi',
      email: 'sneha@example.com',
      phone: '+91 9876543216',
      caseType: 'Criminal',
      caseNumber: 'CRI-2023-020',
      status: 'Active',
      lastContact: '2024-01-13',
      nextHearing: '2024-01-30',
      address: '741 Temple Street, Varanasi',
      notes: 'Bail hearing upcoming'
    },
    {
      id: 8,
      name: 'Arun Gupta',
      email: 'arun@example.com',
      phone: '+91 9876543217',
      caseType: 'Corporate',
      caseNumber: 'CORP-2023-012',
      status: 'Active',
      lastContact: '2024-01-11',
      nextHearing: '2024-02-15',
      address: '852 Tech Park, Hyderabad',
      notes: 'Merger documentation pending'
    }
  ];

  // Validation functions
  const validateClientForm = (data) => {
    const errors = {};
    
    if (!data.name || data.name.trim() === '') {
      errors.name = 'Name is required';
    } else if (data.name.length < 3) {
      errors.name = 'Name must be at least 3 characters';
    }
    
    if (!data.email || data.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!isValidEmail(data.email)) {
      errors.email = 'Invalid email format';
    }
    
    if (!data.phone || data.phone.trim() === '') {
      errors.phone = 'Phone is required';
    } else if (!isValidPhone(data.phone)) {
      errors.phone = 'Invalid phone number format';
    }
    
    if (!data.caseNumber || data.caseNumber.trim() === '') {
      errors.caseNumber = 'Case number is required';
    } else if (data.caseNumber.length < 5) {
      errors.caseNumber = 'Case number must be at least 5 characters';
    }
    
    if (!data.address || data.address.trim() === '') {
      errors.address = 'Address is required';
    } else if (data.address.length < 10) {
      errors.address = 'Address must be at least 10 characters';
    }
    
    return errors;
  };

  const validateMessageForm = (data) => {
    const errors = {};
    
    if (!data.subject || data.subject.trim() === '') {
      errors.subject = 'Subject is required';
    } else if (data.subject.length < 5) {
      errors.subject = 'Subject must be at least 5 characters';
    }
    
    if (!data.message || data.message.trim() === '') {
      errors.message = 'Message is required';
    } else if (data.message.length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }
    
    return errors;
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPhone = (phone) => {
    const phoneRegex = /^[\+]?[1-9][\d\s\-\(\)]{8,20}$/;
    return phoneRegex.test(phone);
  };

  const [clients, setClients] = useState(initialClients);
  const [filteredClients, setFilteredClients] = useState(initialClients);
  const [openDialog, setOpenDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openMessageDialog, setOpenMessageDialog] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCaseType, setFilterCaseType] = useState('all');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [formErrors, setFormErrors] = useState({});
  const [messageErrors, setMessageErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  // Message state
  const [messageData, setMessageData] = useState({
    clientId: '',
    clientName: '',
    messageType: 'Email',
    subject: '',
    message: '',
    priority: 'Medium'
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    caseType: 'Civil',
    caseNumber: '',
    status: 'Active',
    address: '',
    notes: ''
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentClients = filteredClients.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    filterClients();
    setCurrentPage(1);
  }, [searchTerm, filterStatus, filterCaseType, clients]);

  const filterClients = () => {
    let filtered = [...clients];

    if (searchTerm) {
      filtered = filtered.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.caseNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(client => client.status === filterStatus);
    }

    if (filterCaseType !== 'all') {
      filtered = filtered.filter(client => client.caseType === filterCaseType);
    }

    setFilteredClients(filtered);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleOpenDialog = (client = null) => {
    setFormErrors({});
    if (client) {
      setFormData({
        name: client.name,
        email: client.email,
        phone: client.phone,
        caseType: client.caseType,
        caseNumber: client.caseNumber,
        status: client.status,
        address: client.address,
        notes: client.notes
      });
      setSelectedClient(client.id);
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        caseType: 'Civil',
        caseNumber: '',
        status: 'Active',
        address: '',
        notes: ''
      });
      setSelectedClient(null);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedClient(null);
    setFormErrors({});
  };

  const handleOpenViewDialog = (client) => {
    setSelectedClient(client);
    setOpenViewDialog(true);
  };

  const handleCloseViewDialog = () => {
    setOpenViewDialog(false);
    setSelectedClient(null);
  };

  const handleOpenMessageDialog = (client) => {
    setMessageErrors({});
    setMessageData({
      clientId: client.id,
      clientName: client.name,
      messageType: 'Email',
      subject: '',
      message: '',
      priority: 'Medium'
    });
    setOpenMessageDialog(true);
  };

  const handleCloseMessageDialog = () => {
    setOpenMessageDialog(false);
    setMessageData({
      clientId: '',
      clientName: '',
      messageType: 'Email',
      subject: '',
      message: '',
      priority: 'Medium'
    });
    setMessageErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleMessageInputChange = (e) => {
    const { name, value } = e.target;
    setMessageData(prev => ({
      ...prev,
      [name]: value
    }));
    if (messageErrors[name]) {
      setMessageErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const errors = validateClientForm(formData);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showNotification('Please fix the validation errors', 'error');
      setIsSubmitting(false);
      return;
    }

    if (selectedClient) {
      setClients(prev => prev.map(client =>
        client.id === selectedClient ? { 
          ...formData, 
          id: selectedClient,
          lastContact: client.lastContact,
          nextHearing: client.nextHearing
        } : client
      ));
      showNotification('Client updated successfully', 'success');
    } else {
      const newClient = {
        ...formData,
        id: clients.length + 1,
        lastContact: new Date().toISOString().split('T')[0],
        nextHearing: null
      };
      setClients(prev => [...prev, newClient]);
      showNotification('Client added successfully', 'success');
    }
    
    handleCloseDialog();
    setIsSubmitting(false);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const errors = validateMessageForm(messageData);
    if (Object.keys(errors).length > 0) {
      setMessageErrors(errors);
      showNotification('Please fix the validation errors', 'error');
      setIsSubmitting(false);
      return;
    }

    console.log('Sending message:', messageData);
    
    setClients(prev => prev.map(client =>
      client.id === messageData.clientId ? { 
        ...client, 
        lastContact: new Date().toISOString().split('T')[0]
      } : client
    ));
    
    showNotification(`Message sent to ${messageData.clientName} via ${messageData.messageType}`, 'success');
    handleCloseMessageDialog();
    setIsSubmitting(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      setClients(prev => prev.filter(client => client.id !== id));
      showNotification('Client deleted successfully', 'success');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return Colors.lightTeal;
      case 'Inactive': return Colors.smokyGray;
      case 'Closed': return Colors.gray;
      default: return Colors.deepBlueShade;
    }
  };

  const getCaseTypeColor = (caseType) => {
    switch (caseType) {
      case 'Civil': return Colors.deepTeal;
      case 'Criminal': return Colors.red;
      case 'Family': return '#9b59b6';
      case 'Corporate': return '#f39c12';
      case 'Property': return Colors.lightTeal;
      default: return Colors.deepBlueShade;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const stats = {
    total: clients.length,
    active: clients.filter(c => c.status === 'Active').length,
    closed: clients.filter(c => c.status === 'Closed').length,
    civil: clients.filter(c => c.caseType === 'Civil').length,
    criminal: clients.filter(c => c.caseType === 'Criminal').length,
    upcoming: clients.filter(c => c.nextHearing && new Date(c.nextHearing) > new Date()).length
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
    <div className="min-h-screen bg-gray-50 p-5">
      {/* Header */}
      <div className="bg-blue-900 text-white p-6 rounded-xl shadow-lg mb-6">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <span>👥</span> My Clients
        </h1>
        <p className="text-blue-200 mb-6 opacity-90">Manage your client directory and case information</p>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>👥</div>
            <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Total Clients</h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepTeal }}>{stats.total}</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.lightTeal }}>✅</div>
            <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Active Cases</h3>
            <p className="text-2xl font-bold" style={{ color: Colors.lightTeal }}>{stats.active}</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepAqua }}>⚖️</div>
            <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Upcoming Hearings</h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepAqua }}>{stats.upcoming}</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-default">
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>📊</div>
            <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wider mb-2">Civil Cases</h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepTeal }}>{stats.civil}</p>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <button 
            className="px-6 py-3 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md"
            style={{ backgroundColor: Colors.deepTeal }}
            onClick={() => handleOpenDialog()}
          >
            <span>➕</span> Add New Client
          </button>

          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Search clients..."
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '250px' }}
            />
            
            <select 
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 cursor-pointer transition-all shadow-sm min-w-[150px]"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Closed">Closed</option>
            </select>

            <select 
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 cursor-pointer transition-all shadow-sm min-w-[150px]"
              value={filterCaseType}
              onChange={(e) => setFilterCaseType(e.target.value)}
            >
              <option value="all">All Case Types</option>
              <option value="Civil">Civil</option>
              <option value="Criminal">Criminal</option>
              <option value="Family">Family</option>
              <option value="Corporate">Corporate</option>
              <option value="Property">Property</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Clients Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="px-5 py-4 text-left font-semibold">Client Name</th>
                <th className="px-5 py-4 text-left font-semibold">Contact</th>
                <th className="px-5 py-4 text-left font-semibold">Case Type</th>
                <th className="px-5 py-4 text-left font-semibold">Case Number</th>
                <th className="px-5 py-4 text-left font-semibold">Status</th>
                <th className="px-5 py-4 text-left font-semibold">Last Contact</th>
                <th className="px-5 py-4 text-left font-semibold">Next Hearing</th>
                <th className="px-5 py-4 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentClients.map((client) => (
                <tr key={client.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-semibold" style={{ color: Colors.deepBlue }}>{client.name}</div>
                    <div className="text-sm text-gray-600 mt-1">{client.email}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div>{client.phone}</div>
                    <div className="text-sm text-gray-600 mt-1 truncate max-w-xs">
                      {client.address}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-white shadow-sm"
                      style={{ backgroundColor: getCaseTypeColor(client.caseType) }}>
                      {client.caseType}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold" style={{ color: Colors.deepBlue }}>{client.caseNumber}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-white shadow-sm"
                      style={{ backgroundColor: getStatusColor(client.status) }}>
                      {client.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">{formatDate(client.lastContact)}</td>
                  <td className="px-5 py-4">
                    {client.nextHearing ? (
                      <span className="font-semibold" style={{ color: Colors.deepAqua }}>
                        {formatDate(client.nextHearing)}
                      </span>
                    ) : (
                      <span className="text-gray-500">No hearing scheduled</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button 
                        className="p-2 rounded-md hover:bg-blue-100 transition-all hover:scale-110 shadow-sm"
                        style={{ color: Colors.deepTeal }}
                        title="View Details"
                        onClick={() => handleOpenViewDialog(client)}
                      >
                        👁️
                      </button>
                      <button 
                        className="p-2 rounded-md hover:bg-blue-100 transition-all hover:scale-110 shadow-sm"
                        style={{ color: Colors.deepTeal }}
                        title="Edit"
                        onClick={() => handleOpenDialog(client)}
                      >
                        ✏️
                      </button>
                      <button 
                        className="p-2 rounded-md hover:bg-blue-100 transition-all hover:scale-110 shadow-sm"
                        style={{ color: Colors.deepTeal }}
                        title="Send Message"
                        onClick={() => handleOpenMessageDialog(client)}
                      >
                        💬
                      </button>
                      <button 
                        className="p-2 rounded-md hover:bg-red-100 transition-all hover:scale-110 shadow-sm"
                        style={{ color: Colors.red }}
                        title="Delete"
                        onClick={() => handleDelete(client.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-wrap justify-center items-center gap-3 border border-gray-200">
        <span className="text-gray-600 text-sm mr-4">
          Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredClients.length)} of {filteredClients.length} clients
        </span>
        
        <button 
          className={`px-4 py-2 rounded border text-sm transition-all shadow-sm ${currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-blue-900 border-gray-300 hover:bg-blue-50 hover:border-blue-500 hover:-translate-y-0.5'}`}
          onClick={handlePrevPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            className={`px-4 py-2 rounded border text-sm transition-all shadow-sm ${currentPage === page 
              ? 'bg-blue-700 text-white border-blue-700' 
              : 'bg-white text-blue-900 border-gray-300 hover:bg-blue-50 hover:border-blue-500 hover:-translate-y-0.5'}`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}
        
        <button 
          className={`px-4 py-2 rounded border text-sm transition-all shadow-sm ${currentPage === totalPages 
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
            : 'bg-white text-blue-900 border-gray-300 hover:bg-blue-50 hover:border-blue-500 hover:-translate-y-0.5'}`}
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      {/* Add/Edit Client Dialog */}
      {openDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto mx-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: Colors.deepBlue }}>
              <span>{selectedClient ? '✏️' : '➕'}</span>
              {selectedClient ? 'Edit Client' : 'Add New Client'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${formErrors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                  />
                  {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${formErrors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                  />
                  {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${formErrors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9876543210"
                  />
                  {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Case Type *
                  </label>
                  <select
                    name="caseType"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                    value={formData.caseType}
                    onChange={handleInputChange}
                  >
                    <option value="Civil">Civil</option>
                    <option value="Criminal">Criminal</option>
                    <option value="Family">Family</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Property">Property</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Case Number *
                  </label>
                  <input
                    type="text"
                    name="caseNumber"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${formErrors.caseNumber ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={formData.caseNumber}
                    onChange={handleInputChange}
                    placeholder="CIV-2023-001"
                  />
                  {formErrors.caseNumber && <p className="text-red-500 text-xs mt-1">{formErrors.caseNumber}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Status *
                  </label>
                  <select
                    name="status"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Address *
                  </label>
                  <textarea
                    name="address"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${formErrors.address ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={formData.address}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="123 Main Street, City, State, PIN"
                  />
                  {formErrors.address && <p className="text-red-500 text-xs mt-1">{formErrors.address}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Add important notes about the client..."
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
                <button 
                  type="button" 
                  className="px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm hover:-translate-y-0.5"
                  style={{ backgroundColor: Colors.smokyGray, color: 'white' }}
                  onClick={handleCloseDialog}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ backgroundColor: Colors.deepTeal, color: 'white' }}
                  disabled={isSubmitting}
                >
                  {isSubmitting && (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  )}
                  {selectedClient ? 'Update Client' : 'Add Client'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Send Message Dialog */}
      {openMessageDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto mx-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: Colors.deepBlue }}>
              <span>💬</span> Send Message to {messageData.clientName}
            </h2>
            <form onSubmit={handleSendMessage}>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                      Message Type
                    </label>
                    <select
                      name="messageType"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                      value={messageData.messageType}
                      onChange={handleMessageInputChange}
                    >
                      <option value="Email">Email</option>
                      <option value="SMS">SMS</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Call">Call</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                      Priority
                    </label>
                    <select
                      name="priority"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                      value={messageData.priority}
                      onChange={handleMessageInputChange}
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${messageErrors.subject ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={messageData.subject}
                    onChange={handleMessageInputChange}
                    placeholder="Case Update or Important Information"
                  />
                  {messageErrors.subject && <p className="text-red-500 text-xs mt-1">{messageErrors.subject}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${messageErrors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'}`}
                    value={messageData.message}
                    onChange={handleMessageInputChange}
                    placeholder="Type your message here..."
                    rows="6"
                  />
                  {messageErrors.message && <p className="text-red-500 text-xs mt-1">{messageErrors.message}</p>}
                </div>
              </div>
              
              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
                <button 
                  type="button" 
                  className="px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm hover:-translate-y-0.5"
                  style={{ backgroundColor: Colors.smokyGray, color: 'white' }}
                  onClick={handleCloseMessageDialog}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ backgroundColor: Colors.lightTeal, color: 'white' }}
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

      {/* View Details Dialog */}
      {openViewDialog && selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto mx-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: Colors.deepBlue }}>
              <span>👤</span> {selectedClient.name} - Client Details
            </h2>
            
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 mb-6" style={{ borderLeftColor: Colors.deepTeal, border: `1px solid ${Colors.lightGray}` }}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider text-white shadow-sm"
                    style={{ backgroundColor: getStatusColor(selectedClient.status) }}>
                    {selectedClient.status}
                  </span>
                  <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider text-white shadow-sm"
                    style={{ backgroundColor: getCaseTypeColor(selectedClient.caseType) }}>
                    {selectedClient.caseType}
                  </span>
                </div>
                <div className="text-lg font-semibold" style={{ color: Colors.deepTeal }}>
                  {selectedClient.caseNumber}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: Colors.smokyGray }}>
                    Email
                  </div>
                  <p className="text-base">
                    <a href={`mailto:${selectedClient.email}`} className="hover:underline" style={{ color: Colors.deepTeal }}>
                      {selectedClient.email}
                    </a>
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: Colors.smokyGray }}>
                    Phone
                  </div>
                  <p className="text-base">
                    <a href={`tel:${selectedClient.phone}`} className="hover:underline" style={{ color: Colors.deepTeal }}>
                      {selectedClient.phone}
                    </a>
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: Colors.smokyGray }}>
                    Last Contact
                  </div>
                  <p className="text-base" style={{ color: Colors.deepBlue }}>{formatDate(selectedClient.lastContact)}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: Colors.smokyGray }}>
                    Next Hearing
                  </div>
                  <p className="text-base font-semibold" style={{ color: selectedClient.nextHearing ? Colors.deepAqua : Colors.mediumGray }}>
                    {selectedClient.nextHearing ? formatDate(selectedClient.nextHearing) : 'Not scheduled'}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: Colors.smokyGray }}>
                    Address
                  </div>
                  <p className="text-base" style={{ color: Colors.deepBlue }}>{selectedClient.address}</p>
                </div>
                <div className="md:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: Colors.smokyGray }}>
                    Notes
                  </div>
                  <p className={`text-base ${!selectedClient.notes ? 'italic' : ''}`} style={{ color: selectedClient.notes ? Colors.deepBlue : Colors.mediumGray }}>
                    {selectedClient.notes || 'No notes available'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-end gap-3 pt-6 border-t border-gray-200">
              <button 
                className="px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm hover:-translate-y-0.5"
                style={{ backgroundColor: Colors.smokyGray, color: 'white' }}
                onClick={handleCloseViewDialog}
              >
                Close
              </button>
              <button 
                className="px-5 py-2.5 rounded-lg font-semibold transition-all hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: Colors.deepTeal, color: 'white' }}
                onClick={() => {
                  handleCloseViewDialog();
                  handleOpenDialog(selectedClient);
                }}
              >
                Edit Client
              </button>
              <button 
                className="px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: Colors.lightTeal, color: 'white' }}
                onClick={() => {
                  handleCloseViewDialog();
                  handleOpenMessageDialog(selectedClient);
                }}
              >
                💬 Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification.show && (
        <div className={`fixed bottom-6 right-6 p-5 rounded-lg shadow-lg text-white font-medium flex items-center gap-3 z-50 min-w-[350px] ${notification.type === 'success' ? 'bg-green-500' : notification.type === 'error' ? 'bg-red-500' : notification.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`}>
          <span>
            {notification.type === 'success' ? '✅' : 
             notification.type === 'error' ? '❌' : 
             notification.type === 'warning' ? '⚠️' : 'ℹ️'}
          </span>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default MyClients;