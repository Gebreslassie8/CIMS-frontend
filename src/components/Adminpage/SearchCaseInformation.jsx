import React, { useState, useEffect } from 'react';
import Colors from "../../stayles/Colors";

const SearchCaseInformation = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [caseStatus, setCaseStatus] = useState('all');
  const [caseType, setCaseType] = useState('all');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [sortBy, setSortBy] = useState('date-desc');

  // Mock case data
  const cases = [
    {
      id: "CR-2024-001",
      caseNumber: "CR-2024-001",
      title: "Fraud Investigation",
      description: "Corporate fraud investigation involving financial misappropriation",
      status: "Open",
      type: "Criminal",
      priority: "High",
      assignedTo: "Attorney Alemayehu",
      customerId: "CUST-001",
      customerName: "Alemayehu Kebede",
      openedDate: "2024-01-10",
      lastUpdated: "2024-01-25",
      nextHearing: "2024-02-15",
      court: "Federal High Court",
      judge: "Judge Teshome",
      documents: 5,
      totalHours: 45,
      fees: 25000,
      progress: 65,
      parties: [
        { name: "Alemayehu Kebede", role: "Plaintiff" },
        { name: "XYZ Corporation", role: "Defendant" }
      ],
      timeline: [
        { date: "2024-01-10", event: "Case Opened", description: "Initial filing submitted" },
        { date: "2024-01-15", event: "First Hearing", description: "Preliminary hearing completed" },
        { date: "2024-01-25", event: "Evidence Submitted", description: "Financial documents submitted" }
      ]
    },
    {
      id: "CV-2024-015",
      caseNumber: "CV-2024-015",
      title: "Contract Dispute",
      description: "Breach of contract in construction project",
      status: "Closed",
      type: "Civil",
      priority: "Medium",
      assignedTo: "Attorney Mekdes",
      customerId: "CUST-002",
      customerName: "Mekdes Abebe",
      openedDate: "2024-01-12",
      closedDate: "2024-01-30",
      lastUpdated: "2024-01-30",
      court: "Civil Court",
      judge: "Judge Selam",
      documents: 8,
      totalHours: 32,
      fees: 18000,
      progress: 100,
      outcome: "Settled out of court",
      parties: [
        { name: "Mekdes Abebe", role: "Plaintiff" },
        { name: "ABC Construction", role: "Defendant" }
      ]
    },
    {
      id: "FM-2024-008",
      caseNumber: "FM-2024-008",
      title: "Divorce Proceedings",
      description: "Divorce case with child custody and asset division",
      status: "Open",
      type: "Family",
      priority: "High",
      assignedTo: "Attorney Tesfaye",
      customerId: "CUST-003",
      customerName: "Tesfaye Girma",
      openedDate: "2024-01-14",
      lastUpdated: "2024-01-28",
      nextHearing: "2024-02-10",
      court: "Family Court",
      judge: "Judge Hanna",
      documents: 12,
      totalHours: 28,
      fees: 15000,
      progress: 40,
      parties: [
        { name: "Tesfaye Girma", role: "Petitioner" },
        { name: "Sara Tesfaye", role: "Respondent" }
      ],
      timeline: [
        { date: "2024-01-14", event: "Petition Filed", description: "Divorce petition submitted" },
        { date: "2024-01-20", event: "Mediation Session", description: "Mediation attempted" }
      ]
    },
    {
      id: "CR-2024-005",
      caseNumber: "CR-2024-005",
      title: "Embezzlement Case",
      description: "Corporate embezzlement involving senior management",
      status: "In Progress",
      type: "Criminal",
      priority: "High",
      assignedTo: "Attorney Birhanu",
      customerId: "CUST-004",
      customerName: "Birhanu Assefa",
      openedDate: "2024-01-15",
      lastUpdated: "2024-01-29",
      nextHearing: "2024-02-20",
      court: "Federal High Court",
      judge: "Judge Dawit",
      documents: 15,
      totalHours: 60,
      fees: 35000,
      progress: 30,
      parties: [
        { name: "Birhanu Assefa", role: "Defendant" },
        { name: "State Prosecution", role: "Plaintiff" }
      ]
    },
    {
      id: "CV-2024-020",
      caseNumber: "CV-2024-020",
      title: "Property Dispute",
      description: "Land ownership dispute between neighbors",
      status: "Open",
      type: "Civil",
      priority: "Low",
      assignedTo: "Attorney Kebede",
      customerId: "CUST-005",
      customerName: "Kebede Tesfaye",
      openedDate: "2024-01-16",
      lastUpdated: "2024-01-27",
      nextHearing: "2024-02-05",
      court: "Civil Court",
      judge: "Judge Marta",
      documents: 6,
      totalHours: 18,
      fees: 12000,
      progress: 25,
      parties: [
        { name: "Kebede Tesfaye", role: "Plaintiff" },
        { name: "Neighbor XYZ", role: "Defendant" }
      ]
    },
    {
      id: "FM-2024-012",
      caseNumber: "FM-2024-012",
      title: "Child Custody",
      description: "Child custody and support case",
      status: "Pending",
      type: "Family",
      priority: "Medium",
      assignedTo: "Attorney Aregash",
      customerId: "CUST-006",
      customerName: "Aregash Teshome",
      openedDate: "2024-01-17",
      lastUpdated: "2024-01-26",
      nextHearing: "2024-02-08",
      court: "Family Court",
      judge: "Judge Samuel",
      documents: 9,
      totalHours: 22,
      fees: 14000,
      progress: 20,
      parties: [
        { name: "Aregash Teshome", role: "Petitioner" },
        { name: "Ex-Spouse", role: "Respondent" }
      ]
    },
    {
      id: "CV-2023-098",
      caseNumber: "CV-2023-098",
      title: "Insurance Claim",
      description: "Disputed insurance claim settlement",
      status: "Closed",
      type: "Civil",
      priority: "Medium",
      assignedTo: "Attorney Mekdes",
      customerId: "CUST-002",
      customerName: "Mekdes Abebe",
      openedDate: "2023-12-05",
      closedDate: "2024-01-10",
      lastUpdated: "2024-01-10",
      court: "Civil Court",
      judge: "Judge Selam",
      documents: 7,
      totalHours: 25,
      fees: 16000,
      progress: 100,
      outcome: "Claim approved",
      parties: [
        { name: "Mekdes Abebe", role: "Claimant" },
        { name: "Insurance Co.", role: "Respondent" }
      ]
    }
  ];

  // Search types
  const searchTypes = [
    { value: 'all', label: 'All Fields', icon: 'search' },
    { value: 'caseNumber', label: 'Case Number', icon: 'folder' },
    { value: 'title', label: 'Case Title', icon: 'document' },
    { value: 'customer', label: 'Customer Name', icon: 'user' },
    { value: 'customerId', label: 'Customer ID', icon: 'id-card' },
    { value: 'assignedTo', label: 'Assigned To', icon: 'assign' }
  ];

  // Case status options
  const statusOptions = [
    { value: 'all', label: 'All Status', color: Colors.deepBlue },
    { value: 'Open', label: 'Open', color: Colors.lightTeal },
    { value: 'In Progress', label: 'In Progress', color: Colors.deepAqua },
    { value: 'Pending', label: 'Pending', color: Colors.skyTeal },
    { value: 'Closed', label: 'Closed', color: Colors.gray }
  ];

  // Case type options
  const typeOptions = [
    { value: 'all', label: 'All Types', color: Colors.deepBlue },
    { value: 'Criminal', label: 'Criminal', color: Colors.red },
    { value: 'Civil', label: 'Civil', color: Colors.deepTeal },
    { value: 'Family', label: 'Family', color: Colors.purple },
    { value: 'Corporate', label: 'Corporate', color: Colors.orange },
    { value: 'Other', label: 'Other', color: Colors.gray }
  ];

  // Priority options
  const priorityOptions = {
    'High': { color: Colors.red, bgColor: Colors.red + '20' },
    'Medium': { color: Colors.orange, bgColor: Colors.orange + '20' },
    'Low': { color: Colors.lightTeal, bgColor: Colors.lightTeal + '20' }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Open': return Colors.lightTeal;
      case 'In Progress': return Colors.deepAqua;
      case 'Pending': return Colors.skyTeal;
      case 'Closed': return Colors.gray;
      default: return Colors.deepBlue;
    }
  };

  // Get type color
  const getTypeColor = (type) => {
    switch(type) {
      case 'Criminal': return Colors.red;
      case 'Civil': return Colors.deepTeal;
      case 'Family': return Colors.purple;
      case 'Corporate': return Colors.orange;
      default: return Colors.gray;
    }
  };

  // Get search type icon
  const getSearchTypeIcon = (type) => {
    const iconStyle = { color: Colors.deepTeal };
    
    switch(type) {
      case 'user':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      case 'id-card':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
          </svg>
        );
      case 'document':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
          </svg>
        );
      case 'assign':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        );
    }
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

  // Calculate days between dates
  const calculateDays = (startDate, endDate = new Date()) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Perform search
  const performSearch = () => {
    if (!searchTerm.trim() && caseStatus === 'all' && caseType === 'all') {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const term = searchTerm.toLowerCase().trim();
      let results = cases;

      // Apply text search
      if (term) {
        switch(searchType) {
          case 'caseNumber':
            results = results.filter(c => 
              c.caseNumber.toLowerCase().includes(term)
            );
            break;
          case 'title':
            results = results.filter(c => 
              c.title.toLowerCase().includes(term) ||
              c.description.toLowerCase().includes(term)
            );
            break;
          case 'customer':
            results = results.filter(c => 
              c.customerName.toLowerCase().includes(term)
            );
            break;
          case 'customerId':
            results = results.filter(c => 
              c.customerId.toLowerCase().includes(term)
            );
            break;
          case 'assignedTo':
            results = results.filter(c => 
              c.assignedTo.toLowerCase().includes(term)
            );
            break;
          case 'all':
          default:
            results = results.filter(c => 
              c.caseNumber.toLowerCase().includes(term) ||
              c.title.toLowerCase().includes(term) ||
              c.description.toLowerCase().includes(term) ||
              c.customerName.toLowerCase().includes(term) ||
              c.customerId.toLowerCase().includes(term) ||
              c.assignedTo.toLowerCase().includes(term)
            );
            break;
        }
      }

      // Apply status filter
      if (caseStatus !== 'all') {
        results = results.filter(c => c.status === caseStatus);
      }

      // Apply type filter
      if (caseType !== 'all') {
        results = results.filter(c => c.type === caseType);
      }

      // Apply sorting
      results = [...results].sort((a, b) => {
        switch(sortBy) {
          case 'date-desc':
            return new Date(b.openedDate) - new Date(a.openedDate);
          case 'date-asc':
            return new Date(a.openedDate) - new Date(b.openedDate);
          case 'priority':
            const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
          case 'progress':
            return b.progress - a.progress;
          default:
            return 0;
        }
      });

      setSearchResults(results);
      setIsLoading(false);
    }, 500);
  };

  // Handle search on Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  };

  // Handle print
  const handlePrint = () => {
    const printContent = document.createElement('div');
    printContent.innerHTML = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1 style="color: #2C3E50; border-bottom: 2px solid #2C3E50; padding-bottom: 10px;">
          Case Details - ${selectedCase?.caseNumber}
        </h1>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
          <div>
            <p><strong>Case Number:</strong> ${selectedCase?.caseNumber}</p>
            <p><strong>Title:</strong> ${selectedCase?.title}</p>
            <p><strong>Status:</strong> ${selectedCase?.status}</p>
            <p><strong>Type:</strong> ${selectedCase?.type}</p>
            <p><strong>Priority:</strong> ${selectedCase?.priority}</p>
            <p><strong>Assigned To:</strong> ${selectedCase?.assignedTo}</p>
          </div>
          <div>
            <p><strong>Customer:</strong> ${selectedCase?.customerName}</p>
            <p><strong>Customer ID:</strong> ${selectedCase?.customerId}</p>
            <p><strong>Opened Date:</strong> ${formatDate(selectedCase?.openedDate)}</p>
            <p><strong>Last Updated:</strong> ${formatDate(selectedCase?.lastUpdated)}</p>
            ${selectedCase?.nextHearing ? `<p><strong>Next Hearing:</strong> ${formatDate(selectedCase.nextHearing)}</p>` : ''}
            ${selectedCase?.court ? `<p><strong>Court:</strong> ${selectedCase.court}</p>` : ''}
          </div>
        </div>
        <h2 style="color: #2C3E50; margin-top: 30px; border-bottom: 1px solid #2C3E50; padding-bottom: 5px;">
          Description
        </h2>
        <p style="margin-top: 10px;">${selectedCase?.description}</p>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 12px; color: #666;">
          Printed on ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}
        </div>
      </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Case Details - ${selectedCase?.caseNumber}</title>
          <style>
            body { margin: 0; padding: 0; }
            @media print {
              @page { margin: 0.5in; }
            }
          </style>
        </head>
        <body>${printContent.innerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  // Get recent searches from localStorage
  const getRecentSearches = () => {
    const recent = localStorage.getItem('caseSearchRecent');
    return recent ? JSON.parse(recent) : [];
  };

  // Save search to recent
  const saveToRecentSearches = (term, type) => {
    const recent = getRecentSearches();
    const newSearch = { term, type, timestamp: new Date().toISOString() };
    const filtered = recent.filter(s => s.term !== term);
    const updated = [newSearch, ...filtered].slice(0, 5);
    localStorage.setItem('caseSearchRecent', JSON.stringify(updated));
  };

  // Handle search
  const handleSearch = () => {
    if (searchTerm.trim() || caseStatus !== 'all' || caseType !== 'all') {
      saveToRecentSearches(searchTerm, searchType);
      performSearch();
    }
  };

  // Handle case actions
  const handleCaseAction = (action, caseData) => {
    switch(action) {
      case 'view':
        setSelectedCase(caseData);
        break;
      case 'update':
        alert(`Updating case ${caseData.caseNumber}...`);
        break;
      case 'documents':
        alert(`Viewing documents for case ${caseData.caseNumber}...`);
        break;
      case 'timeline':
        alert(`Viewing timeline for case ${caseData.caseNumber}...`);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (searchTerm || caseStatus !== 'all' || caseType !== 'all') {
      const timeoutId = setTimeout(performSearch, 300);
      return () => clearTimeout(timeoutId);
    }
  }, [searchTerm, caseStatus, caseType, sortBy]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                Search Case Information
              </h1>
              <p className="text-sm md:text-base" style={{ color: Colors.smokyGray }}>
                Search and manage legal cases efficiently
              </p>
            </div>
            <button
              onClick={() => alert('Create New Case')}
              className="px-4 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-2"
              style={{
                backgroundColor: Colors.deepAqua,
                color: Colors.white
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Case
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>Total Cases</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{cases.length}</p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepTeal + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.deepTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.lightTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>Active Cases</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {cases.filter(c => c.status !== 'Closed').length}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTeal + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.lightTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.deepAqua}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>This Month</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {cases.filter(c => new Date(c.openedDate).getMonth() === new Date().getMonth()).length}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepAqua + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.deepAqua }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.skyTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>Avg. Days Open</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {Math.round(cases.reduce((acc, c) => acc + calculateDays(c.openedDate), 0) / cases.length)}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.skyTeal + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.skyTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Panel */}
        <div className="bg-white rounded-xl p-4 md:p-6 mb-6 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Search Input */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Search Cases
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by case number, title, customer, or attorney..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={handleKeyPress}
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

            {/* Search Type */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Search Type
              </label>
              <div className="relative">
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 appearance-none cursor-pointer"
                  style={{ 
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue,
                    backgroundColor: Colors.white
                  }}
                >
                  {searchTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <div className="absolute left-3 top-3" style={{ color: Colors.deepTeal }}>
                  {getSearchTypeIcon(searchTypes.find(t => t.value === searchType)?.icon)}
                </div>
                <svg className="absolute right-3 top-3.5 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepBlue }}>
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Status
              </label>
              <div className="flex flex-wrap gap-2">
                {statusOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => setCaseStatus(option.value)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${caseStatus === option.value ? 'ring-2 ring-offset-1' : ''}`}
                    style={{
                      backgroundColor: caseStatus === option.value ? option.color : option.color + '20',
                      color: caseStatus === option.value ? Colors.white : option.color,
                      border: `1px solid ${option.color}${caseStatus === option.value ? '' : '40'}`,
                      boxShadow: caseStatus === option.value ? `0 0 0 2px ${option.color}40` : 'none'
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Case Type
              </label>
              <div className="flex flex-wrap gap-2">
                {typeOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => setCaseType(option.value)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${caseType === option.value ? 'ring-2 ring-offset-1' : ''}`}
                    style={{
                      backgroundColor: caseType === option.value ? option.color : option.color + '20',
                      color: caseType === option.value ? Colors.white : option.color,
                      border: `1px solid ${option.color}${caseType === option.value ? '' : '40'}`,
                      boxShadow: caseType === option.value ? `0 0 0 2px ${option.color}40` : 'none'
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 cursor-pointer"
                style={{ 
                  borderColor: Colors.deepBlueShade,
                  color: Colors.deepBlue,
                  backgroundColor: Colors.white
                }}
              >
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="priority">Priority</option>
                <option value="progress">Progress</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              style={{
                backgroundColor: Colors.deepTeal,
                color: Colors.white
              }}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </>
              ) : (
                <>
                  Search Cases
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>

            <button
              onClick={() => {
                setSearchTerm('');
                setCaseStatus('all');
                setCaseType('all');
                setSearchResults([]);
              }}
              className="px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
              style={{
                backgroundColor: Colors.white,
                color: Colors.deepBlue,
                border: `1px solid ${Colors.deepBlueShade}`
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results Section */}
        {searchResults.length > 0 ? (
          <div className="space-y-6">
            {/* Results Summary */}
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-semibold mb-1" style={{ color: Colors.deepBlue }}>
                    Search Results
                  </h2>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>
                    Found {searchResults.length} case{searchResults.length !== 1 ? 's' : ''}
                    {searchTerm && ` matching "${searchTerm}"`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert('Export Results')}
                    className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export
                  </button>
                </div>
              </div>
            </div>

            {/* Cases Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {searchResults.map((caseItem) => (
                <div 
                  key={caseItem.id} 
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border"
                  style={{ borderColor: Colors.lightGray }}
                >
                  {/* Case Header */}
                  <div className="p-5" style={{ borderBottom: `1px solid ${Colors.lightGray}` }}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold" style={{ color: Colors.deepBlue }}>
                            {caseItem.caseNumber}
                          </h3>
                          <span 
                            className="px-2 py-0.5 rounded-full text-xs font-semibold"
                            style={{ 
                              backgroundColor: priorityOptions[caseItem.priority].bgColor,
                              color: priorityOptions[caseItem.priority].color
                            }}
                          >
                            {caseItem.priority}
                          </span>
                        </div>
                        <h4 className="font-medium mb-1" style={{ color: Colors.deepBlue }}>
                          {caseItem.title}
                        </h4>
                        <p className="text-sm" style={{ color: Colors.smokyGray }}>
                          {caseItem.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span 
                          className="px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{ 
                            backgroundColor: `${getStatusColor(caseItem.status)}20`,
                            color: getStatusColor(caseItem.status)
                          }}
                        >
                          {caseItem.status}
                        </span>
                        <span 
                          className="px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: `${getTypeColor(caseItem.type)}20`,
                            color: getTypeColor(caseItem.type)
                          }}
                        >
                          {caseItem.type}
                        </span>
                      </div>
                    </div>

                    {/* Case Details */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.gray }}>
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm" style={{ color: Colors.smokyGray }}>
                            {caseItem.customerName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.gray }}>
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm" style={{ color: Colors.smokyGray }}>
                            {formatDate(caseItem.openedDate)}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.gray }}>
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm" style={{ color: Colors.smokyGray }}>
                            {caseItem.assignedTo}
                          </span>
                        </div>
                        {caseItem.nextHearing && (
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.gray }}>
                              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm" style={{ color: Colors.smokyGray }}>
                              Next: {formatDate(caseItem.nextHearing)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: Colors.smokyGray }}>Progress</span>
                        <span className="font-medium" style={{ color: Colors.deepBlue }}>
                          {caseItem.progress}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-300"
                          style={{ 
                            backgroundColor: getStatusColor(caseItem.status),
                            width: `${caseItem.progress}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-4" style={{ backgroundColor: Colors.lightGray + '30' }}>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleCaseAction('view', caseItem)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.deepTeal,
                          color: Colors.white
                        }}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        View Case
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCase(caseItem);
                          setTimeout(handlePrint, 100);
                        }}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.white,
                          color: Colors.deepTeal,
                          border: `1px solid ${Colors.deepTeal}`
                        }}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print Details
                      </button>
                      <button
                        onClick={() => handleCaseAction('update', caseItem)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.deepAqua,
                          color: Colors.white
                        }}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Update Case
                      </button>
                      <button
                        onClick={() => handleCaseAction('documents', caseItem)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.skyTeal,
                          color: Colors.white
                        }}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Documents
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : searchTerm || caseStatus !== 'all' || caseType !== 'all' ? (
          // No Results Found
          <div className="bg-white rounded-xl shadow p-8 md:p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
              No matching cases found
            </h3>
            <p className="mb-6 max-w-md mx-auto" style={{ color: Colors.smokyGray }}>
              {searchTerm 
                ? `No cases found matching "${searchTerm}". Try adjusting your search terms.`
                : 'No cases found with the selected filters. Try different filter combinations.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setCaseStatus('all');
                  setCaseType('all');
                  setSearchResults([]);
                }}
                className="px-6 py-3 font-medium rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
              >
                Clear Search
              </button>
              <button
                onClick={() => alert('Create New Case')}
                className="px-6 py-3 font-medium rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: Colors.white,
                  color: Colors.deepTeal,
                  border: `1px solid ${Colors.deepTeal}`
                }}
              >
                Create New Case
              </button>
            </div>
          </div>
        ) : (
          // Empty Search State
          <div className="bg-white rounded-xl shadow p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                Search Case Information
              </h3>
              <p className="mb-4 max-w-md mx-auto" style={{ color: Colors.smokyGray }}>
                Enter search terms or use filters to find case information. You can search by case number, title, customer, or attorney.
              </p>
            </div>
            
            {/* Case Statistics */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                Case Statistics
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium" style={{ color: Colors.smokyGray }}>By Status</span>
                  </div>
                  <div className="space-y-2">
                    {statusOptions.slice(1).map(status => (
                      <div key={status.value} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: status.color }}></div>
                          <span className="text-sm" style={{ color: Colors.deepBlue }}>{status.label}</span>
                        </div>
                        <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                          {cases.filter(c => c.status === status.value).length}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium" style={{ color: Colors.smokyGray }}>By Type</span>
                  </div>
                  <div className="space-y-2">
                    {typeOptions.slice(1).map(type => (
                      <div key={type.value} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: type.color }}></div>
                          <span className="text-sm" style={{ color: Colors.deepBlue }}>{type.label}</span>
                        </div>
                        <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                          {cases.filter(c => c.type === type.value).length}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                Quick Actions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    setCaseStatus('Open');
                    setCaseType('all');
                    performSearch();
                  }}
                  className="p-4 rounded-lg transition-all duration-200 hover:shadow-md text-left"
                  style={{ backgroundColor: Colors.lightGray }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTeal + '20' }}>
                      <svg className="w-5 h-5" style={{ color: Colors.lightTeal }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-medium" style={{ color: Colors.deepBlue }}>View Open Cases</span>
                  </div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>
                    {cases.filter(c => c.status === 'Open').length} cases currently open
                  </p>
                </button>
                <button
                  onClick={() => {
                    setCaseStatus('all');
                    setCaseType('Criminal');
                    performSearch();
                  }}
                  className="p-4 rounded-lg transition-all duration-200 hover:shadow-md text-left"
                  style={{ backgroundColor: Colors.lightGray }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.red + '20' }}>
                      <svg className="w-5 h-5" style={{ color: Colors.red }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-medium" style={{ color: Colors.deepBlue }}>Criminal Cases</span>
                  </div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>
                    {cases.filter(c => c.type === 'Criminal').length} criminal cases
                  </p>
                </button>
                <button
                  onClick={() => {
                    setSearchType('customer');
                    document.querySelector('input[type="text"]')?.focus();
                  }}
                  className="p-4 rounded-lg transition-all duration-200 hover:shadow-md text-left"
                  style={{ backgroundColor: Colors.lightGray }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepTeal + '20' }}>
                      <svg className="w-5 h-5" style={{ color: Colors.deepTeal }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-medium" style={{ color: Colors.deepBlue }}>Search by Customer</span>
                  </div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>
                    Find cases by customer name or ID
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Case Details Modal */}
        {selectedCase && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Modal Header */}
              <div className="p-6 border-b" style={{ borderColor: Colors.lightGray }}>
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                      Case Details
                    </h2>
                    <p className="text-sm" style={{ color: Colors.smokyGray }}>
                      {selectedCase.caseNumber} • {selectedCase.title}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedCase(null)}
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
              <div className="flex-1 overflow-y-auto">
                <div className="p-6">
                  {/* Tabs */}
                  <div className="flex border-b mb-6" style={{ borderColor: Colors.lightGray }}>
                    <button
                      onClick={() => setActiveTab('details')}
                      className={`px-4 py-3 font-medium transition-colors duration-200 ${activeTab === 'details' ? 'border-b-2' : ''}`}
                      style={{
                        color: activeTab === 'details' ? Colors.deepTeal : Colors.gray,
                        borderColor: activeTab === 'details' ? Colors.deepTeal : 'transparent'
                      }}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab('parties')}
                      className={`px-4 py-3 font-medium transition-colors duration-200 ${activeTab === 'parties' ? 'border-b-2' : ''}`}
                      style={{
                        color: activeTab === 'parties' ? Colors.deepTeal : Colors.gray,
                        borderColor: activeTab === 'parties' ? Colors.deepTeal : 'transparent'
                      }}
                    >
                      Parties
                    </button>
                    <button
                      onClick={() => setActiveTab('timeline')}
                      className={`px-4 py-3 font-medium transition-colors duration-200 ${activeTab === 'timeline' ? 'border-b-2' : ''}`}
                      style={{
                        color: activeTab === 'timeline' ? Colors.deepTeal : Colors.gray,
                        borderColor: activeTab === 'timeline' ? Colors.deepTeal : 'transparent'
                      }}
                    >
                      Timeline
                    </button>
                    <button
                      onClick={() => setActiveTab('documents')}
                      className={`px-4 py-3 font-medium transition-colors duration-200 ${activeTab === 'documents' ? 'border-b-2' : ''}`}
                      style={{
                        color: activeTab === 'documents' ? Colors.deepTeal : Colors.gray,
                        borderColor: activeTab === 'documents' ? Colors.deepTeal : 'transparent'
                      }}
                    >
                      Documents ({selectedCase.documents})
                    </button>
                  </div>

                  {activeTab === 'details' && (
                    <div className="space-y-6">
                      {/* Case Header */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${getTypeColor(selectedCase.type)}` }}>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                          <div>
                            <h3 className="text-xl font-bold mb-1" style={{ color: Colors.deepBlue }}>
                              {selectedCase.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm text-gray-600">{selectedCase.caseNumber}</span>
                              <span className="text-sm text-gray-600">•</span>
                              <span className="text-sm text-gray-600">{selectedCase.type}</span>
                              <span className="text-sm text-gray-600">•</span>
                              <span className="text-sm text-gray-600">Opened: {formatDate(selectedCase.openedDate)}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span 
                              className="px-3 py-1.5 rounded-full text-sm font-semibold"
                              style={{ 
                                backgroundColor: `${getStatusColor(selectedCase.status)}20`,
                                color: getStatusColor(selectedCase.status)
                              }}
                            >
                              {selectedCase.status}
                            </span>
                            <span 
                              className="px-2.5 py-1 rounded-full text-xs font-medium"
                              style={{ 
                                backgroundColor: priorityOptions[selectedCase.priority].bgColor,
                                color: priorityOptions[selectedCase.priority].color
                              }}
                            >
                              {selectedCase.priority} Priority
                            </span>
                          </div>
                        </div>
                        <p style={{ color: Colors.deepBlue }}>
                          {selectedCase.description}
                        </p>
                      </div>

                      {/* Case Information Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <DetailItem label="Case Number" value={selectedCase.caseNumber} icon="folder" />
                          <DetailItem label="Case Type" value={selectedCase.type} icon="type" />
                          <DetailItem label="Status" value={selectedCase.status} icon="status" />
                          <DetailItem label="Priority" value={selectedCase.priority} icon="priority" />
                          <DetailItem label="Assigned Attorney" value={selectedCase.assignedTo} icon="assign" />
                        </div>
                        <div className="space-y-4">
                          <DetailItem label="Customer" value={selectedCase.customerName} icon="user" />
                          <DetailItem label="Customer ID" value={selectedCase.customerId} icon="id-card" />
                          <DetailItem label="Court" value={selectedCase.court || 'Not specified'} icon="court" />
                          <DetailItem label="Judge" value={selectedCase.judge || 'Not assigned'} icon="judge" />
                          {selectedCase.nextHearing && (
                            <DetailItem label="Next Hearing" value={formatDate(selectedCase.nextHearing)} icon="calendar" />
                          )}
                        </div>
                      </div>

                      {/* Progress and Stats */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium" style={{ color: Colors.smokyGray }}>Progress</span>
                            <span className="text-lg font-bold" style={{ color: Colors.deepBlue }}>
                              {selectedCase.progress}%
                            </span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full"
                              style={{ 
                                backgroundColor: getStatusColor(selectedCase.status),
                                width: `${selectedCase.progress}%`
                              }}
                            ></div>
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium" style={{ color: Colors.smokyGray }}>Time Open</span>
                            <span className="text-lg font-bold" style={{ color: Colors.deepBlue }}>
                              {calculateDays(selectedCase.openedDate)} days
                            </span>
                          </div>
                          <p className="text-xs" style={{ color: Colors.gray }}>
                            Since {formatDate(selectedCase.openedDate)}
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium" style={{ color: Colors.smokyGray }}>Total Fees</span>
                            <span className="text-lg font-bold" style={{ color: Colors.deepBlue }}>
                              ETB {selectedCase.fees.toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs" style={{ color: Colors.gray }}>
                            {selectedCase.totalHours} hours billed
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <h4 className="text-lg font-semibold mb-3" style={{ color: Colors.deepBlue }}>
                          Case Description
                        </h4>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <p style={{ color: Colors.smokyGray }}>{selectedCase.description}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'parties' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                        Parties Involved
                      </h3>
                      <div className="space-y-3">
                        {selectedCase.parties?.map((party, index) => (
                          <div key={index} className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium" style={{ color: Colors.deepBlue }}>{party.name}</p>
                                <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>{party.role}</p>
                              </div>
                              <button
                                onClick={() => alert(`View details for ${party.name}`)}
                                className="px-3 py-1 text-xs font-medium rounded transition-colors duration-200"
                                style={{
                                  backgroundColor: Colors.deepTeal + '20',
                                  color: Colors.deepTeal
                                }}
                              >
                                View Profile
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'timeline' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                          Case Timeline
                        </h3>
                        <button
                          onClick={() => alert('Add Timeline Event')}
                          className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                          style={{
                            backgroundColor: Colors.deepTeal,
                            color: Colors.white
                          }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Add Event
                        </button>
                      </div>
                      {selectedCase.timeline?.length > 0 ? (
                        <div className="space-y-4">
                          {selectedCase.timeline.map((event, index) => (
                            <div key={index} className="flex items-start gap-4">
                              <div className="flex flex-col items-center">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: Colors.deepTeal }}></div>
                                {index < selectedCase.timeline.length - 1 && (
                                  <div className="w-0.5 h-full" style={{ backgroundColor: Colors.lightGray }}></div>
                                )}
                              </div>
                              <div className="flex-1 pb-4">
                                <div className="bg-white border rounded-lg p-4">
                                  <div className="flex justify-between items-start mb-2">
                                    <p className="font-medium" style={{ color: Colors.deepBlue }}>{event.event}</p>
                                    <span className="text-sm" style={{ color: Colors.gray }}>{formatDate(event.date)}</span>
                                  </div>
                                  <p className="text-sm" style={{ color: Colors.smokyGray }}>{event.description}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.lightGray }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p className="text-gray-500">No timeline events recorded</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'documents' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                          Case Documents ({selectedCase.documents})
                        </h3>
                        <button
                          onClick={() => alert('Upload Document')}
                          className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                          style={{
                            backgroundColor: Colors.deepTeal,
                            color: Colors.white
                          }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Upload
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {['Initial Petition', 'Evidence Files', 'Court Orders', 'Correspondence'].map((doc, index) => (
                          <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepTeal + '20' }}>
                                <svg className="w-5 h-5" style={{ color: Colors.deepTeal }} fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <div>
                                <p className="font-medium" style={{ color: Colors.deepBlue }}>{doc}</p>
                                <p className="text-xs" style={{ color: Colors.gray }}>PDF • {Math.floor(Math.random() * 5) + 1} files</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t" style={{ borderColor: Colors.lightGray, backgroundColor: Colors.lightGray + '30' }}>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handlePrint}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepTeal,
                      border: `1px solid ${Colors.deepTeal}`
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print Case
                  </button>
                  <button
                    onClick={() => handleCaseAction('update', selectedCase)}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Update Case
                  </button>
                  <button
                    onClick={() => handleCaseAction('documents', selectedCase)}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.deepAqua,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Manage Documents
                  </button>
                  <button
                    onClick={() => handleCaseAction('timeline', selectedCase)}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.skyTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Add Timeline Event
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
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
          </svg>
        );
      case 'type':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
        );
      case 'status':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'priority':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
          </svg>
        );
      case 'assign':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        );
      case 'user':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
        );
      case 'id-card':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'court':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
          </svg>
        );
      case 'judge':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'calendar':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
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
        <p className="font-medium" style={{ color: Colors.deepBlue }}>{value}</p>
      </div>
    </div>
  );
};

export default SearchCaseInformation;