import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FileText,
  Download,
  Eye,
  Search,
  Calendar,
  User,
  Clock,
  ChevronRight,
  X,
  CheckCircle,
  AlertCircle,
  Edit,
  Printer,
  Share2,
  Filter,
  ChevronDown,
  FileCheck,
  FileSearch,
  FilePlus,
  FileArchive,
  Tag,
  Bookmark,
  Send,
  History,
  Copy,
  Archive,
  Trash2,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MoreVertical
} from "lucide-react";
import Colors from '../../stayles/Colors';

// Mock filled documents data
const mockFilledDocuments = [
  {
    id: 'DOC-2024-001',
    documentName: 'Motion for Summary Judgment',
    clientName: 'John Smith',
    caseNumber: 'CIV-2024-001',
    documentType: 'Court Motion',
    filledDate: '2024-01-15',
    lastModified: '2024-01-16 14:30',
    status: 'Ready for Filing',
    assignedTo: 'Attorney Sarah Johnson',
    priority: 'High',
    pages: 12,
    fileSize: '2.4 MB',
    templateUsed: 'Motion_Template_v3',
    court: 'District Court',
    deadline: '2024-01-20',
    version: '1.2',
    tags: ['motion', 'summary-judgment', 'civil', 'urgent'],
    notes: 'Need to add recent case citations',
    downloadUrl: '#',
    previewUrl: '#'
  },
  {
    id: 'DOC-2024-002',
    documentName: 'Employment Contract',
    clientName: 'TechStart Inc.',
    caseNumber: 'COM-2024-005',
    documentType: 'Contract',
    filledDate: '2024-01-14',
    lastModified: '2024-01-14 11:15',
    status: 'Client Review',
    assignedTo: 'Attorney Michael Chen',
    priority: 'Medium',
    pages: 8,
    fileSize: '1.8 MB',
    templateUsed: 'Employment_Contract_v2',
    court: 'N/A',
    deadline: '2024-01-25',
    version: '2.0',
    tags: ['contract', 'employment', 'corporate'],
    notes: 'Client requested additional clauses',
    downloadUrl: '#',
    previewUrl: '#'
  },
  {
    id: 'DOC-2024-003',
    documentName: 'Divorce Settlement Agreement',
    clientName: 'Jane Doe',
    caseNumber: 'FAM-2024-003',
    documentType: 'Settlement',
    filledDate: '2024-01-13',
    lastModified: '2024-01-15 09:45',
    status: 'Signed',
    assignedTo: 'Attorney Patricia Lee',
    priority: 'High',
    pages: 15,
    fileSize: '3.2 MB',
    templateUsed: 'Divorce_Settlement_v4',
    court: 'Family Court',
    deadline: '2024-01-18',
    version: '1.5',
    tags: ['divorce', 'settlement', 'family-law', 'signed'],
    notes: 'All parties have signed, ready for filing',
    downloadUrl: '#',
    previewUrl: '#'
  },
  {
    id: 'DOC-2024-004',
    documentName: 'Will and Testament',
    clientName: 'Robert Williams',
    caseNumber: 'EST-2024-002',
    documentType: 'Estate Document',
    filledDate: '2024-01-12',
    lastModified: '2024-01-12 16:20',
    status: 'Draft',
    assignedTo: 'Attorney David Wilson',
    priority: 'Low',
    pages: 6,
    fileSize: '1.2 MB',
    templateUsed: 'Will_Template_v1',
    court: 'Probate Court',
    deadline: '2024-02-01',
    version: '0.9',
    tags: ['estate', 'will', 'probate', 'draft'],
    notes: 'Awaiting client confirmation on beneficiaries',
    downloadUrl: '#',
    previewUrl: '#'
  },
  {
    id: 'DOC-2024-005',
    documentName: 'Lease Agreement',
    clientName: 'Global Properties LLC',
    caseNumber: 'RE-2024-008',
    documentType: 'Real Estate',
    filledDate: '2024-01-11',
    lastModified: '2024-01-13 10:30',
    status: 'Executed',
    assignedTo: 'Attorney Sarah Johnson',
    priority: 'Medium',
    pages: 10,
    fileSize: '2.1 MB',
    templateUsed: 'Commercial_Lease_v3',
    court: 'N/A',
    deadline: '2024-01-31',
    version: '3.1',
    tags: ['real-estate', 'lease', 'commercial', 'executed'],
    notes: 'Tenant has moved in, file for records',
    downloadUrl: '#',
    previewUrl: '#'
  },
  {
    id: 'DOC-2024-006',
    documentName: 'Cease and Desist Letter',
    clientName: 'Innovate Tech',
    caseNumber: 'IP-2024-004',
    documentType: 'Legal Letter',
    filledDate: '2024-01-10',
    lastModified: '2024-01-11 15:45',
    status: 'Sent',
    assignedTo: 'Attorney Michael Chen',
    priority: 'High',
    pages: 3,
    fileSize: '0.8 MB',
    templateUsed: 'C&D_Letter_v2',
    court: 'N/A',
    deadline: '2024-01-12',
    version: '1.0',
    tags: ['intellectual-property', 'letter', 'urgent'],
    notes: 'Sent via certified mail, tracking #123456',
    downloadUrl: '#',
    previewUrl: '#'
  }
];

