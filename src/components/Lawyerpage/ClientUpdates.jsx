import React, { useState, useEffect } from 'react';
import * as yup from 'yup';
import Colors from '../../stayles/Colors';

const ClientUpdates = () => {
  const initialUpdates = [
    {
      id: 1,
      clientId: 1,
      clientName: 'Rajesh Kumar',
      caseNumber: 'CIV-2023-001',
      updateType: 'Hearing',
      title: 'Hearing Scheduled',
      description: 'Next hearing scheduled for January 20, 2024 at 10:30 AM',
      date: '2024-01-10',
      status: 'Unread',
      priority: 'High',
      actionRequired: true,
      actionText: 'Submit documents by Jan 18'
    },
    {
      id: 2,
      clientId: 2,
      clientName: 'Priya Sharma',
      caseNumber: 'CRI-2023-015',
      updateType: 'Document',
      title: 'Document Submission',
      description: 'Court has requested additional evidence documents',
      date: '2024-01-12',
      status: 'Read',
      priority: 'High',
      actionRequired: true,
      actionText: 'Upload documents to portal'
    },
    {
      id: 3,
      clientId: 3,
      clientName: 'Amit Patel',
      caseNumber: 'CORP-2023-008',
      updateType: 'Settlement',
      title: 'Case Settled',
      description: 'Case has been settled out of court. Final papers signed.',
      date: '2024-01-08',
      status: 'Read',
      priority: 'Medium',
      actionRequired: false,
      actionText: 'No action required'
    },
    {
      id: 4,
      clientId: 4,
      clientName: 'Sunita Reddy',
      caseNumber: 'FAM-2023-005',
      updateType: 'Order',
      title: 'Interim Order Issued',
      description: 'Court has issued interim order in favor of client',
      date: '2024-01-09',
      status: 'Unread',
      priority: 'Medium',
      actionRequired: false,
      actionText: 'Review order details'
    },
    {
      id: 5,
      clientId: 5,
      clientName: 'Vikram Singh',
      caseNumber: 'PROP-2023-012',
      updateType: 'Payment',
      title: 'Payment Due',
      description: 'Next installment payment is due by January 25, 2024',
      date: '2024-01-11',
      status: 'Unread',
      priority: 'High',
      actionRequired: true,
      actionText: 'Process payment'
    },
    {
      id: 6,
      clientId: 1,
      clientName: 'Rajesh Kumar',
      caseNumber: 'CIV-2023-001',
      updateType: 'Adjournment',
      title: 'Hearing Adjourned',
      description: 'Hearing adjourned to February 5, 2024 at defendant\'s request',
      date: '2024-01-15',
      status: 'Unread',
      priority: 'Medium',
      actionRequired: true,
      actionText: 'Inform client about new date'
    },
    {
      id: 7,
      clientId: 2,
      clientName: 'Priya Sharma',
      caseNumber: 'CRI-2023-015',
      updateType: 'Evidence',
      title: 'New Evidence Submitted',
      description: 'New evidence submitted by prosecution. Review required.',
      date: '2024-01-16',
      status: 'Read',
      priority: 'High',
      actionRequired: true,
      actionText: 'Review evidence and prepare response'
    },
    {
      id: 8,
      clientId: 3,
      clientName: 'Amit Patel',
      caseNumber: 'CORP-2023-008',
      updateType: 'Document',
      title: 'Final Papers Filed',
      description: 'All settlement papers have been filed with the court',
      date: '2024-01-17',
      status: 'Read',
      priority: 'Low',
      actionRequired: false,
      actionText: 'No action required'
    },
    {
      id: 9,
      clientId: 4,
      clientName: 'Sunita Reddy',
      caseNumber: 'FAM-2023-005',
      updateType: 'Hearing',
      title: 'Next Hearing Scheduled',
      description: 'Next custody hearing scheduled for February 10, 2024',
      date: '2024-01-18',
      status: 'Unread',
      priority: 'Medium',
      actionRequired: true,
      actionText: 'Prepare witness statements'
    },
    {
      id: 10,
      clientId: 5,
      clientName: 'Vikram Singh',
      caseNumber: 'PROP-2023-012',
      updateType: 'Court Order',
      title: 'Survey Report Ordered',
      description: 'Court has ordered property survey report',
      date: '2024-01-19',
      status: 'Unread',
      priority: 'Medium',
      actionRequired: true,
      actionText: 'Arrange for property survey'
    },
    {
      id: 11,
      clientId: 1,
      clientName: 'Rajesh Kumar',
      caseNumber: 'CIV-2023-001',
      updateType: 'Evidence',
      title: 'Expert Witness Report',
      description: 'Expert witness report received. Favorable to our case.',
      date: '2024-01-20',
      status: 'Read',
      priority: 'High',
      actionRequired: false,
      actionText: 'File report with court'
    }
  ];

  // Yup validation schema
  const updateSchema = yup.object().shape({
    clientId: yup
      .string()
      .required('Please select a client'),
    updateType: yup
      .string()
      .required('Update type is required'),
    title: yup
      .string()
      .required('Title is required')
      .min(5, 'Title must be at least 5 characters')
      .max(100, 'Title cannot exceed 100 characters'),
    description: yup
      .string()
      .required('Description is required')
      .min(10, 'Description must be at least 10 characters')
      .max(500, 'Description cannot exceed 500 characters'),
    priority: yup
      .string()
      .required('Priority is required'),
    actionText: yup
      .string()
      .max(100, 'Action text cannot exceed 100 characters')
  });

  const clients = [
    { id: 1, name: 'Rajesh Kumar', caseNumber: 'CIV-2023-001' },
    { id: 2, name: 'Priya Sharma', caseNumber: 'CRI-2023-015' },
    { id: 3, name: 'Amit Patel', caseNumber: 'CORP-2023-008' },
    { id: 4, name: 'Sunita Reddy', caseNumber: 'FAM-2023-005' },
    { id: 5, name: 'Vikram Singh', caseNumber: 'PROP-2023-012' }
  ];

  const [updates, setUpdates] = useState(initialUpdates);
  const [filteredUpdates, setFilteredUpdates] = useState(initialUpdates);
  const [openNewUpdate, setOpenNewUpdate] = useState(false);
  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const [newUpdate, setNewUpdate] = useState({
    clientId: '',
    updateType: 'Hearing',
    title: '',
    description: '',
    priority: 'Medium',
    actionRequired: false,
    actionText: ''
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredUpdates.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUpdates = filteredUpdates.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    filterUpdates();
    setCurrentPage(1);
  }, [searchTerm, filterType, filterStatus, updates]);

  const filterUpdates = () => {
    let filtered = [...updates];

    if (searchTerm) {
      filtered = filtered.filter(update =>
        update.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        update.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        update.caseNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(update => update.updateType === filterType);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(update => update.status === filterStatus);
    }

    setFilteredUpdates(filtered);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate form using Yup
      await updateSchema.validate(newUpdate, { abortEarly: false });
      
      const client = clients.find(c => c.id === parseInt(newUpdate.clientId));
      const newUpdateObj = {
        id: updates.length + 1,
        clientId: newUpdate.clientId,
        clientName: client?.name || 'Unknown Client',
        caseNumber: client?.caseNumber || 'N/A',
        updateType: newUpdate.updateType,
        title: newUpdate.title,
        description: newUpdate.description,
        date: new Date().toISOString().split('T')[0],
        status: 'Unread',
        priority: newUpdate.priority,
        actionRequired: newUpdate.actionRequired,
        actionText: newUpdate.actionText || 'No action required'
      };

      setUpdates(prev => [newUpdateObj, ...prev]);
      setNewUpdate({
        clientId: '',
        updateType: 'Hearing',
        title: '',
        description: '',
        priority: 'Medium',
        actionRequired: false,
        actionText: ''
      });
      setOpenNewUpdate(false);
      showNotification('Update added successfully', 'success');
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

  const handleMarkAsRead = (id) => {
    setUpdates(prev => prev.map(update =>
      update.id === id ? { ...update, status: 'Read' } : update
    ));
    showNotification('Marked as read', 'success');
  };

  const handleMarkAllAsRead = () => {
    setUpdates(prev => prev.map(update => ({ ...update, status: 'Read' })));
    showNotification('All updates marked as read', 'success');
  };

  const handleUpdateAction = (id, completed = true) => {
    if (completed) {
      setUpdates(prev => prev.map(update =>
        update.id === id ? { 
          ...update, 
          actionRequired: false,
          status: 'Read',
          actionText: 'Action completed'
        } : update
      ));
      showNotification('Action marked as completed', 'success');
    }
  };

  const getUpdateTypeIcon = (type) => {
    switch(type) {
      case 'Hearing': return '⚖️';
      case 'Document': return '📄';
      case 'Settlement': return '🤝';
      case 'Order': return '📜';
      case 'Payment': return '💰';
      case 'Adjournment': return '⏸️';
      case 'Evidence': return '🔍';
      case 'Court Order': return '⚖️';
      default: return '📢';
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

  const getUpdateTypeColor = (type) => {
    switch(type) {
      case 'Hearing': return Colors.deepTeal;
      case 'Document': return '#9b59b6';
      case 'Settlement': return Colors.lightTeal;
      case 'Order': return '#f39c12';
      case 'Payment': return '#e67e22';
      case 'Adjournment': return Colors.smokyGray;
      case 'Evidence': return Colors.deepAqua;
      case 'Court Order': return Colors.deepBlue;
      default: return Colors.gray;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Unread': return Colors.deepTeal;
      case 'Read': return Colors.lightTeal;
      default: return Colors.smokyGray;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewUpdate(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const stats = {
    total: updates.length,
    unread: updates.filter(u => u.status === 'Unread').length,
    actionRequired: updates.filter(u => u.actionRequired).length,
    highPriority: updates.filter(u => u.priority === 'High').length,
    hearings: updates.filter(u => u.updateType === 'Hearing').length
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
          <span>📢</span> Client Updates
        </h1>
        <p className="mb-6 opacity-90" style={{ color: Colors.deepBlueShade }}>
          Track case updates and client notifications
        </p>
        
        {/* Stats Cards with MyClients styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
          {/* Total Updates */}
          <div 
            className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-pointer"
            onClick={() => {
              setFilterStatus('all');
              setFilterType('all');
              showNotification('Showing all updates', 'info');
            }}
          >
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>📢</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Total Updates
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.total}</p>
          </div>
          
          {/* Unread Updates */}
          <div 
            className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-pointer"
            onClick={() => {
              setFilterStatus('Unread');
              showNotification('Showing unread updates only', 'info');
            }}
          >
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>📨</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Unread Updates
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.unread}</p>
          </div>
          
          {/* Action Required */}
          <div 
            className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-pointer"
            onClick={() => {
              const actionRequiredUpdates = updates.filter(u => u.actionRequired);
              showNotification(`${actionRequiredUpdates.length} updates require action`, 'warning');
            }}
          >
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>⚡</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Action Required
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.actionRequired}</p>
          </div>
          
          {/* High Priority */}
          <div 
            className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-pointer"
            onClick={() => {
              setFilterType('Hearing');
              showNotification('Showing hearing updates', 'info');
            }}
          >
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>⚖️</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              Hearings
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.hearings}</p>
          </div>
          
          {/* High Priority */}
          <div 
            className="bg-white p-5 rounded-xl shadow-md text-center transition-transform hover:-translate-y-1 cursor-pointer"
            onClick={() => {
              showNotification(`${stats.highPriority} high priority updates`, 'warning');
            }}
          >
            <div className="text-3xl mb-3" style={{ color: Colors.deepTeal }}>🚨</div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: Colors.smokyGray }}>
              High Priority
            </h3>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.highPriority}</p>
          </div>
        </div>
      </div>

      {/* Action Bar with MyClients styling */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-6" style={{ border: `1px solid ${Colors.lightGray}` }}>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap gap-3">
            <button 
              className="px-5 py-2.5 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md"
              style={{ 
                backgroundColor: Colors.deepTeal,
                boxShadow: `0 2px 5px ${Colors.deepTeal}30`
              }}
              onClick={() => setOpenNewUpdate(true)}
            >
              <span>➕</span> Add Update
            </button>
            <button 
              className="px-5 py-2.5 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ 
                backgroundColor: Colors.deepAqua,
                boxShadow: `0 2px 5px ${Colors.deepAqua}30`
              }}
              onClick={handleMarkAllAsRead}
              disabled={stats.unread === 0}
            >
              <span>📨</span> Mark All Read
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Search updates..."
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
              <option value="Hearing">Hearing</option>
              <option value="Document">Document</option>
              <option value="Settlement">Settlement</option>
              <option value="Order">Order</option>
              <option value="Payment">Payment</option>
              <option value="Adjournment">Adjournment</option>
              <option value="Evidence">Evidence</option>
              <option value="Court Order">Court Order</option>
              <option value="Other">Other</option>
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
              <option value="Unread">Unread</option>
              <option value="Read">Read</option>
            </select>
          </div>
        </div>
      </div>

      {/* Updates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {currentUpdates.map((update) => (
          <div 
            key={update.id} 
            className="bg-white rounded-xl shadow-md p-5 transition-all hover:-translate-y-2 cursor-pointer border"
            style={{ 
              borderLeft: `5px solid ${getUpdateTypeColor(update.updateType)}`,
              borderColor: Colors.lightGray
            }}
            onClick={() => {
              setSelectedUpdate(update);
              if (update.status === 'Unread') {
                handleMarkAsRead(update.id);
              }
            }}
          >
            {/* Unread Badge */}
            {update.status === 'Unread' && (
              <div className="absolute -left-2 -top-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md"
                style={{ backgroundColor: Colors.deepTeal }}>
                !
              </div>
            )}
            
            {/* Action Required Badge */}
            {update.actionRequired && (
              <div className="absolute -right-2 -top-2 px-3 py-1 rounded-full text-xs font-bold text-white shadow-md"
                style={{ backgroundColor: Colors.red }}>
                Action Required
              </div>
            )}
            
            <div className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{getUpdateTypeIcon(update.updateType)}</span>
                    <span className="font-semibold" style={{ color: Colors.deepBlue }}>{update.clientName}</span>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>
                      {update.caseNumber}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ color: Colors.deepBlue }}>{update.title}</h3>
                </div>
                <span 
                  className="px-3 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
                  style={{ backgroundColor: getPriorityColor(update.priority) }}
                >
                  {update.priority}
                </span>
              </div>
            </div>
            
            <p className="text-sm mb-4 line-clamp-3" style={{ color: Colors.smokyGray }}>
              {update.description}
            </p>
            
            <div className="pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs" style={{ color: Colors.gray }}>
                    {formatDate(update.date)}
                  </div>
                  {update.actionRequired && (
                    <div className="text-xs font-semibold mt-1" style={{ color: Colors.red }}>
                      ⚡ {update.actionText}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
                    style={{ backgroundColor: getStatusColor(update.status) }}
                  >
                    {update.status}
                  </span>
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
                    style={{ backgroundColor: getUpdateTypeColor(update.updateType) }}
                  >
                    {update.updateType}
                  </span>
                </div>
              </div>
              
              {update.actionRequired && (
                <div className="mt-3">
                  <button 
                    className="w-full px-3 py-2 text-white rounded-lg text-sm font-medium transition-all hover:opacity-90 shadow-sm"
                    style={{ backgroundColor: Colors.lightTeal }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpdateAction(update.id, true);
                    }}
                  >
                    ✅ Mark Action Complete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-white p-4 rounded-xl shadow-md flex flex-wrap justify-center items-center gap-3" style={{ border: `1px solid ${Colors.lightGray}` }}>
          <span className="text-sm mr-4" style={{ color: Colors.smokyGray }}>
            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredUpdates.length)} of {filteredUpdates.length} updates
          </span>
          
          <button 
            className={`px-4 py-2 rounded border text-sm transition-all shadow-sm ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'}`}
            style={{ 
              borderColor: Colors.lightGray,
              backgroundColor: Colors.white,
              color: Colors.deepBlue
            }}
            onClick={handlePrevPage}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`px-4 py-2 rounded border text-sm transition-all shadow-sm ${currentPage === page ? 'text-white' : 'hover:-translate-y-0.5'}`}
              style={{ 
                borderColor: currentPage === page ? Colors.deepTeal : Colors.lightGray,
                backgroundColor: currentPage === page ? Colors.deepTeal : Colors.white,
                color: currentPage === page ? Colors.white : Colors.deepBlue
              }}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
          
          <button 
            className={`px-4 py-2 rounded border text-sm transition-all shadow-sm ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'}`}
            style={{ 
              borderColor: Colors.lightGray,
              backgroundColor: Colors.white,
              color: Colors.deepBlue
            }}
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {/* New Update Dialog */}
      {openNewUpdate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto" style={{ border: `1px solid ${Colors.lightGray}` }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: Colors.deepBlue }}>
              <span>➕</span> Add Client Update
            </h2>
            <form onSubmit={handleAddUpdate}>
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
                    value={newUpdate.clientId}
                    onChange={handleInputChange}
                  >
                    <option value="">Choose a client</option>
                    {clients.map(client => (
                      <option key={client.id} value={client.id}>
                        {client.name} ({client.caseNumber})
                      </option>
                    ))}
                  </select>
                  {formErrors.clientId && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.clientId}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Update Type *
                  </label>
                  <select
                    name="updateType"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                      formErrors.updateType 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.updateType ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newUpdate.updateType}
                    onChange={handleInputChange}
                  >
                    <option value="Hearing">Hearing</option>
                    <option value="Document">Document</option>
                    <option value="Settlement">Settlement</option>
                    <option value="Order">Order</option>
                    <option value="Payment">Payment</option>
                    <option value="Adjournment">Adjournment</option>
                    <option value="Evidence">Evidence</option>
                    <option value="Court Order">Court Order</option>
                    <option value="Other">Other</option>
                  </select>
                  {formErrors.updateType && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.updateType}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                      formErrors.title 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.title ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newUpdate.title}
                    onChange={handleInputChange}
                    placeholder="Brief title of the update"
                  />
                  {formErrors.title && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.title}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                    Description *
                  </label>
                  <textarea
                    name="description"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm min-h-[120px] ${
                      formErrors.description 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                        : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                    style={{ 
                      borderColor: formErrors.description ? Colors.red : Colors.lightGray,
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue
                    }}
                    value={newUpdate.description}
                    onChange={handleInputChange}
                    placeholder="Detailed description of the update"
                  />
                  {formErrors.description && (
                    <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.description}</p>
                  )}
                  <div className="text-sm mt-1" style={{ color: Colors.gray }}>
                    {newUpdate.description.length}/500 characters
                  </div>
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
                    value={newUpdate.priority}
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

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="actionRequired"
                    name="actionRequired"
                    checked={newUpdate.actionRequired}
                    onChange={handleInputChange}
                    className="w-5 h-5 rounded border-2"
                    style={{ 
                      borderColor: Colors.lightGray,
                      backgroundColor: Colors.white
                    }}
                  />
                  <label htmlFor="actionRequired" className="text-sm font-semibold" style={{ color: Colors.deepBlue }}>
                    Action Required
                  </label>
                </div>

                {newUpdate.actionRequired && (
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                      Action Text
                    </label>
                    <input
                      type="text"
                      name="actionText"
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all shadow-sm ${
                        formErrors.actionText 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                          : 'border-gray-200 focus:border-blue-600 focus:ring-blue-100'
                      }`}
                      style={{ 
                        borderColor: formErrors.actionText ? Colors.red : Colors.lightGray,
                        backgroundColor: Colors.white,
                        color: Colors.deepBlue
                      }}
                      value={newUpdate.actionText}
                      onChange={handleInputChange}
                      placeholder="What action is required?"
                    />
                    {formErrors.actionText && (
                      <p className="text-sm mt-1" style={{ color: Colors.red }}>{formErrors.actionText}</p>
                    )}
                  </div>
                )}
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
                    setOpenNewUpdate(false);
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
                  <span>📤</span> Add Update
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
             notification.type === 'info' ? 'ℹ️' : '📢'}
          </span>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default ClientUpdates;