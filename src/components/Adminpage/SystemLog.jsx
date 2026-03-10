import React, { useState, useEffect, useRef } from 'react';
import Colors from "../../stayles/Colors";

const SystemLog = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState(null);
  const [filters, setFilters] = useState({
    logType: 'all',
    user: 'all',
    dateRange: 'today',
    severity: 'all',
    module: 'all'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [logStatistics, setLogStatistics] = useState({
    total: 0,
    info: 0,
    warning: 0,
    error: 0,
    critical: 0,
    today: 0
  });
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [logLevels, setLogLevels] = useState({
    info: true,
    warning: true,
    error: true,
    critical: true
  });

  // Mock log data
  const mockLogs = [
    {
      id: 'LOG-2024-001',
      timestamp: '2024-01-15T08:30:15',
      severity: 'info',
      module: 'authentication',
      user: 'admin@lawfirm.com',
      action: 'User Login',
      description: 'User admin@lawfirm.com successfully logged in from IP 192.168.1.100',
      ipAddress: '192.168.1.100',
      sessionId: 'SESS-001',
      browser: 'Chrome 120',
      duration: null,
      status: 'success'
    },
    {
      id: 'LOG-2024-002',
      timestamp: '2024-01-15T09:15:22',
      severity: 'warning',
      module: 'case_management',
      user: 'attorney1@lawfirm.com',
      action: 'Case Update Failed',
      description: 'Attempt to update case CR-2024-001 failed due to missing permissions',
      ipAddress: '192.168.1.101',
      sessionId: 'SESS-002',
      browser: 'Firefox 121',
      duration: null,
      status: 'failed'
    },
    {
      id: 'LOG-2024-003',
      timestamp: '2024-01-15T10:45:33',
      severity: 'error',
      module: 'document_management',
      user: 'staff@lawfirm.com',
      action: 'Document Upload Error',
      description: 'Failed to upload document "contract.pdf" - File size exceeds limit',
      ipAddress: '192.168.1.102',
      sessionId: 'SESS-003',
      browser: 'Safari 17',
      duration: null,
      status: 'failed'
    },
    {
      id: 'LOG-2024-004',
      timestamp: '2024-01-15T11:20:45',
      severity: 'info',
      module: 'customer_management',
      user: 'admin@lawfirm.com',
      action: 'Customer Created',
      description: 'New customer "Alemayehu Kebede" added to system with ID CUST-007',
      ipAddress: '192.168.1.100',
      sessionId: 'SESS-001',
      browser: 'Chrome 120',
      duration: '2.5s',
      status: 'success'
    },
    {
      id: 'LOG-2024-005',
      timestamp: '2024-01-15T12:05:18',
      severity: 'critical',
      module: 'system',
      user: 'system',
      action: 'Database Backup',
      description: 'Automatic database backup completed successfully',
      ipAddress: '127.0.0.1',
      sessionId: 'SYSTEM-001',
      browser: 'System',
      duration: '45.2s',
      status: 'success'
    },
    {
      id: 'LOG-2024-006',
      timestamp: '2024-01-15T13:30:55',
      severity: 'info',
      module: 'billing',
      user: 'accountant@lawfirm.com',
      action: 'Invoice Generated',
      description: 'Invoice INV-2024-001 generated for customer CUST-002',
      ipAddress: '192.168.1.103',
      sessionId: 'SESS-004',
      browser: 'Edge 120',
      duration: '1.8s',
      status: 'success'
    },
    {
      id: 'LOG-2024-007',
      timestamp: '2024-01-15T14:15:42',
      severity: 'warning',
      module: 'security',
      user: 'unknown',
      action: 'Failed Login Attempt',
      description: 'Multiple failed login attempts detected from IP 203.0.113.25',
      ipAddress: '203.0.113.25',
      sessionId: null,
      browser: 'Unknown',
      duration: null,
      status: 'blocked'
    },
    {
      id: 'LOG-2024-008',
      timestamp: '2024-01-15T15:40:19',
      severity: 'info',
      module: 'reporting',
      user: 'manager@lawfirm.com',
      action: 'Report Generated',
      description: 'Monthly activity report generated and exported to PDF',
      ipAddress: '192.168.1.104',
      sessionId: 'SESS-005',
      browser: 'Chrome 120',
      duration: '12.3s',
      status: 'success'
    },
    {
      id: 'LOG-2024-009',
      timestamp: '2024-01-15T16:25:37',
      severity: 'error',
      module: 'email',
      user: 'system',
      action: 'Email Send Failed',
      description: 'Failed to send notification email to client@example.com',
      ipAddress: '127.0.0.1',
      sessionId: 'SYSTEM-002',
      browser: 'System',
      duration: null,
      status: 'failed'
    },
    {
      id: 'LOG-2024-010',
      timestamp: '2024-01-15T17:10:28',
      severity: 'info',
      module: 'audit',
      user: 'auditor@lawfirm.com',
      action: 'Audit Trail Accessed',
      description: 'Audit trail for customer CUST-001 accessed and reviewed',
      ipAddress: '192.168.1.105',
      sessionId: 'SESS-006',
      browser: 'Firefox 121',
      duration: '5.7s',
      status: 'success'
    },
    {
      id: 'LOG-2024-011',
      timestamp: '2024-01-15T18:45:14',
      severity: 'critical',
      module: 'system',
      user: 'system',
      action: 'System Health Check',
      description: 'System health check completed - All services running normally',
      ipAddress: '127.0.0.1',
      sessionId: 'SYSTEM-003',
      browser: 'System',
      duration: '3.1s',
      status: 'success'
    },
    {
      id: 'LOG-2024-012',
      timestamp: '2024-01-15T19:30:52',
      severity: 'info',
      module: 'case_management',
      user: 'attorney2@lawfirm.com',
      action: 'Case Status Updated',
      description: 'Case CR-2024-005 status changed from "Open" to "In Progress"',
      ipAddress: '192.168.1.106',
      sessionId: 'SESS-007',
      browser: 'Chrome 120',
      duration: '0.9s',
      status: 'success'
    },
    {
      id: 'LOG-2024-013',
      timestamp: '2024-01-15T20:15:41',
      severity: 'warning',
      module: 'database',
      user: 'system',
      action: 'Slow Query Detected',
      description: 'Slow database query detected - Execution time: 4.7s',
      ipAddress: '127.0.0.1',
      sessionId: 'SYSTEM-004',
      browser: 'System',
      duration: '4.7s',
      status: 'warning'
    },
    {
      id: 'LOG-2024-014',
      timestamp: '2024-01-15T21:05:33',
      severity: 'info',
      module: 'user_management',
      user: 'admin@lawfirm.com',
      action: 'User Permission Updated',
      description: 'Permissions updated for user attorney1@lawfirm.com',
      ipAddress: '192.168.1.100',
      sessionId: 'SESS-001',
      browser: 'Chrome 120',
      duration: '1.2s',
      status: 'success'
    },
    {
      id: 'LOG-2024-015',
      timestamp: '2024-01-15T22:20:19',
      severity: 'error',
      module: 'api',
      user: 'external_app',
      action: 'API Request Failed',
      description: 'API request failed with status 401 - Unauthorized access attempt',
      ipAddress: '198.51.100.22',
      sessionId: null,
      browser: 'API Client',
      duration: null,
      status: 'failed'
    }
  ];

  // Module options
  const modules = [
    { value: 'all', label: 'All Modules', color: Colors.deepBlue },
    { value: 'authentication', label: 'Authentication', icon: 'lock' },
    { value: 'case_management', label: 'Case Management', icon: 'folder' },
    { value: 'customer_management', label: 'Customer Management', icon: 'users' },
    { value: 'document_management', label: 'Document Management', icon: 'document' },
    { value: 'billing', label: 'Billing', icon: 'currency' },
    { value: 'reporting', label: 'Reporting', icon: 'chart' },
    { value: 'security', label: 'Security', icon: 'shield' },
    { value: 'system', label: 'System', icon: 'server' },
    { value: 'audit', label: 'Audit', icon: 'eye' },
    { value: 'email', label: 'Email', icon: 'mail' },
    { value: 'api', label: 'API', icon: 'code' },
    { value: 'database', label: 'Database', icon: 'database' },
    { value: 'user_management', label: 'User Management', icon: 'user' }
  ];

  // Severity options
  const severityOptions = [
    { value: 'all', label: 'All Levels', color: Colors.deepBlue },
    { value: 'info', label: 'Info', color: Colors.deepTeal, bgColor: Colors.deepTeal + '20' },
    { value: 'warning', label: 'Warning', color: Colors.orange, bgColor: Colors.orange + '20' },
    { value: 'error', label: 'Error', color: Colors.red, bgColor: Colors.red + '20' },
    { value: 'critical', label: 'Critical', color: Colors.purple, bgColor: Colors.purple + '20' }
  ];

  // Date range options
  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: 'custom', label: 'Custom Date' }
  ];

  // Users list
  const users = [
    { value: 'all', label: 'All Users' },
    { value: 'admin@lawfirm.com', label: 'Admin User' },
    { value: 'attorney1@lawfirm.com', label: 'Attorney 1' },
    { value: 'attorney2@lawfirm.com', label: 'Attorney 2' },
    { value: 'staff@lawfirm.com', label: 'Staff Member' },
    { value: 'accountant@lawfirm.com', label: 'Accountant' },
    { value: 'manager@lawfirm.com', label: 'Manager' },
    { value: 'auditor@lawfirm.com', label: 'Auditor' },
    { value: 'system', label: 'System' },
    { value: 'external_app', label: 'External App' },
    { value: 'unknown', label: 'Unknown' }
  ];

  // Get module icon
  const getModuleIcon = (module) => {
    const iconStyle = { color: Colors.deepTeal };
    
    switch(module) {
      case 'authentication':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
        );
      case 'case_management':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
          </svg>
        );
      case 'customer_management':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      case 'document_management':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
          </svg>
        );
      case 'billing':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2h6a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a2 2 0 112-2 2 2 0 01-2 2zm8-1a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L14 12.586V9z" clipRule="evenodd" />
          </svg>
        );
      case 'reporting':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm9 4a1 1 0 10-2 0v6a1 1 0 102 0V7zm-3 2a1 1 0 10-2 0v4a1 1 0 102 0V9zm-3 3a1 1 0 10-2 0v1a1 1 0 102 0v-1z" clipRule="evenodd" />
          </svg>
        );
      case 'security':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'system':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
        );
      case 'audit':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
        );
      case 'email':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
        );
      case 'api':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        );
      case 'database':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s-7-1.343-7-3z" />
            <path d="M3 7v3c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.134 3-7 3S3 8.657 3 7z" />
            <path d="M17 5c0 1.657-3.134 3-7 3S3 6.657 3 5s3.134-3 7-3 7 1.343 7 3z" />
          </svg>
        );
      case 'user_management':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  // Get severity icon and color
  const getSeverityInfo = (severity) => {
    switch(severity) {
      case 'info':
        return {
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          ),
          color: Colors.deepTeal,
          bgColor: Colors.deepTeal + '20'
        };
      case 'warning':
        return {
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          ),
          color: Colors.orange,
          bgColor: Colors.orange + '20'
        };
      case 'error':
        return {
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          ),
          color: Colors.red,
          bgColor: Colors.red + '20'
        };
      case 'critical':
        return {
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
            </svg>
          ),
          color: Colors.purple,
          bgColor: Colors.purple + '20'
        };
      default:
        return {
          icon: null,
          color: Colors.gray,
          bgColor: Colors.lightGray
        };
    }
  };

  // Format date and time
  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime);
    return {
      date: date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
      full: date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };
  };

  // Get time ago
  const getTimeAgo = (dateTime) => {
    const date = new Date(dateTime);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
    return formatDateTime(dateTime).date;
  };

  // Load logs
  const loadLogs = () => {
    setLoading(true);
    setTimeout(() => {
      // Sort logs by timestamp (newest first)
      const sortedLogs = [...mockLogs].sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      );
      setLogs(sortedLogs);
      setFilteredLogs(sortedLogs);
      
      // Calculate statistics
      const stats = {
        total: sortedLogs.length,
        info: sortedLogs.filter(log => log.severity === 'info').length,
        warning: sortedLogs.filter(log => log.severity === 'warning').length,
        error: sortedLogs.filter(log => log.severity === 'error').length,
        critical: sortedLogs.filter(log => log.severity === 'critical').length,
        today: sortedLogs.filter(log => {
          const logDate = new Date(log.timestamp).toDateString();
          const today = new Date().toDateString();
          return logDate === today;
        }).length
      };
      setLogStatistics(stats);
      
      setLoading(false);
    }, 500);
  };

  // Filter logs
  const filterLogs = () => {
    let filtered = [...logs];

    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(log => 
        log.action.toLowerCase().includes(term) ||
        log.description.toLowerCase().includes(term) ||
        log.user.toLowerCase().includes(term) ||
        log.module.toLowerCase().includes(term) ||
        log.id.toLowerCase().includes(term) ||
        log.ipAddress.toLowerCase().includes(term)
      );
    }

    // Apply severity filter
    if (filters.severity !== 'all') {
      filtered = filtered.filter(log => log.severity === filters.severity);
    } else {
      // Apply log level toggles
      const activeLevels = Object.keys(logLevels).filter(level => logLevels[level]);
      if (activeLevels.length < 4) {
        filtered = filtered.filter(log => activeLevels.includes(log.severity));
      }
    }

    // Apply module filter
    if (filters.module !== 'all') {
      filtered = filtered.filter(log => log.module === filters.module);
    }

    // Apply user filter
    if (filters.user !== 'all') {
      filtered = filtered.filter(log => log.user === filters.user);
    }

    // Apply date range filter
    const now = new Date();
    switch(filters.dateRange) {
      case 'today':
        filtered = filtered.filter(log => {
          const logDate = new Date(log.timestamp).toDateString();
          const today = now.toDateString();
          return logDate === today;
        });
        break;
      case 'yesterday':
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        filtered = filtered.filter(log => {
          const logDate = new Date(log.timestamp).toDateString();
          return logDate === yesterday.toDateString();
        });
        break;
      case 'week':
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        filtered = filtered.filter(log => new Date(log.timestamp) >= weekAgo);
        break;
      case 'month':
        const monthAgo = new Date(now);
        monthAgo.setDate(monthAgo.getDate() - 30);
        filtered = filtered.filter(log => new Date(log.timestamp) >= monthAgo);
        break;
      case 'custom':
        if (selectedDate) {
          filtered = filtered.filter(log => {
            const logDate = new Date(log.timestamp).toISOString().split('T')[0];
            return logDate === selectedDate;
          });
        }
        break;
    }

    setFilteredLogs(filtered);
  };

  // Export logs
  const exportLogs = (format) => {
    const exportData = filteredLogs.map(log => ({
      'Log ID': log.id,
      'Timestamp': formatDateTime(log.timestamp).full,
      'Severity': log.severity.toUpperCase(),
      'Module': modules.find(m => m.value === log.module)?.label || log.module,
      'User': users.find(u => u.value === log.user)?.label || log.user,
      'Action': log.action,
      'Description': log.description,
      'IP Address': log.ipAddress,
      'Browser': log.browser,
      'Status': log.status,
      'Duration': log.duration || 'N/A'
    }));

    if (format === 'csv') {
      const headers = Object.keys(exportData[0]);
      const csvContent = [
        headers.join(','),
        ...exportData.map(row => headers.map(header => `"${row[header]}"`).join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `system_logs_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } else if (format === 'json') {
      const dataStr = JSON.stringify(exportData, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `system_logs_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      window.URL.revokeObjectURL(url);
    }

    setShowExportMenu(false);
  };

  // Clear logs (mock function)
  const clearLogs = () => {
    if (window.confirm('Are you sure you want to clear all logs? This action cannot be undone.')) {
      setLoading(true);
      setTimeout(() => {
        setLogs([]);
        setFilteredLogs([]);
        setLogStatistics({
          total: 0,
          info: 0,
          warning: 0,
          error: 0,
          critical: 0,
          today: 0
        });
        setLoading(false);
        alert('All logs have been cleared.');
      }, 500);
    }
  };

  // Initialize
  useEffect(() => {
    loadLogs();
    
    // Set up auto-refresh if enabled
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        loadLogs();
      }, 30000); // Refresh every 30 seconds
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  // Apply filters when filters change
  useEffect(() => {
    filterLogs();
  }, [filters, searchTerm, logLevels, selectedDate]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                System Log & Audit Trail
              </h1>
              <p className="text-sm md:text-base" style={{ color: Colors.smokyGray }}>
                Monitor system activities, user actions, and security events
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${autoRefresh ? '' : 'opacity-50'}`}
                style={{
                  backgroundColor: autoRefresh ? Colors.deepTeal + '20' : Colors.lightGray,
                  color: autoRefresh ? Colors.deepTeal : Colors.gray
                }}
              >
                <svg className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Auto-refresh
              </button>
              <button
                onClick={loadLogs}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2"
                style={{
                  backgroundColor: Colors.deepTeal + '20',
                  color: Colors.deepTeal
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.deepBlue}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm mb-1" style={{ color: Colors.smokyGray }}>Total Logs</p>
                  <p className="text-lg md:text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {logStatistics.total}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepBlue + '20' }}>
                  <svg className="w-5 h-5" style={{ color: Colors.deepBlue }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm mb-1" style={{ color: Colors.smokyGray }}>Info</p>
                  <p className="text-lg md:text-2xl font-bold" style={{ color: Colors.deepTeal }}>
                    {logStatistics.info}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepTeal + '20' }}>
                  <svg className="w-5 h-5" style={{ color: Colors.deepTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.orange}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm mb-1" style={{ color: Colors.smokyGray }}>Warnings</p>
                  <p className="text-lg md:text-2xl font-bold" style={{ color: Colors.orange }}>
                    {logStatistics.warning}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.orange + '20' }}>
                  <svg className="w-5 h-5" style={{ color: Colors.orange }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.red}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm mb-1" style={{ color: Colors.smokyGray }}>Errors</p>
                  <p className="text-lg md:text-2xl font-bold" style={{ color: Colors.red }}>
                    {logStatistics.error}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.red + '20' }}>
                  <svg className="w-5 h-5" style={{ color: Colors.red }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.purple}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm mb-1" style={{ color: Colors.smokyGray }}>Critical</p>
                  <p className="text-lg md:text-2xl font-bold" style={{ color: Colors.purple }}>
                    {logStatistics.critical}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.purple + '20' }}>
                  <svg className="w-5 h-5" style={{ color: Colors.purple }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.skyTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm mb-1" style={{ color: Colors.smokyGray }}>Today</p>
                  <p className="text-lg md:text-2xl font-bold" style={{ color: Colors.skyTeal }}>
                    {logStatistics.today}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.skyTeal + '20' }}>
                  <svg className="w-5 h-5" style={{ color: Colors.skyTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl p-4 md:p-6 mb-6 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {/* Search Input */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Search Logs
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by action, description, user, IP..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 text-base transition-all duration-200"
                  style={{ 
                    backgroundColor: Colors.lightGray,
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue
                  }}
                />
                <svg 
                  className="absolute left-4 top-3.5 h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{ color: Colors.gray }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-16 top-3.5"
                    style={{ color: Colors.gray }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Date Range
              </label>
              <div className="flex gap-2">
                <select
                  value={filters.dateRange}
                  onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                  className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 cursor-pointer"
                  style={{ 
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue,
                    backgroundColor: Colors.white
                  }}
                >
                  {dateRangeOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                {filters.dateRange === 'custom' && (
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ 
                      borderColor: Colors.deepBlueShade,
                      color: Colors.deepBlue,
                      backgroundColor: Colors.white
                    }}
                  />
                )}
              </div>
            </div>

            {/* User Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                User
              </label>
              <select
                value={filters.user}
                onChange={(e) => setFilters({...filters, user: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 cursor-pointer"
                style={{ 
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue,
                  backgroundColor: Colors.white
                }}
              >
                {users.map(user => (
                  <option key={user.value} value={user.value}>{user.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Severity Filters */}
            <div>
              <label className="block text-sm font-medium mb-3" style={{ color: Colors.deepBlue }}>
                Log Levels
              </label>
              <div className="flex flex-wrap gap-2">
                {severityOptions.slice(1).map(severity => (
                  <button
                    key={severity.value}
                    onClick={() => setLogLevels({...logLevels, [severity.value]: !logLevels[severity.value]})}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${logLevels[severity.value] ? '' : 'opacity-40'}`}
                    style={{
                      backgroundColor: logLevels[severity.value] ? severity.bgColor : Colors.lightGray,
                      color: logLevels[severity.value] ? severity.color : Colors.gray,
                      border: `1px solid ${logLevels[severity.value] ? severity.color : Colors.gray}${logLevels[severity.value] ? '40' : '20'}`
                    }}
                  >
                    {getSeverityInfo(severity.value).icon}
                    {severity.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Module Filter */}
            <div>
              <label className="block text-sm font-medium mb-3" style={{ color: Colors.deepBlue }}>
                Module
              </label>
              <div className="relative">
                <select
                  value={filters.module}
                  onChange={(e) => setFilters({...filters, module: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 appearance-none cursor-pointer"
                  style={{ 
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue,
                    backgroundColor: Colors.white
                  }}
                >
                  {modules.map(module => (
                    <option key={module.value} value={module.value}>{module.label}</option>
                  ))}
                </select>
                <div className="absolute left-3 top-3" style={{ color: Colors.deepTeal }}>
                  {getModuleIcon(modules.find(m => m.value === filters.module)?.icon || 'default')}
                </div>
                <svg className="absolute right-3 top-3.5 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepBlue }}>
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: Colors.smokyGray }}>
                Showing {filteredLogs.length} of {logs.length} logs
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                  style={{
                    backgroundColor: Colors.white,
                    color: Colors.deepTeal,
                    border: `1px solid ${Colors.deepTeal}`
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export Logs
                </button>
                {showExportMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-10 border" style={{ borderColor: Colors.lightGray }}>
                    <button
                      onClick={() => exportLogs('csv')}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 rounded-t-lg flex items-center gap-2"
                      style={{ color: Colors.deepBlue }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      Export as CSV
                    </button>
                    <button
                      onClick={() => exportLogs('json')}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 rounded-b-lg flex items-center gap-2"
                      style={{ color: Colors.deepBlue }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                      </svg>
                      Export as JSON
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={clearLogs}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                style={{
                  backgroundColor: Colors.white,
                  color: Colors.red,
                  border: `1px solid ${Colors.red}`
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear All Logs
              </button>
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-4 border-b" style={{ borderColor: Colors.lightGray }}>
            <h2 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
              System Activity Log
            </h2>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 mb-4" style={{ borderColor: Colors.deepTeal }}></div>
              <p style={{ color: Colors.smokyGray }}>Loading system logs...</p>
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="p-8 text-center">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.lightGray }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                No logs found
              </h3>
              <p className="mb-4" style={{ color: Colors.smokyGray }}>
                {searchTerm || filters.severity !== 'all' || filters.module !== 'all' || filters.user !== 'all' 
                  ? 'No logs match your current filters. Try adjusting your search criteria.'
                  : 'No system logs available. Logs will appear here as system activities occur.'}
              </p>
              {searchTerm || filters.severity !== 'all' || filters.module !== 'all' || filters.user !== 'all' ? (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilters({
                      logType: 'all',
                      user: 'all',
                      dateRange: 'today',
                      severity: 'all',
                      module: 'all'
                    });
                    setLogLevels({
                      info: true,
                      warning: true,
                      error: true,
                      critical: true
                    });
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                  style={{
                    backgroundColor: Colors.deepTeal,
                    color: Colors.white
                  }}
                >
                  Clear All Filters
                </button>
              ) : null}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: Colors.lightGray }}>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      Time
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      Severity
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      Module
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      Action
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      User
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      IP Address
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      Status
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.deepBlue }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: Colors.lightGray }}>
                  {filteredLogs.map((log) => {
                    const severityInfo = getSeverityInfo(log.severity);
                    const formattedTime = formatDateTime(log.timestamp);
                    
                    return (
                      <tr 
                        key={log.id} 
                        className="hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
                        onClick={() => setSelectedLog(log)}
                      >
                        <td className="py-3 px-4">
                          <div>
                            <div className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                              {formattedTime.time}
                            </div>
                            <div className="text-xs" style={{ color: Colors.gray }}>
                              {formattedTime.date}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span 
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
                            style={{ 
                              backgroundColor: severityInfo.bgColor,
                              color: severityInfo.color
                            }}
                          >
                            {severityInfo.icon}
                            {log.severity.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            {getModuleIcon(log.module)}
                            <span className="text-sm" style={{ color: Colors.deepBlue }}>
                              {modules.find(m => m.value === log.module)?.label || log.module}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <div className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                              {log.action}
                            </div>
                            <div className="text-xs truncate max-w-xs" style={{ color: Colors.gray }}>
                              {log.description}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm" style={{ color: Colors.deepBlue }}>
                            {log.user}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm" style={{ color: Colors.deepBlue }}>
                            {log.ipAddress}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span 
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${log.status === 'success' || log.status === 'blocked' ? '' : 'bg-opacity-20'}`}
                            style={{
                              backgroundColor: log.status === 'success' ? Colors.lightTeal + '20' : 
                                            log.status === 'failed' ? Colors.red + '20' : 
                                            log.status === 'warning' ? Colors.orange + '20' : 
                                            log.status === 'blocked' ? Colors.purple + '20' : Colors.gray + '20',
                              color: log.status === 'success' ? Colors.lightTeal : 
                                    log.status === 'failed' ? Colors.red : 
                                    log.status === 'warning' ? Colors.orange : 
                                    log.status === 'blocked' ? Colors.purple : Colors.gray
                            }}
                          >
                            {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLog(log);
                            }}
                            className="px-3 py-1 text-xs font-medium rounded transition-colors duration-200"
                            style={{
                              backgroundColor: Colors.deepTeal + '20',
                              color: Colors.deepTeal
                            }}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Log Details Modal */}
        {selectedLog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Modal Header */}
              <div className="p-6 border-b" style={{ borderColor: Colors.lightGray }}>
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                      Log Details
                    </h2>
                    <p className="text-sm" style={{ color: Colors.smokyGray }}>
                      {selectedLog.id} • {formatDateTime(selectedLog.timestamp).full}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedLog(null)}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                    style={{ color: Colors.smokyGray }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                  {/* Log Header */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${getSeverityInfo(selectedLog.severity).color}` }}>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                          {selectedLog.action}
                        </h3>
                        <p className="text-sm" style={{ color: Colors.smokyGray }}>
                          {selectedLog.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span 
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold"
                          style={{ 
                            backgroundColor: getSeverityInfo(selectedLog.severity).bgColor,
                            color: getSeverityInfo(selectedLog.severity).color
                          }}
                        >
                          {getSeverityInfo(selectedLog.severity).icon}
                          {selectedLog.severity.toUpperCase()}
                        </span>
                        <span 
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${selectedLog.status === 'success' || selectedLog.status === 'blocked' ? '' : 'bg-opacity-20'}`}
                          style={{
                            backgroundColor: selectedLog.status === 'success' ? Colors.lightTeal + '20' : 
                                          selectedLog.status === 'failed' ? Colors.red + '20' : 
                                          selectedLog.status === 'warning' ? Colors.orange + '20' : 
                                          selectedLog.status === 'blocked' ? Colors.purple + '20' : Colors.gray + '20',
                            color: selectedLog.status === 'success' ? Colors.lightTeal : 
                                  selectedLog.status === 'failed' ? Colors.red : 
                                  selectedLog.status === 'warning' ? Colors.orange : 
                                  selectedLog.status === 'blocked' ? Colors.purple : Colors.gray
                          }}
                        >
                          {selectedLog.status.charAt(0).toUpperCase() + selectedLog.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Log Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <DetailItem label="Log ID" value={selectedLog.id} icon="id" />
                      <DetailItem label="Timestamp" value={formatDateTime(selectedLog.timestamp).full} icon="time" />
                      <DetailItem label="Time Ago" value={getTimeAgo(selectedLog.timestamp)} icon="clock" />
                      <DetailItem label="Module" value={
                        <span className="flex items-center gap-2">
                          {getModuleIcon(selectedLog.module)}
                          {modules.find(m => m.value === selectedLog.module)?.label || selectedLog.module}
                        </span>
                      } icon="module" />
                    </div>
                    <div className="space-y-4">
                      <DetailItem label="User" value={selectedLog.user} icon="user" />
                      <DetailItem label="IP Address" value={selectedLog.ipAddress} icon="ip" />
                      <DetailItem label="Browser/Client" value={selectedLog.browser} icon="browser" />
                      <DetailItem label="Session ID" value={selectedLog.sessionId || 'N/A'} icon="session" />
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-lg font-semibold mb-3" style={{ color: Colors.deepBlue }}>
                      Additional Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: Colors.gray }}>Duration:</span>
                        <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                          {selectedLog.duration || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: Colors.gray }}>User Agent:</span>
                        <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                          {selectedLog.browser}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm" style={{ color: Colors.gray }}>Location:</span>
                        <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                          {selectedLog.ipAddress === '127.0.0.1' || selectedLog.ipAddress === '::1' 
                            ? 'Localhost' 
                            : selectedLog.ipAddress.startsWith('192.168.') || selectedLog.ipAddress.startsWith('10.')
                            ? 'Internal Network'
                            : 'External'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Full Description */}
                  <div>
                    <h4 className="text-lg font-semibold mb-3" style={{ color: Colors.deepBlue }}>
                      Full Description
                    </h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="whitespace-pre-wrap" style={{ color: Colors.smokyGray }}>
                        {selectedLog.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t" style={{ borderColor: Colors.lightGray, backgroundColor: Colors.lightGray + '30' }}>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      const element = document.createElement('a');
                      const text = `
Log Details Report
===================

Log ID: ${selectedLog.id}
Timestamp: ${formatDateTime(selectedLog.timestamp).full}
Severity: ${selectedLog.severity.toUpperCase()}
Module: ${modules.find(m => m.value === selectedLog.module)?.label || selectedLog.module}
User: ${selectedLog.user}
Action: ${selectedLog.action}
Status: ${selectedLog.status}
IP Address: ${selectedLog.ipAddress}
Browser: ${selectedLog.browser}
Session ID: ${selectedLog.sessionId || 'N/A'}
Duration: ${selectedLog.duration || 'N/A'}

Description:
${selectedLog.description}

Report generated on ${new Date().toLocaleString()}
                      `;
                      const blob = new Blob([text], { type: 'text/plain' });
                      const url = window.URL.createObjectURL(blob);
                      element.href = url;
                      element.download = `log_details_${selectedLog.id}.txt`;
                      document.body.appendChild(element);
                      element.click();
                      document.body.removeChild(element);
                      window.URL.revokeObjectURL(url);
                    }}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepTeal,
                      border: `1px solid ${Colors.deepTeal}`
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export Log
                  </button>
                  <button
                    onClick={() => {
                      // In a real application, this would send an alert
                      alert(`Alert sent for log ${selectedLog.id}`);
                    }}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.deepAqua,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    Create Alert
                  </button>
                  <button
                    onClick={() => {
                      // In a real application, this would block the IP
                      alert(`IP address ${selectedLog.ipAddress} blocked`);
                    }}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.skyTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                    Block IP
                  </button>
                  <button
                    onClick={() => {
                      // In a real application, this would mark as investigated
                      alert(`Log ${selectedLog.id} marked as investigated`);
                      setSelectedLog(null);
                    }}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Mark Investigated
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper component for detail items in modal
const DetailItem = ({ label, value, icon }) => {
  const getIcon = (iconName) => {
    const iconStyle = { color: Colors.deepTeal };
    
    switch(iconName) {
      case 'id':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'time':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      case 'clock':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      case 'module':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
        );
      case 'user':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      case 'ip':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm4.707 3.707a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L8.414 9H10a3 3 0 013 3v1a1 1 0 102 0v-1a5 5 0 00-5-5H8.414l1.293-1.293z" clipRule="evenodd" />
          </svg>
        );
      case 'browser':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
          </svg>
        );
      case 'session':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
            <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
      <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightGray }}>
        {getIcon(icon)}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium mb-1" style={{ color: Colors.gray }}>{label}</p>
        <div className="font-medium" style={{ color: Colors.deepBlue }}>
          {value}
        </div>
      </div>
    </div>
  );
};

export default SystemLog;