// Document status options
const documentStatuses = ['All', 'Draft', 'Ready for Filing', 'Client Review', 'Signed', 'Executed', 'Sent', 'Archived'];
const documentTypes = ['All', 'Court Motion', 'Contract', 'Settlement', 'Estate Document', 'Real Estate', 'Legal Letter', 'Pleading', 'Affidavit'];
const priorities = ['All', 'High', 'Medium', 'Low'];
const assignedToOptions = ['All', 'Attorney Sarah Johnson', 'Attorney Michael Chen', 'Attorney Patricia Lee', 'Attorney David Wilson'];

// Validation Schema for Search
const SearchSchema = Yup.object().shape({
  searchQuery: Yup.string().min(2, 'Search term must be at least 2 characters'),
  clientName: Yup.string(),
  caseNumber: Yup.string(),
});

const ViewFilledDocuments = () => {
  // State management
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [filters, setFilters] = useState({
    status: 'All',
    documentType: 'All',
    priority: 'All',
    assignedTo: 'All',
    sortBy: 'recent'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['motion', 'contract', 'urgent']);
  const [selectedTags, setSelectedTags] = useState([]);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);

  // Initialize documents
  useEffect(() => {
    setDocuments(mockFilledDocuments);
    setFilteredDocuments(mockFilledDocuments);
  }, []);

  // Apply filters whenever filters change
  useEffect(() => {
    applyFilters();
  }, [filters, documents]);

  const applyFilters = () => {
    const filtered = documents.filter(doc => {
      return (
        (filters.status === 'All' || doc.status === filters.status) &&
        (filters.documentType === 'All' || doc.documentType === filters.documentType) &&
        (filters.priority === 'All' || doc.priority === filters.priority) &&
        (filters.assignedTo === 'All' || doc.assignedTo === filters.assignedTo) &&
        (selectedTags.length === 0 || selectedTags.every(tag => doc.tags.includes(tag)))
      );
    });

    // Sort filtered results
    const sorted = [...filtered].sort((a, b) => {
      switch(filters.sortBy) {
        case 'deadline':
          return new Date(a.deadline) - new Date(b.deadline);
        case 'priority':
          const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        case 'name':
          return a.documentName.localeCompare(b.documentName);
        case 'recent':
        default:
          return new Date(b.lastModified) - new Date(a.lastModified);
      }
    });

    setFilteredDocuments(sorted);
  };

  const handleSearch = (values) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const { searchQuery, clientName, caseNumber } = values;
      
      const filtered = mockFilledDocuments.filter(doc => {
        const matchesSearch = !searchQuery || 
          doc.documentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
          doc.notes?.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesClient = !clientName || doc.clientName.toLowerCase().includes(clientName.toLowerCase());
        const matchesCase = !caseNumber || doc.caseNumber.includes(caseNumber);
        
        return matchesSearch && matchesClient && matchesCase;
      });

      setFilteredDocuments(filtered);
      setIsLoading(false);
      
      // Add to recent searches if not empty
      if (searchQuery && !recentSearches.includes(searchQuery)) {
        setRecentSearches(prev => [searchQuery, ...prev.slice(0, 4)]);
      }
    }, 600);
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleTagFilter = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(prev => prev.filter(t => t !== tag));
    } else {
      setSelectedTags(prev => [...prev, tag]);
    }
  };

  const handleDocumentSelect = (documentId) => {
    if (selectedDocuments.includes(documentId)) {
      setSelectedDocuments(prev => prev.filter(id => id !== documentId));
    } else {
      setSelectedDocuments(prev => [...prev, documentId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedDocuments.length === filteredDocuments.length) {
      setSelectedDocuments([]);
    } else {
      setSelectedDocuments(filteredDocuments.map(doc => doc.id));
    }
  };

  const handleBulkAction = (action) => {
    switch(action) {
      case 'download':
        alert(`Downloading ${selectedDocuments.length} selected documents...`);
        break;
      case 'archive':
        alert(`Archiving ${selectedDocuments.length} selected documents...`);
        break;
      case 'print':
        alert(`Printing ${selectedDocuments.length} selected documents...`);
        break;
      default:
        break;
    }
    setSelectedDocuments([]);
    setShowBulkActions(false);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Ready for Filing':
      case 'Signed':
      case 'Executed':
        return { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle };
      case 'Draft':
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Edit };
      case 'Client Review':
        return { bg: 'bg-blue-100', text: 'text-blue-800', icon: Eye };
      case 'Sent':
        return { bg: 'bg-purple-100', text: 'text-purple-800', icon: Send };
      case 'Archived':
        return { bg: 'bg-gray-100', text: 'text-gray-800', icon: Archive };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', icon: FileText };
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    }) + ' • ' + date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: 'Overdue', color: 'text-red-600' };
    if (diffDays === 0) return { text: 'Today', color: 'text-orange-600' };
    if (diffDays === 1) return { text: 'Tomorrow', color: 'text-orange-600' };
    if (diffDays <= 7) return { text: `${diffDays} days`, color: 'text-yellow-600' };
    return { text: `${diffDays} days`, color: 'text-green-600' };
  };

  // Inline styles using Colors
  const styles = {
    primaryButton: {
      backgroundColor: Colors.deepTeal,
      color: Colors.white,
      border: `1px solid ${Colors.deepTeal}`,
    },
    primaryButtonHover: {
      backgroundColor: Colors.skyTeal,
      borderColor: Colors.skyTeal,
    },
    secondaryButton: {
      backgroundColor: Colors.white,
      color: Colors.deepTeal,
      border: `1px solid ${Colors.deepTeal}`,
    },
    secondaryButtonHover: {
      backgroundColor: Colors.lightTealShade,
    },
    inputField: {
      backgroundColor: Colors.lightGray,
      color: Colors.gray,
      border: `1px solid ${Colors.deepBlueShade}`,
    },
    header: {
      color: Colors.deepBlue,
    },
    label: {
      color: Colors.smokyGray,
    },
    icon: {
      color: Colors.deepTeal,
    },
    card: {
      backgroundColor: Colors.white,
      borderColor: Colors.deepBlueShade,
    },
    infoCard: {
      backgroundColor: Colors.lightTealShade,
      borderColor: Colors.lightTeal,
    },
    progressBar: {
      backgroundColor: Colors.lightTeal,
    },
    errorText: {
      color: Colors.red,
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3" style={styles.header}>
                <FileCheck size={32} style={styles.icon} />
                View Filled Documents
              </h1>
              <p className="mt-2" style={{ color: Colors.smokyGray }}>
                Review, manage, and track all filled legal documents
              </p>
              <div className="mt-2 text-sm" style={{ color: Colors.deepAqua }}>
                {documents.length} documents • {filteredDocuments.length} filtered
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              <button
                onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                className="px-4 py-2 rounded-lg transition text-sm"
                style={styles.secondaryButton}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
              >
                {viewMode === 'list' ? 'Grid View' : 'List View'}
              </button>
              <button
                className="px-4 py-2 rounded-lg transition font-semibold text-sm"
                style={styles.primaryButton}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
              >
                <FilePlus size={16} className="inline mr-2" />
                New Document
              </button>
            </div>
          </div>
        </header>

        {/* Bulk Actions Bar */}
        {selectedDocuments.length > 0 && (
          <div className="mb-6 p-4 rounded-lg flex items-center justify-between" style={styles.infoCard}>
            <div className="flex items-center gap-4">
              <CheckCircle size={20} style={{ color: Colors.deepAqua }} />
              <span style={{ color: Colors.deepAqua }}>
                {selectedDocuments.length} document{selectedDocuments.length !== 1 ? 's' : ''} selected
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleBulkAction('download')}
                className="px-4 py-2 rounded-lg transition text-sm flex items-center gap-2"
                style={styles.secondaryButton}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
              >
                <Download size={16} /> Download All
              </button>
              <button
                onClick={() => handleBulkAction('print')}
                className="px-4 py-2 rounded-lg transition text-sm flex items-center gap-2"
                style={styles.secondaryButton}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
              >
                <Printer size={16} /> Print All
              </button>
              <button
                onClick={() => handleBulkAction('archive')}
                className="px-4 py-2 rounded-lg transition text-sm flex items-center gap-2"
                style={styles.secondaryButton}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
              >
                <Archive size={16} /> Archive
              </button>
              <button
                onClick={() => setSelectedDocuments([])}
                className="p-2 rounded-lg hover:bg-gray-100 transition"
                style={{ color: Colors.red }}
              >
                <X size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-md p-6" style={styles.card}>
              <h3 className="font-semibold mb-4" style={styles.header}>
                <FileSearch size={18} className="inline mr-2" />
                Document Overview
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Total Documents</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {documents.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Ready for Filing</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {documents.filter(d => d.status === 'Ready for Filing').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Pending Review</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {documents.filter(d => d.status === 'Client Review').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Overdue</span>
                  <span className="font-semibold" style={{ color: Colors.red }}>
                    {documents.filter(d => {
                      const deadline = new Date(d.deadline);
                      const today = new Date();
                      return deadline < today && d.status !== 'Executed' && d.status !== 'Archived';
                    }).length}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="bg-white rounded-xl shadow-md p-6" style={styles.card}>
              <h3 className="font-semibold mb-4 flex items-center justify-between" style={styles.header}>
                <span>Quick Filters</span>
                <button
                  onClick={() => {
                    setFilters({
                      status: 'All',
                      documentType: 'All',
                      priority: 'All',
                      assignedTo: 'All',
                      sortBy: 'recent'
                    });
                    setSelectedTags([]);
                  }}
                  className="text-sm" style={{ color: Colors.deepAqua }}
                >
                  Clear All
                </button>
              </h3>
              
              <div className="space-y-4">
                {/* Status Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={styles.label}>
                    Status
                  </label>
                  <div className="space-y-2">
                    {documentStatuses.map(status => {
                      const StatusIcon = status === 'All' ? FileText : getStatusColor(status).icon;
                      return (
                        <button
                          key={status}
                          onClick={() => handleFilterChange('status', status)}
                          className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center gap-2 ${
                            filters.status === status 
                              ? 'font-semibold' 
                              : 'hover:bg-gray-50'
                          }`}
                          style={filters.status === status ? 
                            { backgroundColor: Colors.lightTealShade, color: Colors.deepAqua } : 
                            { color: Colors.smokyGray }}
                        >
                          <StatusIcon size={16} />
                          {status}
                          {status !== 'All' && (
                            <span className="ml-auto text-xs" style={{ color: Colors.gray }}>
                              {documents.filter(d => d.status === status).length}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Priority Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={styles.label}>
                    Priority
                  </label>
                  <div className="space-y-2">
                    {priorities.map(priority => (
                      <button
                        key={priority}
                        onClick={() => handleFilterChange('priority', priority)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition ${
                          filters.priority === priority 
                            ? 'font-semibold' 
                            : 'hover:bg-gray-50'
                        }`}
                        style={filters.priority === priority ? 
                          { backgroundColor: Colors.lightTealShade, color: Colors.deepAqua } : 
                          { color: Colors.smokyGray }}
                      >
                        {priority}
                        {priority !== 'All' && (
                          <span className="ml-auto text-xs" style={{ color: Colors.gray }}>
                            {documents.filter(d => d.priority === priority).length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tags Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={styles.label}>
                    Popular Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['urgent', 'contract', 'motion', 'signed', 'draft'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleTagFilter(tag)}
                        className={`px-3 py-1 rounded-full text-sm transition ${
                          selectedTags.includes(tag)
                            ? 'font-semibold'
                            : 'hover:bg-gray-100'
                        }`}
                        style={selectedTags.includes(tag) ? 
                          { backgroundColor: Colors.deepTeal, color: Colors.white } : 
                          { backgroundColor: Colors.lightGray, color: Colors.gray }}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={styles.label}>
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full p-3 rounded-lg focus:ring-2"
                    style={styles.inputField}
                  >
                    <option value="recent">Most Recent</option>
                    <option value="deadline">Deadline</option>
                    <option value="priority">Priority</option>
                    <option value="name">Name (A-Z)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Recent Searches */}
            <div className="bg-white rounded-xl shadow-md p-6" style={styles.card}>
              <h3 className="font-semibold mb-4" style={styles.header}>
                <Clock size={18} className="inline mr-2" />
                Recent Searches
              </h3>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch({ searchQuery: search, clientName: '', caseNumber: '' })}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition flex items-center justify-between"
                    style={{ color: Colors.deepAqua }}
                  >
                    <span>{search}</span>
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6" style={styles.card}>
              <Formik
                initialValues={{ searchQuery: '', clientName: '', caseNumber: '' }}
                validationSchema={SearchSchema}
                onSubmit={handleSearch}
              >
                {({ values, handleChange, handleSubmit }) => (
                  <Form>
                    <div className="relative mb-4">
                      <div className="absolute left-4 top-3.5">
                        <Search size={20} style={{ color: Colors.mediumGray }} />
                      </div>
                      <input
                        type="text"
                        name="searchQuery"
                        value={values.searchQuery}
                        onChange={handleChange}
                        placeholder="Search documents by name, tags, or notes..."
                        className="w-full p-4 pl-12 rounded-lg focus:ring-2"
                        style={styles.inputField}
                      />
                      <button
                        type="submit"
                        className="absolute right-3 top-2.5 px-4 py-1.5 rounded-lg transition font-semibold"
                        style={styles.primaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                      >
                        Search
                      </button>
                    </div>

                    {/* Advanced Search Toggle */}
                    <button
                      type="button"
                      onClick={() => setShowFilters(!showFilters)}
                      className="flex items-center gap-2 text-sm mb-4"
                      style={{ color: Colors.deepAqua }}
                    >
                      <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                      Advanced Search Options
                    </button>

                    {/* Advanced Search Fields */}
                    {showFilters && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg mb-4" style={styles.infoCard}>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Client Name
                          </label>
                          <input
                            type="text"
                            name="clientName"
                            value={values.clientName}
                            onChange={handleChange}
                            placeholder="e.g., John Smith"
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Case Number
                          </label>
                          <input
                            type="text"
                            name="caseNumber"
                            value={values.caseNumber}
                            onChange={handleChange}
                            placeholder="e.g., CIV-2024-001"
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Document Type
                          </label>
                          <select
                            value={filters.documentType}
                            onChange={(e) => handleFilterChange('documentType', e.target.value)}
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          >
                            {documentTypes.map(type => (
                              <option key={type} value={type}>{type}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Assigned To
                          </label>
                          <select
                            value={filters.assignedTo}
                            onChange={(e) => handleFilterChange('assignedTo', e.target.value)}
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          >
                            {assignedToOptions.map(assignee => (
                              <option key={assignee} value={assignee}>{assignee}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </Form>
                )}
              </Formik>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold" style={styles.header}>
                  {isLoading ? 'Searching...' : `${filteredDocuments.length} documents found`}
                </h2>
                {!isLoading && filteredDocuments.length > 0 && (
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-sm" style={{ color: Colors.smokyGray }}>
                      Sorted by {filters.sortBy === 'recent' ? 'most recent' : 
                      filters.sortBy === 'deadline' ? 'deadline' :
                      filters.sortBy === 'priority' ? 'priority' : 'name'}
                    </p>
                    {selectedTags.length > 0 && (
                      <div className="flex gap-2">
                        {selectedTags.map(tag => (
                          <span key={tag} className="text-xs px-2 py-1 rounded-full" 
                                style={{ backgroundColor: Colors.lightTealShade, color: Colors.deepAqua }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                {filteredDocuments.length > 0 && (
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedDocuments.length === filteredDocuments.length}
                      onChange={handleSelectAll}
                      className="h-4 w-4 rounded"
                      style={{ borderColor: Colors.deepBlueShade }}
                    />
                    <span className="text-sm" style={{ color: Colors.smokyGray }}>
                      Select All
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Loading State */}
            {isLoading ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 mx-auto mb-6" style={{ borderColor: Colors.deepTeal }}></div>
                <h3 className="text-lg font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  Searching Documents
                </h3>
                <p style={{ color: Colors.smokyGray }}>
                  Scanning document database...
                </p>
              </div>
            ) : filteredDocuments.length > 0 ? (
              <div className="space-y-4">
                {filteredDocuments.map(document => {
                  const StatusConfig = getStatusColor(document.status);
                  const StatusIcon = StatusConfig.icon;
                  const deadlineInfo = getDaysUntilDeadline(document.deadline);
                  
                  return (
                    <div key={document.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg" style={styles.card}>
                      <div className="p-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          {/* Left Column - Document Info */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-start gap-3">
                                <input
                                  type="checkbox"
                                  checked={selectedDocuments.includes(document.id)}
                                  onChange={() => handleDocumentSelect(document.id)}
                                  className="h-5 w-5 rounded mt-1"
                                  style={{ borderColor: Colors.deepBlueShade }}
                                />
                                <div>
                                  <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-lg font-bold" style={styles.header}>
                                      {document.documentName}
                                    </h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${StatusConfig.bg} ${StatusConfig.text}`}>
                                      <StatusIcon size={12} />
                                      {document.status}
                                    </span>
                                  </div>
                                  
                                  <div className="flex flex-wrap items-center gap-3 mb-3">
                                    <span className="flex items-center gap-1 text-sm" style={{ color: Colors.gray }}>
                                      <User size={14} /> {document.clientName}
                                    </span>
                                    <span className="flex items-center gap-1 text-sm" style={{ color: Colors.gray }}>
                                      <FileText size={14} /> {document.caseNumber}
                                    </span>
                                    <span className="flex items-center gap-1 text-sm" style={{ color: Colors.gray }}>
                                      <Calendar size={14} /> {formatDate(document.filledDate)}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-semibold ${getPriorityColor(document.priority)}`}>
                                  {document.priority} Priority
                                </span>
                              </div>
                            </div>

                            <p className="mb-4" style={{ color: Colors.smokyGray }}>
                              <span className="font-medium" style={{ color: Colors.deepBlue }}>Template: </span>
                              {document.templateUsed} • 
                              <span className="ml-3" style={{ color: Colors.gray }}>
                                {document.pages} pages ({document.fileSize})
                              </span>
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {document.tags.map((tag, idx) => (
                                <span key={idx} className="px-2 py-1 bg-gray-100 rounded text-xs" style={{ color: Colors.gray }}>
                                  #{tag}
                                </span>
                              ))}
                            </div>

                            {/* Stats and Deadline */}
                            <div className="flex flex-wrap items-center gap-4 text-sm">
                              <span className="flex items-center gap-1" style={{ color: Colors.gray }}>
                                <User size={14} /> Assigned to: {document.assignedTo}
                              </span>
                              <span className="flex items-center gap-1" style={{ color: Colors.gray }}>
                                <Clock size={14} /> Modified: {formatDateTime(document.lastModified)}
                              </span>
                              <span className="flex items-center gap-1" style={{ color: deadlineInfo.color }}>
                                <AlertCircle size={14} /> Deadline: {formatDate(document.deadline)} ({deadlineInfo.text})
                              </span>
                              {document.notes && (
                                <span className="text-sm" style={{ color: Colors.deepAqua }}>
                                  📝 {document.notes}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Right Column - Actions */}
                          <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-2">
                              <button
                                onClick={() => setSelectedDocument(document)}
                                className="px-4 py-2 rounded-lg transition flex items-center justify-center gap-2"
                                style={styles.secondaryButton}
                                onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                                onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                              >
                                <Eye size={16} /> View Details
                              </button>
                              
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  className="px-3 py-2 rounded-lg transition flex items-center justify-center gap-1 text-sm"
                                  style={styles.secondaryButton}
                                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                                  title="Download"
                                >
                                  <Download size={14} />
                                </button>
                                <button
                                  className="px-3 py-2 rounded-lg transition flex items-center justify-center gap-1 text-sm"
                                  style={styles.secondaryButton}
                                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                                  title="Edit"
                                >
                                  <Edit size={14} />
                                </button>
                                <button
                                  className="px-3 py-2 rounded-lg transition flex items-center justify-center gap-1 text-sm"
                                  style={styles.secondaryButton}
                                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                                  title="Print"
                                >
                                  <Printer size={14} />
                                </button>
                                <button
                                  className="px-3 py-2 rounded-lg transition flex items-center justify-center gap-1 text-sm"
                                  style={styles.secondaryButton}
                                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                                  title="Share"
                                >
                                  <Share2 size={14} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <FileSearch size={48} className="mx-auto mb-4" style={{ color: Colors.deepBlueShade }} />
                <h3 className="text-lg font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  No Documents Found
                </h3>
                <p className="mb-6" style={{ color: Colors.smokyGray }}>
                  Try different search terms or adjust your filters
                </p>
                <button
                  onClick={() => {
                    setFilters({
                      status: 'All',
                      documentType: 'All',
                      priority: 'All',
                      assignedTo: 'All',
                      sortBy: 'recent'
                    });
                    setSelectedTags([]);
                  }}
                  className="px-6 py-2 rounded-lg transition font-semibold"
                  style={styles.primaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                >
                  Show All Documents
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Document Detail Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b" style={{ backgroundColor: Colors.lightTealShade }}>
              <div className="flex items-center gap-4">
                <FileCheck size={28} style={{ color: Colors.deepAqua }} />
                <div>
                  <h2 className="text-xl font-bold" style={{ color: Colors.deepAqua }}>
                    {selectedDocument.documentName}
                  </h2>
                  <p className="text-sm" style={{ color: Colors.deepTeal }}>
                    {selectedDocument.documentType} • {selectedDocument.caseNumber}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 transition"
                  style={{ color: Colors.deepTeal }}
                  title="Edit"
                >
                  <Edit size={20} />
                </button>
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition"
                  style={{ color: Colors.deepTeal }}
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Document Info */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Document Preview Placeholder */}
                  <div className="border-2 border-dashed rounded-lg p-8 text-center" style={{ borderColor: Colors.deepBlueShade }}>
                    <FileText size={64} className="mx-auto mb-4" style={{ color: Colors.deepBlueShade }} />
                    <h3 className="text-lg font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Document Preview
                    </h3>
                    <p className="mb-4" style={{ color: Colors.smokyGray }}>
                      Preview of the filled document would appear here
                    </p>
                    <div className="flex justify-center gap-3">
                      <button
                        className="px-4 py-2 rounded-lg transition flex items-center gap-2"
                        style={styles.secondaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                      >
                        <ZoomIn size={16} /> Zoom In
                      </button>
                      <button
                        className="px-4 py-2 rounded-lg transition font-semibold flex items-center gap-2"
                        style={styles.primaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                      >
                        <Download size={16} /> Download
                      </button>
                    </div>
                  </div>

                  {/* Notes Section */}
                  <div>
                    <h4 className="text-sm font-medium mb-3" style={styles.label}>
                      <Edit size={16} className="inline mr-2" />
                      Notes & Comments
                    </h4>
                    <div className="p-4 rounded-lg" style={styles.infoCard}>
                      <p style={{ color: Colors.smokyGray }}>
                        {selectedDocument.notes || 'No notes added for this document.'}
                      </p>
                    </div>
                  </div>

                  {/* Version History */}
                  <div>
                    <h4 className="text-sm font-medium mb-3" style={styles.label}>
                      <History size={16} className="inline mr-2" />
                      Version History
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg" style={styles.card}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium" style={{ color: Colors.deepBlue }}>
                              Version {selectedDocument.version}
                            </p>
                            <p className="text-xs mt-1" style={{ color: Colors.gray }}>
                              Last modified: {formatDateTime(selectedDocument.lastModified)}
                            </p>
                          </div>
                          <span className="text-xs px-2 py-1 rounded-full" 
                                style={{ backgroundColor: Colors.lightTealShade, color: Colors.deepAqua }}>
                            Current
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Document Details */}
                <div className="space-y-6">
                  {/* Status & Priority */}
                  <div className="p-4 rounded-lg" style={styles.infoCard}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium" style={{ color: Colors.deepAqua }}>Status</h4>
                        <p className="text-sm mt-1" style={{ color: Colors.deepTeal }}>
                          {selectedDocument.status}
                        </p>
                      </div>
                      <div className="text-right">
                        <h4 className="font-medium" style={{ color: Colors.deepAqua }}>Priority</h4>
                        <p className={`text-sm mt-1 font-semibold ${getPriorityColor(selectedDocument.priority)}`}>
                          {selectedDocument.priority}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="font-medium mb-2" style={{ color: Colors.deepAqua }}>Deadline</h4>
                      <div className="flex items-center justify-between">
                        <span style={{ color: Colors.deepBlue }}>{formatDate(selectedDocument.deadline)}</span>
                        <span className={`text-sm font-medium ${getDaysUntilDeadline(selectedDocument.deadline).color}`}>
                          {getDaysUntilDeadline(selectedDocument.deadline).text}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Document Information */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2" style={styles.label}>Client</h4>
                      <p style={{ color: Colors.deepBlue }}>{selectedDocument.clientName}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2" style={styles.label}>Assigned To</h4>
                      <p style={{ color: Colors.deepBlue }}>{selectedDocument.assignedTo}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2" style={styles.label}>Template Used</h4>
                      <p style={{ color: Colors.deepBlue }}>{selectedDocument.templateUsed}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2" style={styles.label}>Court</h4>
                      <p style={{ color: Colors.deepBlue }}>{selectedDocument.court}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2" style={styles.label}>Document Details</h4>
                      <p style={{ color: Colors.deepBlue }}>
                        {selectedDocument.pages} pages • {selectedDocument.fileSize}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <h4 className="text-sm font-medium mb-2" style={styles.label}>Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDocument.tags.map((tag, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-sm" style={{ color: Colors.gray }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="pt-4 border-t" style={{ borderColor: Colors.deepBlueShade }}>
                    <h4 className="text-sm font-medium mb-3" style={styles.label}>Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        className="px-4 py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm"
                        style={styles.secondaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                      >
                        <Copy size={14} /> Duplicate
                      </button>
                      <button
                        className="px-4 py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm"
                        style={styles.secondaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                      >
                        <Share2 size={14} /> Share
                      </button>
                      <button
                        className="px-4 py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm"
                        style={styles.secondaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                      >
                        <Archive size={14} /> Archive
                      </button>
                      <button
                        className="px-4 py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm"
                        style={{ ...styles.secondaryButton, color: Colors.red, borderColor: Colors.red }}
                        onMouseEnter={(e) => Object.assign(e.target.style, { backgroundColor: '#FEF2F2' })}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t" style={{ borderColor: Colors.deepBlueShade }}>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="px-6 py-3 rounded-lg transition flex-1"
                  style={styles.secondaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    // Handle print action
                    setSelectedDocument(null);
                  }}
                  className="px-6 py-3 rounded-lg transition font-semibold flex items-center justify-center gap-2 flex-1"
                  style={styles.primaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                >
                  <Printer size={18} /> Print Document
                </button>
                <button
                  onClick={() => {
                    // Handle send action
                    setSelectedDocument(null);
                  }}
                  className="px-6 py-3 rounded-lg transition font-semibold flex items-center justify-center gap-2 flex-1"
                  style={{ ...styles.primaryButton, backgroundColor: Colors.deepAqua, borderColor: Colors.deepAqua }}
                  onMouseEnter={(e) => Object.assign(e.target.style, { backgroundColor: Colors.skyTeal, borderColor: Colors.skyTeal })}
                  onMouseLeave={(e) => Object.assign(e.target.style, { backgroundColor: Colors.deepAqua, borderColor: Colors.deepAqua })}
                >
                  <Send size={18} /> Send to Court
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewFilledDocuments;