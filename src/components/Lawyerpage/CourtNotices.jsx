import React, { useState, useEffect } from 'react';

const CourtNotices = () => {
  // Mock data for demonstration
  const initialNotices = [
    {
      id: 1,
      caseNumber: 'CN-2023-001',
      title: 'Hearing Notice for Case #123',
      description: 'Preliminary hearing for civil suit',
      courtName: 'High Court Delhi',
      judgeName: 'Justice Sharma',
      hearingDate: '2024-01-15',
      hearingTime: '10:30 AM',
      noticeType: 'Hearing',
      priority: 'High',
      status: 'Pending',
      createdAt: '2024-01-01'
    },
    {
      id: 2,
      caseNumber: 'CN-2023-002',
      title: 'Order Copy Delivery',
      description: 'Interim order copy available',
      courtName: 'District Court Mumbai',
      judgeName: 'Justice Verma',
      hearingDate: '2024-01-10',
      hearingTime: '02:00 PM',
      noticeType: 'Order',
      priority: 'Medium',
      status: 'Acknowledged',
      createdAt: '2024-01-02'
    },
    {
      id: 3,
      caseNumber: 'CN-2023-003',
      title: 'Adjournment Request',
      description: 'Request for adjournment granted',
      courtName: 'Family Court Chennai',
      judgeName: 'Justice Reddy',
      hearingDate: '2024-01-20',
      hearingTime: '11:00 AM',
      noticeType: 'Adjournment',
      priority: 'Low',
      status: 'Rescheduled',
      createdAt: '2024-01-03'
    }
  ];

  const [notices, setNotices] = useState(initialNotices);
  const [filteredNotices, setFilteredNotices] = useState(initialNotices);
  const [openDialog, setOpenDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const [formData, setFormData] = useState({
    caseNumber: '',
    title: '',
    description: '',
    courtName: '',
    judgeName: '',
    hearingDate: '',
    hearingTime: '',
    noticeType: 'Hearing',
    priority: 'Medium',
    status: 'Pending'
  });

  // Styles
  const styles = {
    container: {
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      backgroundColor: '#f5f5f5',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px'
    },
    title: {
      color: '#333',
      margin: '0 0 10px 0',
      fontSize: '24px'
    },
    subtitle: {
      color: '#666',
      margin: '0 0 20px 0'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px',
      marginBottom: '20px'
    },
    statCard: {
      backgroundColor: 'white',
      padding: '15px',
      borderRadius: '6px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    statTitle: {
      color: '#666',
      fontSize: '14px',
      margin: '0 0 5px 0'
    },
    statValue: {
      fontSize: '24px',
      margin: '0',
      fontWeight: 'bold'
    },
    actionBar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      flexWrap: 'wrap',
      gap: '10px'
    },
    button: {
      padding: '10px 20px',
      backgroundColor: '#1976d2',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px'
    },
    secondaryButton: {
      padding: '10px 20px',
      backgroundColor: '#6c757d',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px'
    },
    searchInput: {
      padding: '8px 12px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      width: '200px'
    },
    select: {
      padding: '8px 12px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      backgroundColor: 'white'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    tableHeader: {
      backgroundColor: '#f8f9fa',
      borderBottom: '2px solid #dee2e6'
    },
    tableCell: {
      padding: '12px',
      borderBottom: '1px solid #dee2e6',
      textAlign: 'left'
    },
    tableRow: {
      '&:hover': {
        backgroundColor: '#f5f5f5'
      }
    },
    chip: {
      display: 'inline-block',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: 'bold'
    },
    dialogOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    dialog: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '8px',
      maxWidth: '600px',
      width: '90%',
      maxHeight: '90vh',
      overflow: 'auto'
    },
    dialogTitle: {
      margin: '0 0 20px 0',
      color: '#333'
    },
    formGroup: {
      marginBottom: '15px'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      color: '#555',
      fontWeight: 'bold'
    },
    input: {
      width: '100%',
      padding: '8px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      boxSizing: 'border-box'
    },
    textarea: {
      width: '100%',
      padding: '8px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      minHeight: '80px',
      resize: 'vertical'
    },
    dialogActions: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '10px',
      marginTop: '20px'
    },
    actionButtons: {
      display: 'flex',
      gap: '5px'
    },
    iconButton: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '5px',
      fontSize: '16px'
    },
    notification: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      padding: '15px 20px',
      borderRadius: '4px',
      color: 'white',
      zIndex: 1001,
      minWidth: '300px'
    },
    badge: {
      backgroundColor: '#dc3545',
      color: 'white',
      borderRadius: '50%',
      padding: '2px 6px',
      fontSize: '12px',
      marginLeft: '5px'
    }
  };

  // Filter notices based on search and filters
  useEffect(() => {
    let filtered = [...notices];

    if (searchTerm) {
      filtered = filtered.filter(notice =>
        notice.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notice.courtName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(notice => notice.noticeType === filterType);
    }

    if (filterPriority !== 'all') {
      filtered = filtered.filter(notice => notice.priority === filterPriority);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(notice => notice.status === filterStatus);
    }

    setFilteredNotices(filtered);
  }, [searchTerm, filterType, filterPriority, filterStatus, notices]);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleOpenDialog = (notice = null) => {
    if (notice) {
      setFormData({
        caseNumber: notice.caseNumber,
        title: notice.title,
        description: notice.description,
        courtName: notice.courtName,
        judgeName: notice.judgeName,
        hearingDate: notice.hearingDate,
        hearingTime: notice.hearingTime || '',
        noticeType: notice.noticeType,
        priority: notice.priority,
        status: notice.status
      });
      setSelectedNotice(notice.id);
    } else {
      setFormData({
        caseNumber: '',
        title: '',
        description: '',
        courtName: '',
        judgeName: '',
        hearingDate: '',
        hearingTime: '',
        noticeType: 'Hearing',
        priority: 'Medium',
        status: 'Pending'
      });
      setSelectedNotice(null);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedNotice(null);
  };

  const handleOpenViewDialog = (notice) => {
    setSelectedNotice(notice);
    setOpenViewDialog(true);
  };

  const handleCloseViewDialog = () => {
    setOpenViewDialog(false);
    setSelectedNotice(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (selectedNotice) {
      // Update notice
      setNotices(prev => prev.map(notice =>
        notice.id === selectedNotice ? { ...formData, id: selectedNotice } : notice
      ));
      showNotification('Notice updated successfully', 'success');
    } else {
      // Add new notice
      const newNotice = {
        ...formData,
        id: notices.length + 1,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setNotices(prev => [...prev, newNotice]);
      showNotification('Notice created successfully', 'success');
    }
    
    handleCloseDialog();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      setNotices(prev => prev.filter(notice => notice.id !== id));
      showNotification('Notice deleted successfully', 'success');
    }
  };

  const handleUpdateStatus = (id, status) => {
    setNotices(prev => prev.map(notice =>
      notice.id === id ? { ...notice, status } : notice
    ));
    showNotification('Status updated successfully', 'success');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return '#dc3545';
      case 'Medium': return '#ffc107';
      case 'Low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return '#28a745';
      case 'Acknowledged': return '#17a2b8';
      case 'Rescheduled': return '#ffc107';
      case 'Pending': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getUpcomingHearings = () => {
    const today = new Date();
    return notices.filter(notice => {
      const hearingDate = new Date(notice.hearingDate);
      const diffTime = hearingDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7 && diffDays >= 0 && notice.status !== 'Completed';
    });
  };

  const stats = {
    total: notices.length,
    pending: notices.filter(n => n.status === 'Pending').length,
    thisWeek: getUpcomingHearings().length,
    completed: notices.filter(n => n.status === 'Completed').length
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Court Notices</h1>
        <p style={styles.subtitle}>Manage and track all court notices and hearings</p>
        
        {/* Stats */}
        <div style={styles.statsContainer}>
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>Total Notices</h3>
            <p style={styles.statValue}>{stats.total}</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>Pending</h3>
            <p style={{...styles.statValue, color: '#dc3545'}}>{stats.pending}</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>This Week</h3>
            <p style={{...styles.statValue, color: '#ffc107'}}>
              {stats.thisWeek}
              {stats.thisWeek > 0 && <span style={styles.badge}>{stats.thisWeek}</span>}
            </p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>Completed</h3>
            <p style={{...styles.statValue, color: '#28a745'}}>{stats.completed}</p>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div style={styles.actionBar}>
        <button 
          style={styles.button}
          onClick={() => handleOpenDialog()}
        >
          + Add New Notice
        </button>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search notices..."
            style={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <select 
            style={styles.select} 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="Hearing">Hearing</option>
            <option value="Order">Order</option>
            <option value="Judgment">Judgment</option>
            <option value="Adjournment">Adjournment</option>
            <option value="Summons">Summons</option>
            <option value="Other">Other</option>
          </select>

          <select 
            style={styles.select} 
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select 
            style={styles.select} 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Acknowledged">Acknowledged</option>
            <option value="Rescheduled">Rescheduled</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Notices Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.tableCell}>Case Number</th>
              <th style={styles.tableCell}>Title</th>
              <th style={styles.tableCell}>Court</th>
              <th style={styles.tableCell}>Type</th>
              <th style={styles.tableCell}>Hearing Date</th>
              <th style={styles.tableCell}>Priority</th>
              <th style={styles.tableCell}>Status</th>
              <th style={styles.tableCell}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredNotices.map((notice) => (
              <tr key={notice.id} style={styles.tableRow}>
                <td style={styles.tableCell}>
                  <strong>{notice.caseNumber}</strong>
                </td>
                <td style={styles.tableCell}>{notice.title}</td>
                <td style={styles.tableCell}>{notice.courtName}</td>
                <td style={styles.tableCell}>
                  <span style={{
                    ...styles.chip,
                    backgroundColor: '#e9ecef',
                    color: '#495057'
                  }}>
                    {notice.noticeType}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  {formatDate(notice.hearingDate)}
                  {notice.hearingTime && (
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {notice.hearingTime}
                    </div>
                  )}
                </td>
                <td style={styles.tableCell}>
                  <span style={{
                    ...styles.chip,
                    backgroundColor: getPriorityColor(notice.priority),
                    color: 'white'
                  }}>
                    {notice.priority}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <span style={{
                    ...styles.chip,
                    backgroundColor: getStatusColor(notice.status),
                    color: 'white'
                  }}>
                    {notice.status}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <div style={styles.actionButtons}>
                    <button 
                      style={styles.iconButton}
                      title="View Details"
                      onClick={() => handleOpenViewDialog(notice)}
                    >
                      👁️
                    </button>
                    <button 
                      style={styles.iconButton}
                      title="Edit"
                      onClick={() => handleOpenDialog(notice)}
                    >
                      ✏️
                    </button>
                    <button 
                      style={styles.iconButton}
                      title="Mark Complete"
                      onClick={() => handleUpdateStatus(notice.id, 'Completed')}
                      disabled={notice.status === 'Completed'}
                    >
                      ✅
                    </button>
                    <button 
                      style={styles.iconButton}
                      title="Delete"
                      onClick={() => handleDelete(notice.id)}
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

      {/* Add/Edit Dialog */}
      {openDialog && (
        <div style={styles.dialogOverlay}>
          <div style={styles.dialog}>
            <h2 style={styles.dialogTitle}>
              {selectedNotice ? 'Edit Court Notice' : 'Add New Court Notice'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Case Number *</label>
                  <input
                    type="text"
                    name="caseNumber"
                    style={styles.input}
                    value={formData.caseNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Title *</label>
                  <input
                    type="text"
                    name="title"
                    style={styles.input}
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div style={{ ...styles.formGroup, gridColumn: 'span 2' }}>
                  <label style={styles.label}>Description *</label>
                  <textarea
                    name="description"
                    style={styles.textarea}
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Court Name *</label>
                  <input
                    type="text"
                    name="courtName"
                    style={styles.input}
                    value={formData.courtName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Judge Name</label>
                  <input
                    type="text"
                    name="judgeName"
                    style={styles.input}
                    value={formData.judgeName}
                    onChange={handleInputChange}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Hearing Date *</label>
                  <input
                    type="date"
                    name="hearingDate"
                    style={styles.input}
                    value={formData.hearingDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Hearing Time</label>
                  <input
                    type="time"
                    name="hearingTime"
                    style={styles.input}
                    value={formData.hearingTime}
                    onChange={handleInputChange}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Notice Type *</label>
                  <select
                    name="noticeType"
                    style={styles.input}
                    value={formData.noticeType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Hearing">Hearing</option>
                    <option value="Order">Order</option>
                    <option value="Judgment">Judgment</option>
                    <option value="Adjournment">Adjournment</option>
                    <option value="Summons">Summons</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Priority *</label>
                  <select
                    name="priority"
                    style={styles.input}
                    value={formData.priority}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>
              
              <div style={styles.dialogActions}>
                <button 
                  type="button" 
                  style={styles.secondaryButton}
                  onClick={handleCloseDialog}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={styles.button}
                >
                  {selectedNotice ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Dialog */}
      {openViewDialog && selectedNotice && (
        <div style={styles.dialogOverlay}>
          <div style={styles.dialog}>
            <h2 style={styles.dialogTitle}>
              <span style={{ marginRight: '10px' }}>⚖️</span>
              {selectedNotice.title}
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Case Number</label>
                <p style={{ margin: '8px 0', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  {selectedNotice.caseNumber}
                </p>
              </div>
              
              <div style={{ ...styles.formGroup, gridColumn: 'span 2' }}>
                <label style={styles.label}>Description</label>
                <p style={{ margin: '8px 0', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px', minHeight: '60px' }}>
                  {selectedNotice.description}
                </p>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Court Name</label>
                <p style={{ margin: '8px 0', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  {selectedNotice.courtName}
                </p>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Judge Name</label>
                <p style={{ margin: '8px 0', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  {selectedNotice.judgeName || 'Not specified'}
                </p>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Hearing Date & Time</label>
                <p style={{ margin: '8px 0', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  {formatDate(selectedNotice.hearingDate)}
                  {selectedNotice.hearingTime && ` at ${selectedNotice.hearingTime}`}
                </p>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Notice Type</label>
                <div style={{ margin: '8px 0' }}>
                  <span style={{
                    ...styles.chip,
                    backgroundColor: '#e9ecef',
                    color: '#495057'
                  }}>
                    {selectedNotice.noticeType}
                  </span>
                </div>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Priority</label>
                <div style={{ margin: '8px 0' }}>
                  <span style={{
                    ...styles.chip,
                    backgroundColor: getPriorityColor(selectedNotice.priority),
                    color: 'white'
                  }}>
                    {selectedNotice.priority}
                  </span>
                </div>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>
                <div style={{ margin: '8px 0' }}>
                  <span style={{
                    ...styles.chip,
                    backgroundColor: getStatusColor(selectedNotice.status),
                    color: 'white'
                  }}>
                    {selectedNotice.status}
                  </span>
                </div>
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Created Date</label>
                <p style={{ margin: '8px 0', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  {formatDate(selectedNotice.createdAt)}
                </p>
              </div>
            </div>
            
            <div style={styles.dialogActions}>
              <button 
                style={styles.secondaryButton}
                onClick={handleCloseViewDialog}
              >
                Close
              </button>
              <button 
                style={styles.button}
                onClick={() => {
                  handleCloseViewDialog();
                  handleOpenDialog(selectedNotice);
                }}
              >
                Edit Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification.show && (
        <div style={{
          ...styles.notification,
          backgroundColor: notification.type === 'success' ? '#28a745' : '#dc3545'
        }}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default CourtNotices;