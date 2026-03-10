import React, { useState, useEffect } from 'react';
import Colors from "../../stayles/Colors";

const SearchCustomerInformation = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  // Mock customer data
  const customers = [
    {
      id: 1,
      customerId: "CUST-001",
      fullName: "Alemayehu Kebede",
      email: "alemu@email.com",
      phone: "+251911223344",
      idNumber: "ET-12345678",
      dateOfBirth: "1985-05-15",
      gender: "Male",
      nationality: "Ethiopian",
      address: "123 Main Street, Addis Ababa",
      occupation: "Business Owner",
      caseNumbers: ["CR-2024-001"],
      lastCaseDate: "2024-01-10",
      status: "Active",
      registrationDate: "2023-12-01",
      cases: [
        { id: "CR-2024-001", type: "Criminal", status: "Open", date: "2024-01-10", description: "Fraud Investigation" }
      ]
    },
    {
      id: 2,
      customerId: "CUST-002",
      fullName: "Mekdes Abebe",
      email: "mekdes@email.com",
      phone: "+251922334455",
      idNumber: "ET-87654321",
      dateOfBirth: "1990-08-22",
      gender: "Female",
      nationality: "Ethiopian",
      address: "456 Bole Road, Addis Ababa",
      occupation: "Accountant",
      caseNumbers: ["CV-2024-015", "CV-2023-098"],
      lastCaseDate: "2024-01-12",
      status: "Active",
      registrationDate: "2023-11-15",
      cases: [
        { id: "CV-2024-015", type: "Civil", status: "Closed", date: "2024-01-12", description: "Contract Dispute" },
        { id: "CV-2023-098", type: "Civil", status: "Closed", date: "2023-12-05", description: "Property Claim" }
      ]
    },
    {
      id: 3,
      customerId: "CUST-003",
      fullName: "Tesfaye Girma",
      email: "tesfaye@email.com",
      phone: "+251933445566",
      idNumber: "ET-11223344",
      dateOfBirth: "1978-12-05",
      gender: "Male",
      nationality: "Ethiopian",
      address: "789 Churchill Road, Addis Ababa",
      occupation: "Teacher",
      caseNumbers: ["FM-2024-008"],
      lastCaseDate: "2024-01-14",
      status: "Active",
      registrationDate: "2024-01-05",
      cases: [
        { id: "FM-2024-008", type: "Family", status: "Open", date: "2024-01-14", description: "Divorce Proceedings" }
      ]
    }
  ];

  // Search types with icons
  const searchTypes = [
    { value: 'all', label: 'All Fields', icon: 'search' },
    { value: 'name', label: 'Name', icon: 'user' },
    { value: 'id', label: 'ID Number', icon: 'id-card' },
    { value: 'phone', label: 'Phone', icon: 'phone' },
    { value: 'case', label: 'Case Number', icon: 'folder' },
    { value: 'email', label: 'Email', icon: 'envelope' }
  ];

  // Perform search
  const performSearch = () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const term = searchTerm.toLowerCase().trim();
      let results = [];

      switch(searchType) {
        case 'name':
          results = customers.filter(customer => 
            customer.fullName.toLowerCase().includes(term)
          );
          break;
        case 'id':
          results = customers.filter(customer => 
            customer.idNumber.toLowerCase().includes(term) ||
            customer.customerId.toLowerCase().includes(term)
          );
          break;
        case 'phone':
          results = customers.filter(customer => 
            customer.phone.includes(term)
          );
          break;
        case 'case':
          results = customers.filter(customer => 
            customer.caseNumbers.some(caseNum => 
              caseNum.toLowerCase().includes(term)
            )
          );
          break;
        case 'email':
          results = customers.filter(customer => 
            customer.email.toLowerCase().includes(term)
          );
          break;
        case 'all':
        default:
          results = customers.filter(customer => 
            customer.fullName.toLowerCase().includes(term) ||
            customer.idNumber.toLowerCase().includes(term) ||
            customer.customerId.toLowerCase().includes(term) ||
            customer.phone.includes(term) ||
            customer.email.toLowerCase().includes(term) ||
            customer.caseNumbers.some(caseNum => 
              caseNum.toLowerCase().includes(term)
            )
          );
          break;
      }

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

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Calculate age from date of birth
  const calculateAge = (dateOfBirth) => {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'active': return Colors.lightTeal;
      case 'pending': return Colors.skyTeal;
      case 'inactive': return Colors.red;
      case 'open': return Colors.deepTeal;
      case 'closed': return Colors.gray;
      default: return Colors.deepBlue;
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch(status.toLowerCase()) {
      case 'active':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        );
      case 'pending':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  // Get search type icon
  const getSearchTypeIcon = (type) => {
    switch(type) {
      case 'user':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        );
      case 'id-card':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
          </svg>
        );
      case 'phone':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        );
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
        );
      case 'envelope':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        );
    }
  };

  // Handle print
  const handlePrint = () => {
    const printContent = document.createElement('div');
    printContent.innerHTML = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1 style="color: #2C3E50; border-bottom: 2px solid #2C3E50; padding-bottom: 10px;">
          Customer Details - ${selectedCustomer?.fullName}
        </h1>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
          <div>
            <p><strong>Customer ID:</strong> ${selectedCustomer?.customerId}</p>
            <p><strong>Full Name:</strong> ${selectedCustomer?.fullName}</p>
            <p><strong>ID Number:</strong> ${selectedCustomer?.idNumber}</p>
            <p><strong>Date of Birth:</strong> ${formatDate(selectedCustomer?.dateOfBirth)} (${calculateAge(selectedCustomer?.dateOfBirth)} years)</p>
            <p><strong>Gender:</strong> ${selectedCustomer?.gender}</p>
            <p><strong>Nationality:</strong> ${selectedCustomer?.nationality}</p>
          </div>
          <div>
            <p><strong>Occupation:</strong> ${selectedCustomer?.occupation}</p>
            <p><strong>Email:</strong> ${selectedCustomer?.email}</p>
            <p><strong>Phone:</strong> ${selectedCustomer?.phone}</p>
            <p><strong>Address:</strong> ${selectedCustomer?.address}</p>
            <p><strong>Status:</strong> ${selectedCustomer?.status}</p>
            <p><strong>Registration Date:</strong> ${formatDate(selectedCustomer?.registrationDate)}</p>
          </div>
        </div>
        <h2 style="color: #2C3E50; margin-top: 30px; border-bottom: 1px solid #2C3E50; padding-bottom: 5px;">
          Case History
        </h2>
        <ul style="margin-top: 10px;">
          ${selectedCustomer?.caseNumbers.map(caseNum => `<li>${caseNum}</li>`).join('')}
        </ul>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 12px; color: #666;">
          Printed on ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}
        </div>
      </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Customer Details - ${selectedCustomer?.fullName}</title>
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
    const recent = localStorage.getItem('customerSearchRecent');
    return recent ? JSON.parse(recent) : [];
  };

  // Save search to recent
  const saveToRecentSearches = (term, type) => {
    const recent = getRecentSearches();
    const newSearch = { term, type, timestamp: new Date().toISOString() };
    const filtered = recent.filter(s => s.term !== term);
    const updated = [newSearch, ...filtered].slice(0, 5);
    localStorage.setItem('customerSearchRecent', JSON.stringify(updated));
  };

  // Handle search
  const handleSearch = () => {
    if (searchTerm.trim()) {
      saveToRecentSearches(searchTerm, searchType);
      performSearch();
    }
  };

  useEffect(() => {
    if (searchTerm) {
      const timeoutId = setTimeout(performSearch, 300);
      return () => clearTimeout(timeoutId);
    }
  }, [searchTerm]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                Search Customer Information
              </h1>
              <p className="text-sm md:text-base" style={{ color: Colors.smokyGray }}>
                Search and view detailed customer information
              </p>
            </div>
            <button
              onClick={() => alert('Add New Customer')}
              className="px-4 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-2"
              style={{
                backgroundColor: Colors.deepAqua,
                color: Colors.white
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Customer
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>Total Customers</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{customers.length}</p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTeal + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.lightTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.lightTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>Active</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {customers.filter(c => c.status === 'Active').length}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTeal + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.lightTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.skyTeal}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>Total Cases</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {customers.reduce((total, customer) => total + customer.caseNumbers.length, 0)}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.skyTeal + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.skyTeal }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm" style={{ borderLeft: `4px solid ${Colors.deepAqua}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: Colors.smokyGray }}>This Month</p>
                  <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                    {customers.filter(c => new Date(c.registrationDate).getMonth() === new Date().getMonth()).length}
                  </p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepAqua + '20' }}>
                  <svg className="w-6 h-6" style={{ color: Colors.deepAqua }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Panel */}
        <div className="bg-white rounded-xl p-4 md:p-6 mb-6 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="lg:col-span-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, ID number, phone, email, or case number..."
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

            <div className="flex gap-2">
              <div className="relative flex-1">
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
                    Search
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Search Tips */}
          <div className="rounded-lg p-4" style={{ backgroundColor: Colors.lightGray + '50', border: `1px solid ${Colors.deepBlueShade}20` }}>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepTeal + '20' }}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepTeal }}>
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium mb-2" style={{ color: Colors.deepBlue }}>Search Tips:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: Colors.deepTeal }}></div>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>Search by full name or partial name</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: Colors.deepTeal }}></div>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>Use specific search types for accuracy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: Colors.deepTeal }}></div>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>Press Enter to search quickly</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: Colors.deepTeal }}></div>
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>Include dashes in ID numbers</span>
                  </div>
                </div>
              </div>
            </div>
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
                    Found {searchResults.length} customer{searchResults.length !== 1 ? 's' : ''} matching "{searchTerm}"
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSearchResults([]);
                    }}
                    className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.deepBlueShade}`
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Clear Results
                  </button>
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

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {searchResults.map((customer) => (
                <div 
                  key={customer.id} 
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border"
                  style={{ borderColor: Colors.lightGray }}
                >
                  {/* Customer Header */}
                  <div className="p-5" style={{ borderBottom: `1px solid ${Colors.lightGray}` }}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center mt-1" 
                          style={{ backgroundColor: Colors.deepTeal + '20', color: Colors.deepTeal }}>
                          <span className="text-lg font-bold">{customer.fullName.charAt(0)}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-1" style={{ color: Colors.deepBlue }}>
                            {customer.fullName}
                          </h3>
                          <p className="text-sm" style={{ color: Colors.smokyGray }}>
                            ID: {customer.customerId}
                          </p>
                        </div>
                      </div>
                      <span 
                        className="px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                        style={{ 
                          backgroundColor: `${getStatusColor(customer.status)}20`,
                          color: getStatusColor(customer.status)
                        }}
                      >
                        {getStatusIcon(customer.status)}
                        {customer.status}
                      </span>
                    </div>

                    {/* Quick Info */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded" style={{ backgroundColor: Colors.lightGray }}>
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepBlue }}>
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs" style={{ color: Colors.gray }}>Age</p>
                          <p className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                            {calculateAge(customer.dateOfBirth)} years
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded" style={{ backgroundColor: Colors.lightGray }}>
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepBlue }}>
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs" style={{ color: Colors.gray }}>Location</p>
                          <p className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                            Addis Ababa
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded" style={{ backgroundColor: Colors.lightGray }}>
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepBlue }}>
                            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs" style={{ color: Colors.gray }}>Occupation</p>
                          <p className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                            {customer.occupation}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded" style={{ backgroundColor: Colors.lightGray }}>
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: Colors.deepBlue }}>
                            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs" style={{ color: Colors.gray }}>Cases</p>
                          <p className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                            {customer.caseNumbers.length}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-4" style={{ backgroundColor: Colors.lightGray + '30' }}>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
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
                        View Details
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCustomer(customer);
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
                        onClick={() => alert(`Editing ${customer.fullName}...`)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.deepAqua,
                          color: Colors.white
                        }}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit Customer
                      </button>
                      <button
                        onClick={() => alert(`Adding new case for ${customer.fullName}...`)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.skyTeal,
                          color: Colors.white
                        }}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add New Case
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : searchTerm ? (
          // No Results Found
          <div className="bg-white rounded-xl shadow p-8 md:p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
              No matching customers found
            </h3>
            <p className="mb-6 max-w-md mx-auto" style={{ color: Colors.smokyGray }}>
              We couldn't find any customers matching "{searchTerm}". Try adjusting your search terms or search type.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  setSearchTerm('');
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
                onClick={() => alert('Add New Customer')}
                className="px-6 py-3 font-medium rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: Colors.white,
                  color: Colors.deepTeal,
                  border: `1px solid ${Colors.deepTeal}`
                }}
              >
                Add New Customer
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
                Search Customer Information
              </h3>
              <p className="mb-4 max-w-md mx-auto" style={{ color: Colors.smokyGray }}>
                Enter search terms to find customer information. You can search by name, ID, phone, email, or case number.
              </p>
            </div>
            
            {/* Recent Searches */}
            {getRecentSearches().length > 0 && (
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                  Recent Searches
                </h4>
                <div className="flex flex-wrap gap-2">
                  {getRecentSearches().map((search, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSearchTerm(search.term);
                        setSearchType(search.type);
                        performSearch();
                      }}
                      className="px-4 py-2 rounded-full text-sm transition-colors duration-200 flex items-center gap-2"
                      style={{
                        backgroundColor: Colors.lightGray,
                        color: Colors.deepBlue
                      }}
                    >
                      <span>{search.term}</span>
                      <span className="text-xs opacity-75">
                        ({searchTypes.find(t => t.value === search.type)?.label})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Examples */}
            <div>
              <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                Search Examples
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchTypes.slice(1).map((type) => (
                  <div key={type.value} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                    onClick={() => {
                      setSearchType(type.value);
                      document.querySelector('input[type="text"]')?.focus();
                    }}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.deepTeal + '20' }}>
                        {getSearchTypeIcon(type.icon)}
                      </div>
                      <div>
                        <p className="font-medium" style={{ color: Colors.deepBlue }}>{type.label}</p>
                        <p className="text-sm" style={{ color: Colors.smokyGray }}>
                          {type.value === 'name' && "Search by customer's full or partial name"}
                          {type.value === 'id' && "Search by ID number or customer ID"}
                          {type.value === 'phone' && "Search by phone number"}
                          {type.value === 'email' && "Search by email address"}
                          {type.value === 'case' && "Search by case number"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Customer Details Modal */}
        {selectedCustomer && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Modal Header */}
              <div className="p-6 border-b" style={{ borderColor: Colors.lightGray }}>
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                      Customer Details
                    </h2>
                    <p className="text-sm" style={{ color: Colors.smokyGray }}>
                      Customer ID: {selectedCustomer.customerId}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedCustomer(null)}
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
                      Details
                    </button>
                    <button
                      onClick={() => setActiveTab('cases')}
                      className={`px-4 py-3 font-medium transition-colors duration-200 ${activeTab === 'cases' ? 'border-b-2' : ''}`}
                      style={{
                        color: activeTab === 'cases' ? Colors.deepTeal : Colors.gray,
                        borderColor: activeTab === 'cases' ? Colors.deepTeal : 'transparent'
                      }}
                    >
                      Cases ({selectedCustomer.cases.length})
                    </button>
                    <button
                      onClick={() => setActiveTab('activity')}
                      className={`px-4 py-3 font-medium transition-colors duration-200 ${activeTab === 'activity' ? 'border-b-2' : ''}`}
                      style={{
                        color: activeTab === 'activity' ? Colors.deepTeal : Colors.gray,
                        borderColor: activeTab === 'activity' ? Colors.deepTeal : 'transparent'
                      }}
                    >
                      Activity
                    </button>
                  </div>

                  {activeTab === 'details' && (
                    <div className="space-y-6">
                      {/* Customer Header */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center" 
                              style={{ backgroundColor: Colors.deepTeal, color: Colors.white }}>
                              <span className="text-2xl font-bold">{selectedCustomer.fullName.charAt(0)}</span>
                            </div>
                            <div>
                              <h3 className="text-xl font-bold mb-1" style={{ color: Colors.deepBlue }}>
                                {selectedCustomer.fullName}
                              </h3>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm text-gray-600">ID: {selectedCustomer.idNumber}</span>
                                <span className="text-sm text-gray-600">•</span>
                                <span className="text-sm text-gray-600">{selectedCustomer.gender}</span>
                                <span className="text-sm text-gray-600">•</span>
                                <span className="text-sm text-gray-600">{calculateAge(selectedCustomer.dateOfBirth)} years</span>
                              </div>
                            </div>
                          </div>
                          <span 
                            className="px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5"
                            style={{ 
                              backgroundColor: `${getStatusColor(selectedCustomer.status)}20`,
                              color: getStatusColor(selectedCustomer.status)
                            }}
                          >
                            {getStatusIcon(selectedCustomer.status)}
                            {selectedCustomer.status}
                          </span>
                        </div>
                      </div>

                      {/* Customer Information Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <DetailItem label="Full Name" value={selectedCustomer.fullName} icon="user" />
                          <DetailItem label="Date of Birth" value={`${formatDate(selectedCustomer.dateOfBirth)} (${calculateAge(selectedCustomer.dateOfBirth)} years)`} icon="calendar" />
                          <DetailItem label="Gender" value={selectedCustomer.gender} icon="gender" />
                          <DetailItem label="Nationality" value={selectedCustomer.nationality} icon="flag" />
                          <DetailItem label="Occupation" value={selectedCustomer.occupation} icon="briefcase" />
                        </div>
                        <div className="space-y-4">
                          <DetailItem label="Email Address" value={selectedCustomer.email} icon="email" />
                          <DetailItem label="Phone Number" value={selectedCustomer.phone} icon="phone" />
                          <DetailItem label="Address" value={selectedCustomer.address} icon="location" />
                          <DetailItem label="Registration Date" value={formatDate(selectedCustomer.registrationDate)} icon="register" />
                          <DetailItem label="Last Case Date" value={formatDate(selectedCustomer.lastCaseDate)} icon="case" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'cases' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                          Case History
                        </h3>
                        <button
                          onClick={() => alert('Add New Case')}
                          className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                          style={{
                            backgroundColor: Colors.deepTeal,
                            color: Colors.white
                          }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          New Case
                        </button>
                      </div>
                      {selectedCustomer.cases.length > 0 ? (
                        <div className="space-y-3">
                          {selectedCustomer.cases.map((caseItem, index) => (
                            <div key={index} className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="flex items-center gap-3 mb-2">
                                    <span className="font-medium" style={{ color: Colors.deepBlue }}>{caseItem.id}</span>
                                    <span 
                                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                                      style={{ 
                                        backgroundColor: `${getStatusColor(caseItem.status)}20`,
                                        color: getStatusColor(caseItem.status)
                                      }}
                                    >
                                      {caseItem.status}
                                    </span>
                                  </div>
                                  <p className="text-sm" style={{ color: Colors.smokyGray }}>{caseItem.description}</p>
                                  <p className="text-xs mt-1" style={{ color: Colors.gray }}>{formatDate(caseItem.date)}</p>
                                </div>
                                <button
                                  onClick={() => alert(`Viewing case ${caseItem.id}...`)}
                                  className="px-3 py-1 text-xs font-medium rounded transition-colors duration-200"
                                  style={{
                                    backgroundColor: Colors.deepTeal,
                                    color: Colors.white
                                  }}
                                >
                                  View Case
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.lightGray }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p className="text-gray-500">No cases found for this customer</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'activity' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold" style={{ color: Colors.deepBlue }}>
                        Recent Activity
                      </h3>
                      <div className="space-y-3">
                        <ActivityItem 
                          icon="case"
                          title="Case Created"
                          description="New case CV-2024-015 was created"
                          time="2 days ago"
                          color={Colors.deepTeal}
                        />
                        <ActivityItem 
                          icon="edit"
                          title="Profile Updated"
                          description="Contact information updated"
                          time="1 week ago"
                          color={Colors.deepAqua}
                        />
                        <ActivityItem 
                          icon="phone"
                          title="Contact Made"
                          description="Phone call with customer"
                          time="2 weeks ago"
                          color={Colors.skyTeal}
                        />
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
                    Print Details
                  </button>
                  <button
                    onClick={() => alert(`Editing ${selectedCustomer.fullName}...`)}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Customer
                  </button>
                  <button
                    onClick={() => alert(`New case for ${selectedCustomer.fullName}...`)}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.deepAqua,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add New Case
                  </button>
                  <button
                    onClick={() => alert(`Contacting ${selectedCustomer.fullName}...`)}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 hover:shadow-md"
                    style={{
                      backgroundColor: Colors.skyTeal,
                      color: Colors.white
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Contact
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
      case 'calendar':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
        );
      case 'gender':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 5a1 1 0 100 2 1 1 0 000-2zm5 0a1 1 0 100 2 1 1 0 000-2zM9 11a1 1 0 100 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
          </svg>
        );
      case 'flag':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z" clipRule="evenodd" />
          </svg>
        );
      case 'briefcase':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
            <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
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
      case 'location':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        );
      case 'register':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        );
      case 'case':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
            <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H2h2a2 2 0 002-2v-2z" />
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

// Helper component for activity items
const ActivityItem = ({ icon, title, description, time, color }) => {
  const getIcon = () => {
    switch(icon) {
      case 'case':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
          </svg>
        );
      case 'edit':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        );
      case 'phone':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.21-.502l4.435.74a1 1 0 01.684.949V19a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
      <div className="p-2 rounded-full" style={{ backgroundColor: color + '20', color: color }}>
        {getIcon()}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium" style={{ color: Colors.deepBlue }}>{title}</p>
            <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>{description}</p>
          </div>
          <span className="text-xs" style={{ color: Colors.gray }}>{time}</span>
        </div>
      </div>
    </div>
  );
};

export default SearchCustomerInformation;