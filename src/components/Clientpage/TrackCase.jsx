import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Search,
  Filter,
  FileText,
  Calendar,
  Clock,
  User,
  Scale,
  Gavel,
  MapPin,
  CheckCircle,
  XCircle,
  Clock as TimeIcon,
  AlertCircle,
  Eye,
  Download,
  Printer,
  Share2,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  History,
  Bell,
  MessageSquare,
  Bookmark,
  ExternalLink,
  Info,
  HelpCircle,
  Shield,
  Lock,
  Tag,
  AlertTriangle,
  BookOpen,
  Folder,
  Users,
  Building,
  Phone,
  Mail,
  Globe,
  Award,
  Target,
  TrendingUp,
  BarChart,
  PieChart
} from 'lucide-react';
import ReusableForm from '../../forms/ReusableForm'; // Your reusable form component
import Colors from '../../stayles/Colors';

function TrackCase() {
  const [searchMethod, setSearchMethod] = useState('caseNumber');
  const [caseDetails, setCaseDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [expandedSection, setExpandedSection] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock client authentication
  const currentClient = {
    id: 'CLIENT-001-2024',
    name: 'Alice Smith',
    email: 'alice.smith@example.com',
    phone: '+251 91 234 5678',
    caseNumbers: ['CIMS-2023-001', 'CIMS-2024-005']
  };

  // Search form validation
  const searchSchema = Yup.object({
    caseNumber: Yup.string().when('searchMethod', {
      is: 'caseNumber',
      then: (schema) => schema
        .required('Case number is required')
        .matches(/^CIMS-\d{4}-\d{3}$/, 'Invalid case number format (e.g., CIMS-2023-001)'),
    }),
    fullName: Yup.string().when('searchMethod', {
      is: 'personalInfo',
      then: (schema) => schema.required('Full name is required'),
    }),
    dateOfBirth: Yup.string().when('searchMethod', {
      is: 'personalInfo',
      then: (schema) => schema.required('Date of birth is required'),
    }),
    searchMethod: Yup.string().required(),
  });

  // Initial search values
  const initialSearchValues = {
    searchMethod: 'caseNumber',
    caseNumber: '',
    fullName: '',
    dateOfBirth: '',
  };

  // Search form fields
  const searchFields = [
    {
      name: 'caseNumber',
      label: 'Case Number',
      type: 'text',
      placeholder: 'e.g., CIMS-2023-001',
    },
    {
      name: 'fullName',
      label: 'Full Name (as registered)',
      type: 'text',
      placeholder: 'Enter your full legal name',
    },
    {
      name: 'dateOfBirth',
      label: 'Date of Birth',
      type: 'date',
      placeholder: 'YYYY-MM-DD',
    },
  ];

  // Mock case data with all attributes
  const mockCaseData = {
    // Basic Information
    clientName: 'Alice Smith',
    caseId: 'CIMS-2023-001',
    caseNumber: 'CIMS-2023-001',
    caseTitle: 'Property Boundary Dispute - Residential Plot #123',
    caseType: 'Civil Litigation',
    caseCategory: 'Property Law',
    subCategory: 'Boundary Dispute',
    
    // Status Information
    currentStatus: 'In Litigation',
    statusColor: Colors.deepTeal,
    priority: 'High Priority',
    confidentiality: 'Confidential',
    
    // Dates
    filingDate: 'January 15, 2023',
    lastUpdated: '2025-06-10',
    nextHearing: {
      date: '2025-07-15',
      time: '10:30 AM',
      courtroom: 'Courtroom 3',
      judge: 'Hon. Judge Alemayehu Bekele',
      hearingType: 'Evidence Hearing'
    },
    estimatedCompletion: 'Q4 2025',
    
    // Parties Involved
    clientRole: 'Plaintiff',
    opponent: 'David Johnson',
    opponentRepresentative: 'Adv. Solomon Tesfaye',
    yourAdvocate: 'Adv. Mekdes Abebe - Justice Legal Services',
    advocateContact: '+251 92 345 6789',
    
    // Case Details
    description: 'Dispute over property boundary lines between adjacent residential plots. The case involves survey discrepancies and historical land use claims.',
    stage: 'Evidence Submission Phase',
    stageProgress: 65,
    
    // Financial Information
    courtFees: 'ETB 5,000',
    estimatedCost: 'ETB 25,000 - 35,000',
    paymentsMade: 'ETB 15,000',
    
    // Timeline
    timeline: [
      {
        date: '2023-01-15',
        event: 'Case Filed',
        description: 'Initial complaint submitted and accepted by court',
        status: 'completed',
        icon: '📄',
        documents: ['Complaint Form', 'Property Documents']
      },
      {
        date: '2023-03-10',
        event: 'Preliminary Hearing',
        description: 'Both parties present, case assigned to Judge Bekele',
        status: 'completed',
        icon: '⚖️',
        documents: ['Hearing Minutes']
      },
      {
        date: '2023-06-05',
        event: 'Evidence Submission Deadline',
        description: 'Both parties submitted initial evidence packages',
        status: 'completed',
        icon: '📑',
        documents: ['Survey Reports', 'Witness Statements']
      },
      {
        date: '2024-02-20',
        event: 'Mediation Session',
        description: 'Court-ordered mediation - no settlement reached',
        status: 'completed',
        icon: '🤝',
        documents: ['Mediation Report']
      },
      {
        date: '2024-10-15',
        event: 'Expert Witness Testimony',
        description: 'Land survey expert presented findings',
        status: 'completed',
        icon: '🔍',
        documents: ['Expert Report']
      },
      {
        date: '2025-07-15',
        event: 'Evidence Hearing',
        description: 'Final evidence presentation and cross-examination',
        status: 'upcoming',
        icon: '👥',
        documents: []
      },
      {
        date: '2025-09-10',
        event: 'Final Arguments',
        description: 'Closing arguments from both parties',
        status: 'pending',
        icon: '🗣️',
        documents: []
      },
      {
        date: '2025-11-15',
        event: 'Judgment',
        description: 'Expected judgment delivery date',
        status: 'pending',
        icon: '⚖️',
        documents: []
      }
    ],
    
    // Documents
    documents: [
      { 
        name: 'Initial Complaint Form', 
        date: '2023-01-15', 
        type: 'filing',
        size: '2.4 MB',
        category: 'Court Filing'
      },
      { 
        name: 'Property Survey Report', 
        date: '2023-05-20', 
        type: 'evidence',
        size: '5.7 MB',
        category: 'Evidence'
      },
      { 
        name: 'Witness Statements (3)', 
        date: '2023-06-01', 
        type: 'evidence',
        size: '3.2 MB',
        category: 'Evidence'
      },
      { 
        name: 'Land Certificate Copy', 
        date: '2023-02-10', 
        type: 'evidence',
        size: '1.8 MB',
        category: 'Evidence'
      },
      { 
        name: 'Mediation Session Report', 
        date: '2024-02-25', 
        type: 'report',
        size: '1.5 MB',
        category: 'Reports'
      },
      { 
        name: 'Expert Witness Report', 
        date: '2024-10-20', 
        type: 'report',
        size: '4.3 MB',
        category: 'Expert Testimony'
      }
    ],
    
    // Recent Updates
    recentUpdates: [
      {
        date: '2025-06-10',
        update: 'Next hearing scheduled for July 15, 2025 at 10:30 AM',
        type: 'scheduling',
        importance: 'high'
      },
      {
        date: '2025-05-25',
        update: 'Additional evidence submitted by opposing party',
        type: 'proceedings',
        importance: 'medium'
      },
      {
        date: '2025-05-10',
        update: 'Court approved extension for final evidence submission',
        type: 'proceedings',
        importance: 'medium'
      },
      {
        date: '2025-04-30',
        update: 'Case status updated to "In Litigation"',
        type: 'status',
        importance: 'high'
      }
    ],
    
    // Case Statistics
    statistics: {
      daysActive: 875,
      hearingsHeld: 4,
      documentsFiled: 23,
      evidenceItems: 15,
      witnessesListed: 6,
      motionsFiled: 3
    },
    
    // Related Cases
    relatedCases: [
      { id: 'CIMS-2022-045', title: 'Similar Boundary Dispute', status: 'Resolved', relation: 'Similar Issue' },
      { id: 'CIMS-2024-005', title: 'Property Ownership Case', status: 'Pending', relation: 'Same Property' }
    ],
    
    // Court Information
    court: {
      name: 'Sheka Zone 1st Instant Court',
      division: 'Civil Division',
      location: 'Mizan-Aman, Ethiopia',
      clerk: 'Mrs. Selamawit Tekle',
      clerkContact: '+251 91 876 5432'
    }
  };

  // Handle search
  const handleSearch = async (values, { resetForm }) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add to search history
      const searchEntry = {
        method: values.searchMethod,
        query: values.searchMethod === 'caseNumber' ? values.caseNumber : `${values.fullName} (${values.dateOfBirth})`,
        timestamp: new Date().toISOString(),
        result: 'found'
      };
      
      setSearchHistory(prev => [searchEntry, ...prev.slice(0, 4)]);
      setCaseDetails(mockCaseData);
      setActiveTab('overview');
      
    } catch (error) {
      console.error('Error searching case:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'in litigation': return { bg: Colors.lightTealShade, text: Colors.deepTeal, border: Colors.lightTeal };
      case 'completed': return { bg: '#F0F9FF', text: '#0369A1', border: '#7DD3FC' };
      case 'pending': return { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B' };
      case 'dismissed': return { bg: '#F5F5F5', text: Colors.smokyGray, border: Colors.lightGray };
      case 'appealed': return { bg: '#FEF2F2', text: Colors.red, border: '#FCA5A5' };
      default: return { bg: Colors.backgroundColor, text: Colors.deepBlue, border: Colors.lightGray };
    }
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High Priority': return { bg: '#FEF2F2', text: Colors.red, icon: <AlertTriangle size={14} /> };
      case 'Medium Priority': return { bg: '#FEF3C7', text: '#92400E', icon: <AlertCircle size={14} /> };
      case 'Low Priority': return { bg: '#ECFDF5', text: '#047857', icon: <Info size={14} /> };
      default: return { bg: Colors.backgroundColor, text: Colors.deepBlue, icon: <Info size={14} /> };
    }
  };

  // Get timeline status icon
  const getTimelineStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle size={16} style={{ color: Colors.deepTeal }} />;
      case 'upcoming': return <Clock size={16} style={{ color: Colors.skyTeal }} />;
      case 'pending': return <TimeIcon size={16} style={{ color: Colors.smokyGray }} />;
      default: return <Info size={16} style={{ color: Colors.smokyGray }} />;
    }
  };

  // Clear search
  const clearSearch = () => {
    setCaseDetails(null);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8" style={{ backgroundColor: Colors.backgroundColor }}>
      {/* Header */}
      <header className="mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-full" style={{ backgroundColor: Colors.lightTealShade }}>
                  <Search size={24} style={{ color: Colors.deepTeal }} />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold" style={{ color: Colors.deepBlue }}>
                    Track Your Case
                  </h1>
                  <p className="text-base mt-1" style={{ color: Colors.smokyGray }}>
                    Monitor your court case status, timeline, and updates
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-3">
              <div className="bg-white rounded-xl p-4 border text-center"
                style={{ borderColor: Colors.lightGray }}>
                <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                  {currentClient.caseNumbers.length}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                  Your Cases
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="flex items-start gap-3 p-4 rounded-lg mb-4"
            style={{ 
              backgroundColor: Colors.lightTealShade,
              border: `1px solid ${Colors.lightTeal}`
            }}>
            <Shield size={20} style={{ color: Colors.deepTeal, flexShrink: 0 }} />
            <div>
              <p className="font-medium text-sm mb-1" style={{ color: Colors.deepTeal }}>
                Case Privacy Protected
              </p>
              <p className="text-xs" style={{ color: Colors.smokyGray }}>
                You can only track your own cases. Other cases are confidential and cannot be accessed.
                All searches are logged for security purposes.
              </p>
            </div>
            <Lock size={16} style={{ color: Colors.deepTeal, flexShrink: 0 }} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Search Section */}
        <div className="bg-white rounded-xl border p-6 mb-6" style={{ borderColor: Colors.lightGray }}>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
            <Search size={20} />
            Search Your Case
          </h2>
          
          {/* Search Method Toggle */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              <button
                onClick={() => setSearchMethod('caseNumber')}
                className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${
                  searchMethod === 'caseNumber' ? '' : 'opacity-70'
                }`}
                style={{
                  backgroundColor: searchMethod === 'caseNumber' ? Colors.lightTealShade : Colors.backgroundColor,
                  color: searchMethod === 'caseNumber' ? Colors.deepTeal : Colors.smokyGray,
                  border: `1px solid ${searchMethod === 'caseNumber' ? Colors.lightTeal : Colors.lightGray}`
                }}
              >
                <FileText size={16} />
                Search by Case Number
              </button>
              
              <button
                onClick={() => setSearchMethod('personalInfo')}
                className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${
                  searchMethod === 'personalInfo' ? '' : 'opacity-70'
                }`}
                style={{
                  backgroundColor: searchMethod === 'personalInfo' ? Colors.lightTealShade : Colors.backgroundColor,
                  color: searchMethod === 'personalInfo' ? Colors.deepTeal : Colors.smokyGray,
                  border: `1px solid ${searchMethod === 'personalInfo' ? Colors.lightTeal : Colors.lightGray}`
                }}
              >
                <User size={16} />
                Search by Personal Information
              </button>
            </div>

            {/* Search Form */}
            <ReusableForm
              id="case-search-form"
              fields={searchFields.filter(field => 
                searchMethod === 'caseNumber' 
                  ? field.name === 'caseNumber'
                  : field.name !== 'caseNumber'
              )}
              initialValues={initialSearchValues}
              validationSchema={searchSchema}
              onSubmit={handleSearch}
              render={(formik) => (
                <div className="space-y-4">
                  <input type="hidden" name="searchMethod" value={searchMethod} />
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    {searchMethod === 'caseNumber' ? (
                      <div className="flex-1">
                        <div className="text-sm mb-2" style={{ color: Colors.deepBlue }}>
                          Enter your case number (format: CIMS-YYYY-NNN)
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            name="caseNumber"
                            placeholder="CIMS-2023-001"
                            value={formik.values.caseNumber}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="flex-1 border p-3 rounded-lg"
                            style={{ 
                              backgroundColor: Colors.backgroundColor,
                              borderColor: Colors.lightGray,
                              color: Colors.deepBlue
                            }}
                          />
                          <button
                            type="submit"
                            disabled={loading || !formik.isValid}
                            className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{
                              backgroundColor: loading || !formik.isValid ? Colors.mediumGray : Colors.deepTeal,
                              color: Colors.white
                            }}
                          >
                            {loading ? (
                              <RefreshCw size={18} className="animate-spin" />
                            ) : (
                              <Search size={18} />
                            )}
                            {loading ? 'Searching...' : 'Search Case'}
                          </button>
                        </div>
                        {formik.touched.caseNumber && formik.errors.caseNumber && (
                          <div className="text-red-500 text-sm mt-1">{formik.errors.caseNumber}</div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4 flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <input
                              type="text"
                              name="fullName"
                              placeholder="Full Legal Name"
                              value={formik.values.fullName}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              className="w-full border p-3 rounded-lg"
                              style={{ 
                                backgroundColor: Colors.backgroundColor,
                                borderColor: Colors.lightGray,
                                color: Colors.deepBlue
                              }}
                            />
                            {formik.touched.fullName && formik.errors.fullName && (
                              <div className="text-red-500 text-sm mt-1">{formik.errors.fullName}</div>
                            )}
                          </div>
                          <div>
                            <input
                              type="date"
                              name="dateOfBirth"
                              value={formik.values.dateOfBirth}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              className="w-full border p-3 rounded-lg"
                              style={{ 
                                backgroundColor: Colors.backgroundColor,
                                borderColor: Colors.lightGray,
                                color: Colors.deepBlue
                              }}
                            />
                            {formik.touched.dateOfBirth && formik.errors.dateOfBirth && (
                              <div className="text-red-500 text-sm mt-1">{formik.errors.dateOfBirth}</div>
                            )}
                          </div>
                        </div>
                        <button
                          type="submit"
                          disabled={loading || !formik.isValid}
                          className="w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{
                            backgroundColor: loading || !formik.isValid ? Colors.mediumGray : Colors.deepTeal,
                            color: Colors.white
                          }}
                        >
                          {loading ? (
                            <RefreshCw size={18} className="animate-spin" />
                          ) : (
                            <Search size={18} />
                          )}
                          {loading ? 'Searching...' : 'Search My Cases'}
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {/* Quick Case Numbers */}
                  {currentClient.caseNumbers.length > 0 && (
                    <div className="pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-sm mb-2" style={{ color: Colors.deepBlue }}>
                        Your Recent Cases:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {currentClient.caseNumbers.map((caseNum) => (
                          <button
                            key={caseNum}
                            type="button"
                            onClick={() => {
                              formik.setFieldValue('caseNumber', caseNum);
                              formik.setFieldValue('searchMethod', 'caseNumber');
                              setSearchMethod('caseNumber');
                              formik.submitForm();
                            }}
                            className="px-3 py-2 rounded-lg border text-sm transition-colors"
                            style={{
                              backgroundColor: Colors.backgroundColor,
                              borderColor: Colors.lightGray,
                              color: Colors.deepBlue
                            }}
                            onMouseOver={e => {
                              e.currentTarget.style.backgroundColor = Colors.lightTealShade;
                              e.currentTarget.style.borderColor = Colors.lightTeal;
                            }}
                            onMouseOut={e => {
                              e.currentTarget.style.backgroundColor = Colors.backgroundColor;
                              e.currentTarget.style.borderColor = Colors.lightGray;
                            }}
                          >
                            {caseNum}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            />
          </div>
        </div>

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="bg-white rounded-xl border p-6 mb-6" style={{ borderColor: Colors.lightGray }}>
            <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
              <History size={20} />
              Recent Searches
            </h3>
            <div className="space-y-2">
              {searchHistory.map((search, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded-lg"
                  style={{ borderColor: Colors.lightGray }}>
                  <div className="flex items-center gap-3">
                    <Search size={14} style={{ color: Colors.deepTeal }} />
                    <div>
                      <div className="text-sm font-medium" style={{ color: Colors.deepBlue }}>
                        {search.method === 'caseNumber' ? 'Case Number:' : 'Personal Info:'} {search.query}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>
                        {new Date(search.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full"
                    style={{ 
                      backgroundColor: search.result === 'found' ? Colors.lightTealShade : '#FEF2F2',
                      color: search.result === 'found' ? Colors.deepTeal : Colors.red
                    }}>
                    {search.result === 'found' ? 'Found' : 'Not Found'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Case Details Display */}
        {caseDetails ? (
          <div className="space-y-6">
            {/* Case Header */}
            <div className="bg-white rounded-xl border p-6" style={{ borderColor: Colors.lightGray }}>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1"
                      style={{ 
                        backgroundColor: getStatusColor(caseDetails.currentStatus).bg,
                        color: getStatusColor(caseDetails.currentStatus).text,
                        border: `1px solid ${getStatusColor(caseDetails.currentStatus).border}`
                      }}>
                      {caseDetails.currentStatus}
                    </span>
                    
                    <span className="text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1"
                      style={{ 
                        backgroundColor: getPriorityColor(caseDetails.priority).bg,
                        color: getPriorityColor(caseDetails.priority).text
                      }}>
                      {getPriorityColor(caseDetails.priority).icon}
                      {caseDetails.priority}
                    </span>
                    
                    <span className="text-xs px-3 py-1 rounded-full border"
                      style={{ 
                        backgroundColor: Colors.backgroundColor,
                        borderColor: Colors.lightGray,
                        color: Colors.deepBlue
                      }}>
                      {caseDetails.confidentiality}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                    {caseDetails.caseTitle}
                  </h2>
                  
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-medium" style={{ color: Colors.deepTeal }}>
                      {caseDetails.caseId}
                    </span>
                    <span style={{ color: Colors.smokyGray }}>•</span>
                    <span style={{ color: Colors.smokyGray }}>
                      Filed: {caseDetails.filingDate}
                    </span>
                    <span style={{ color: Colors.smokyGray }}>•</span>
                    <span style={{ color: Colors.smokyGray }}>
                      Last Updated: {caseDetails.lastUpdated}
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
                    style={{
                      backgroundColor: Colors.backgroundColor,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.lightGray}`
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.lightGray}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.backgroundColor}>
                    <Download size={16} />
                    Export
                  </button>
                  <button className="px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
                    <Bell size={16} />
                    Get Updates
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="border-b mb-6" style={{ borderColor: Colors.lightGray }}>
                <div className="flex flex-wrap gap-2">
                  {['overview', 'timeline', 'documents', 'parties', 'updates', 'statistics'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                        activeTab === tab ? '' : 'opacity-70'
                      }`}
                      style={{
                        backgroundColor: activeTab === tab ? Colors.white : 'transparent',
                        color: activeTab === tab ? Colors.deepTeal : Colors.smokyGray,
                        borderBottom: activeTab === tab ? `2px solid ${Colors.deepTeal}` : 'none'
                      }}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Overview Tab Content */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span style={{ color: Colors.deepBlue }}>Case Progress</span>
                      <span style={{ color: Colors.deepTeal }}>{caseDetails.stageProgress}%</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ backgroundColor: Colors.lightGray }}>
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${caseDetails.stageProgress}%`,
                          backgroundColor: Colors.deepTeal
                        }}
                      />
                    </div>
                    <div className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
                      Current Stage: {caseDetails.stage}
                    </div>
                  </div>

                  {/* Case Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Client Information */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                        <User size={14} />
                        Client Information
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Client Name</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.clientName}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Role in Case</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.clientRole}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Case Information */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                        <FileText size={14} />
                        Case Information
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Case Type</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.caseType}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Category</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.caseCategory} • {caseDetails.subCategory}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Next Hearing */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                        <Calendar size={14} />
                        Next Hearing
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Date & Time</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.nextHearing.date} • {caseDetails.nextHearing.time}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Location</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.nextHearing.courtroom}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Judge</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.nextHearing.judge}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Financial Information */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                        <Tag size={14} />
                        Financial Information
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Court Fees</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.courtFees}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Estimated Total Cost</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.estimatedCost}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Payments Made</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.paymentsMade}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Your Advocate */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                        <Scale size={14} />
                        Your Legal Representation
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Advocate</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.yourAdvocate}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Contact</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.advocateContact}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Opposing Party */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                        <Users size={14} />
                        Opposing Party
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Name</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.opponent}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs" style={{ color: Colors.smokyGray }}>Representative</div>
                          <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.opponentRepresentative}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Case Description */}
                  <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                    <div className="text-xs mb-2 flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                      <BookOpen size={14} />
                      Case Description
                    </div>
                    <div className="text-sm" style={{ color: Colors.deepBlue }}>
                      {caseDetails.description}
                    </div>
                  </div>

                  {/* Estimated Completion */}
                  <div className="p-4 rounded-lg border flex items-center justify-between"
                    style={{ borderColor: Colors.lightGray }}>
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: Colors.deepBlue }}>
                        Estimated Case Completion
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>
                        Based on current progress and court scheduling
                      </div>
                    </div>
                    <div className="text-xl font-bold" style={{ color: Colors.deepTeal }}>
                      {caseDetails.estimatedCompletion}
                    </div>
                  </div>
                </div>
              )}

              {/* Timeline Tab Content */}
              {activeTab === 'timeline' && (
                <div className="space-y-6">
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5" style={{ backgroundColor: Colors.lightGray }} />
                    
                    <div className="space-y-8">
                      {caseDetails.timeline.map((event, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="relative z-10">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{ 
                                backgroundColor: event.status === 'completed' ? Colors.deepTeal : 
                                              event.status === 'upcoming' ? Colors.skyTeal : Colors.lightGray,
                                border: `2px solid ${Colors.white}`
                              }}>
                              <span className="text-sm" style={{ color: Colors.white }}>
                                {event.icon}
                              </span>
                            </div>
                          </div>
                          <div className="flex-1 pb-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                              <div className="font-bold text-lg" style={{ color: Colors.deepBlue }}>
                                {event.event}
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-sm font-medium" style={{ color: Colors.smokyGray }}>
                                  {new Date(event.date).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </span>
                                <div className="flex items-center gap-1">
                                  {getTimelineStatusIcon(event.status)}
                                  <span className="text-xs capitalize" style={{ color: Colors.smokyGray }}>
                                    {event.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="text-sm mb-3" style={{ color: Colors.deepBlue }}>
                              {event.description}
                            </div>
                            
                            {event.documents && event.documents.length > 0 && (
                              <div className="mt-3">
                                <div className="text-xs mb-1 flex items-center gap-1" style={{ color: Colors.smokyGray }}>
                                  <FileText size={12} />
                                  Related Documents:
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {event.documents.map((doc, docIndex) => (
                                    <span key={docIndex} className="text-xs px-2 py-1 rounded border"
                                      style={{ 
                                        backgroundColor: Colors.backgroundColor,
                                        borderColor: Colors.lightGray,
                                        color: Colors.smokyGray
                                      }}>
                                      {doc}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {event.status === 'upcoming' && (
                              <div className="mt-3 inline-block">
                                <div className="text-xs px-3 py-1.5 rounded-full flex items-center gap-1"
                                  style={{ 
                                    backgroundColor: Colors.lightTealShade,
                                    color: Colors.deepTeal
                                  }}>
                                  <Bell size={12} />
                                  Next Scheduled Event
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Documents Tab Content */}
              {activeTab === 'documents' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {caseDetails.documents.map((doc, index) => (
                      <div key={index} className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                        style={{ borderColor: Colors.lightGray }}>
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: Colors.lightTealShade }}>
                            <FileText size={20} style={{ color: Colors.deepTeal }} />
                          </div>
                          <span className="text-xs px-2 py-1 rounded-full border"
                            style={{ 
                              backgroundColor: Colors.backgroundColor,
                              borderColor: Colors.lightGray,
                              color: Colors.smokyGray
                            }}>
                            {doc.category}
                          </span>
                        </div>
                        
                        <div className="font-medium mb-2" style={{ color: Colors.deepBlue }}>
                          {doc.name}
                        </div>
                        
                        <div className="flex items-center justify-between text-xs" style={{ color: Colors.smokyGray }}>
                          <span>Uploaded: {doc.date}</span>
                          <span>{doc.size}</span>
                        </div>
                        
                        <div className="flex gap-2 mt-3">
                          <button className="flex-1 py-2 text-xs font-medium rounded-lg border transition-colors"
                            style={{
                              backgroundColor: Colors.backgroundColor,
                              borderColor: Colors.lightGray,
                              color: Colors.deepBlue
                            }}
                            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.lightGray}
                            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.backgroundColor}>
                            Preview
                          </button>
                          <button className="flex-1 py-2 text-xs font-medium rounded-lg transition-colors"
                            style={{
                              backgroundColor: Colors.deepTeal,
                              color: Colors.white
                            }}
                            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
                            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Parties Tab Content */}
              {activeTab === 'parties' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Plaintiff Side */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                        <User size={18} />
                        Plaintiff Side
                      </h4>
                      
                      <div className="space-y-4">
                        {/* Client */}
                        <div className="p-3 rounded-lg border" style={{ 
                          backgroundColor: Colors.lightTealShade,
                          borderColor: Colors.lightTeal
                        }}>
                          <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Client</div>
                          <div className="font-bold" style={{ color: Colors.deepBlue }}>
                            {caseDetails.clientName}
                          </div>
                          <div className="text-sm mt-1" style={{ color: Colors.deepBlue }}>
                            Role: {caseDetails.clientRole}
                          </div>
                        </div>
                        
                        {/* Advocate */}
                        <div className="p-3 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                          <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Legal Representative</div>
                          <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                            {caseDetails.yourAdvocate}
                          </div>
                          <div className="text-xs mt-1 flex items-center gap-1" style={{ color: Colors.smokyGray }}>
                            <Phone size={12} />
                            {caseDetails.advocateContact}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Defendant Side */}
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                        <Users size={18} />
                        Defendant Side
                      </h4>
                      
                      <div className="space-y-4">
                        {/* Opponent */}
                        <div className="p-3 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                          <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Defendant</div>
                          <div className="font-bold" style={{ color: Colors.deepBlue }}>
                            {caseDetails.opponent}
                          </div>
                          <div className="text-sm mt-1" style={{ color: Colors.deepBlue }}>
                            Represented by: {caseDetails.opponentRepresentative}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Court Information */}
                  <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                    <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                      <Building size={18} />
                      Court Information
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Court Name</div>
                        <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                          {caseDetails.court.name}
                        </div>
                        <div className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
                          {caseDetails.court.division}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Location</div>
                        <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                          {caseDetails.court.location}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Court Clerk</div>
                        <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                          {caseDetails.court.clerk}
                        </div>
                        <div className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
                          Contact: {caseDetails.court.clerkContact}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs mb-1" style={{ color: Colors.smokyGray }}>Presiding Judge</div>
                        <div className="font-bold text-sm" style={{ color: Colors.deepBlue }}>
                          {caseDetails.nextHearing.judge}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Updates Tab Content */}
              {activeTab === 'updates' && (
                <div className="space-y-4">
                  {caseDetails.recentUpdates.map((update, index) => (
                    <div key={index} className="p-4 rounded-lg border" style={{ 
                      borderColor: update.importance === 'high' ? Colors.lightTeal : Colors.lightGray,
                      backgroundColor: update.importance === 'high' ? Colors.lightTealShade : Colors.white
                    }}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-full" style={{ 
                            backgroundColor: update.importance === 'high' ? Colors.deepTeal : Colors.backgroundColor
                          }}>
                            <Bell size={16} style={{ color: update.importance === 'high' ? Colors.white : Colors.deepTeal }} />
                          </div>
                          <div className="font-medium" style={{ color: Colors.deepBlue }}>
                            {update.update}
                          </div>
                        </div>
                        <span className="text-xs whitespace-nowrap" style={{ color: Colors.smokyGray }}>
                          {new Date(update.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 ml-11">
                        <span className="text-xs px-2 py-1 rounded-full capitalize border"
                          style={{ 
                            backgroundColor: Colors.backgroundColor,
                            borderColor: Colors.lightGray,
                            color: Colors.smokyGray
                          }}>
                          {update.type}
                        </span>
                        {update.importance === 'high' && (
                          <span className="text-xs px-2 py-1 rounded-full flex items-center gap-1"
                            style={{ 
                              backgroundColor: '#FEF2F2',
                              color: Colors.red
                            }}>
                            <AlertTriangle size={10} />
                            Important Update
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Statistics Tab Content */}
              {activeTab === 'statistics' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <div className="p-4 rounded-lg border text-center" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {caseDetails.statistics.daysActive}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Days Active</div>
                    </div>
                    
                    <div className="p-4 rounded-lg border text-center" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {caseDetails.statistics.hearingsHeld}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Hearings Held</div>
                    </div>
                    
                    <div className="p-4 rounded-lg border text-center" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {caseDetails.statistics.documentsFiled}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Documents Filed</div>
                    </div>
                    
                    <div className="p-4 rounded-lg border text-center" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {caseDetails.statistics.evidenceItems}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Evidence Items</div>
                    </div>
                    
                    <div className="p-4 rounded-lg border text-center" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {caseDetails.statistics.witnessesListed}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Witnesses Listed</div>
                    </div>
                    
                    <div className="p-4 rounded-lg border text-center" style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {caseDetails.statistics.motionsFiled}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Motions Filed</div>
                    </div>
                  </div>

                  {/* Case Stage Distribution */}
                  <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                    <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                      <PieChart size={18} />
                      Case Progress Distribution
                    </h4>
                    <div className="flex items-center gap-4">
                      <div className="w-32 h-32 rounded-full border-8"
                        style={{ 
                          borderColor: Colors.deepTeal,
                          borderTopColor: Colors.skyTeal,
                          borderRightColor: Colors.lightTeal,
                          borderBottomColor: Colors.deepBlueShade,
                          transform: 'rotate(45deg)'
                        }}
                      />
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: Colors.deepTeal }} />
                          <span className="text-sm" style={{ color: Colors.deepBlue }}>Filing Phase (15%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: Colors.skyTeal }} />
                          <span className="text-sm" style={{ color: Colors.deepBlue }}>Evidence Collection (25%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: Colors.lightTeal }} />
                          <span className="text-sm" style={{ color: Colors.deepBlue }}>Hearings (35%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: Colors.deepBlueShade }} />
                          <span className="text-sm" style={{ color: Colors.deepBlue }}>Deliberation (25%)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Related Cases */}
                  {caseDetails.relatedCases.length > 0 && (
                    <div className="p-4 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                      <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                        <Folder size={18} />
                        Related Cases
                      </h4>
                      <div className="space-y-2">
                        {caseDetails.relatedCases.map((relatedCase, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border rounded-lg"
                            style={{ borderColor: Colors.lightGray }}>
                            <div>
                              <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                                {relatedCase.id}: {relatedCase.title}
                              </div>
                              <div className="text-xs" style={{ color: Colors.smokyGray }}>
                                Relation: {relatedCase.relation}
                              </div>
                            </div>
                            <span className="text-xs px-2 py-1 rounded-full"
                              style={{ 
                                backgroundColor: relatedCase.status === 'Resolved' ? Colors.lightTealShade : '#FEF3C7',
                                color: relatedCase.status === 'Resolved' ? Colors.deepTeal : '#92400E'
                              }}>
                              {relatedCase.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* No Case Selected State */
          <div className="bg-white rounded-xl border p-8 md:p-12 text-center"
            style={{ borderColor: Colors.lightGray }}>
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: Colors.backgroundColor }}>
                <Search size={32} style={{ color: Colors.lightGray }} />
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                Search Your Case
              </h3>
              
              <p className="mb-6" style={{ color: Colors.smokyGray }}>
                Enter your case number or personal information above to track your case status, 
                view upcoming hearings, and monitor progress.
              </p>
              
              <div className="space-y-3 text-sm text-left p-4 rounded-lg border"
                style={{ 
                  backgroundColor: Colors.lightTealShade,
                  borderColor: Colors.lightTeal
                }}>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: Colors.deepTeal }} />
                  <span style={{ color: Colors.smokyGray }}>View real-time case status updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: Colors.deepTeal }} />
                  <span style={{ color: Colors.smokyGray }}>Track hearing dates and courtroom details</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: Colors.deepTeal }} />
                  <span style={{ color: Colors.smokyGray }}>Monitor case timeline and progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: Colors.deepTeal }} />
                  <span style={{ color: Colors.smokyGray }}>Access case documents and updates</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Note */}
      <div className="mt-8 pt-6 border-t text-center max-w-7xl mx-auto">
        <p className="text-xs" style={{ color: Colors.smokyGray }}>
          <span className="flex items-center justify-center gap-2">
            <Shield size={12} />
            Case tracking is limited to your own cases only. Unauthorized access to other cases is prohibited.
          </span>
        </p>
      </div>
    </div>
  );
}

export default TrackCase;