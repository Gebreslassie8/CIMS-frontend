import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  FileText, 
  Calendar, 
  User, 
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Clock,
  BarChart3,
  X,
  CheckCircle,
  AlertCircle,
  FileSearch,
  Tag,
  Hash,
  BookOpen,
  ExternalLink,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Award,
  Gavel,
  Scale,
  FileCheck,
  ClipboardList,
  Users,
  Home,
  Briefcase,
  Heart,
  MapPin,
  Clock as ClockIcon,
  Shield,
  Scale as ScaleIcon,
  DollarSign,
  FileBarChart,
  Layers,
  Target
} from 'lucide-react';

const ViewPastDecisions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchBy, setSearchBy] = useState('all'); // 'all', 'caseNumber', 'title', 'type', 'verdict', 'judge'
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [expandedDecision, setExpandedDecision] = useState(null);
  const [selectedDecision, setSelectedDecision] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Mock past decisions data
  const pastDecisions = [
    {
      id: 1,
      caseNumber: 'CR-2023-045',
      title: 'State vs. Michael Roberts',
      type: 'Criminal',
      decisionDate: '2023-12-15',
      decisionType: 'Guilty',
      verdict: 'Convicted',
      judge: 'Hon. Judge Demo',
      sentence: '5 years imprisonment + ETB 50,000 fine',
      caseSummary: 'Armed robbery with violence. Multiple witnesses and CCTV evidence.',
      appealStatus: 'Appeal filed',
      appealDeadline: '2024-02-15',
      attachments: ['Judgment Copy', 'Sentencing Order', 'Evidence List'],
      keywords: ['robbery', 'violence', 'cctv', 'armed'],
      details: {
        court: 'Federal High Court, Addis Ababa',
        jurisdiction: 'Criminal Division',
        docketNumber: 'FHC/CR/045/2023',
        filingDate: '2023-09-10',
        hearingDates: ['2023-10-05', '2023-10-20', '2023-11-15', '2023-12-01'],
        duration: '3 months, 5 days',
        precedentCases: ['CR-2021-089', 'CR-2022-156'],
        legalCitations: ['Criminal Code Art. 635', 'Criminal Procedure Code Art. 138', 'Constitution Art. 20'],
        parties: {
          plaintiff: 'State of Ethiopia',
          defendant: 'Michael Roberts',
          representatives: 'State Prosecutor: Ato Alemayehu Bekele\nDefense Attorney: W/o Selamawit Tesfaye'
        },
        charges: ['Armed Robbery under Article 635', 'Assault with Violence under Article 555'],
        evidence: ['CCTV footage from 3 locations', 'Testimony from 5 witnesses', 'Forensic evidence from scene', 'Recovered weapon', 'Medical reports'],
        proceedings: [
          { date: '2023-09-10', event: 'Initial hearing and arraignment', details: 'Defendant pleaded not guilty' },
          { date: '2023-10-05', event: 'Evidence submission', details: 'Prosecution submitted 15 exhibits' },
          { date: '2023-10-20', event: 'Witness testimony', details: '3 prosecution witnesses testified' },
          { date: '2023-11-15', event: 'Defense presentation', details: 'Defense presented 2 witnesses' },
          { date: '2023-12-01', event: 'Final arguments', details: 'Both sides presented closing arguments' },
          { date: '2023-12-15', event: 'Judgment delivered', details: 'Court found defendant guilty on all counts' }
        ],
        legalProvisions: ['Criminal Code Article 635', 'Criminal Code Article 555', 'Criminal Procedure Code Article 138'],
        notes: 'Defendant showed no remorse. Previous criminal record considered in sentencing. Court emphasized need for deterrence in such cases.'
      }
    },
    {
      id: 2,
      caseNumber: 'CV-2023-128',
      title: 'ABC Corporation vs. XYZ Ltd',
      type: 'Civil',
      decisionDate: '2023-11-28',
      decisionType: 'Plaintiff Wins',
      verdict: 'Compensation Awarded',
      judge: 'Hon. Judge Demo',
      sentence: 'ETB 2,500,000 compensation',
      caseSummary: 'Contract breach case. Breach of service agreement proven.',
      appealStatus: 'No appeal',
      appealDeadline: '2024-01-28',
      attachments: ['Judgment Copy', 'Cost Order', 'Settlement Terms'],
      keywords: ['contract', 'breach', 'compensation', 'corporation'],
      details: {
        court: 'Federal First Instance Court',
        jurisdiction: 'Commercial Division',
        docketNumber: 'FFI/CV/128/2023',
        filingDate: '2023-08-10',
        hearingDates: ['2023-09-05', '2023-10-01', '2023-11-10'],
        duration: '3 months, 18 days',
        precedentCases: ['CV-2022-045', 'CV-2021-189'],
        legalCitations: ['Civil Code Art. 1735', 'Commercial Code Art. 320'],
        parties: {
          plaintiff: 'ABC Corporation',
          defendant: 'XYZ Ltd',
          representatives: 'Plaintiff Counsel: Ato Daniel Mekonnen\nDefense Counsel: W/o Helen Girma'
        },
        charges: ['Breach of Contract under Civil Code Article 1735'],
        evidence: ['Written contract dated 2022-03-15', 'Email correspondence', 'Financial records showing losses', 'Expert testimony on damages'],
        proceedings: [
          { date: '2023-08-10', event: 'Case filed', details: 'Statement of claim submitted' },
          { date: '2023-09-05', event: 'Pre-trial conference', details: 'Issues framed and evidence list submitted' },
          { date: '2023-10-01', event: 'Document submission', details: 'Both parties submitted documentary evidence' },
          { date: '2023-11-10', event: 'Hearing', details: 'Oral arguments presented' },
          { date: '2023-11-28', event: 'Judgment', details: 'Plaintiff awarded compensation' }
        ],
        legalProvisions: ['Civil Code Article 1735', 'Commercial Code Article 320', 'Civil Procedure Code Article 210'],
        notes: 'Clear evidence of breach with significant financial impact on plaintiff. Defendant failed to perform contractual obligations.'
      }
    },
    {
      id: 3,
      caseNumber: 'FL-2023-089',
      title: 'In re: Marriage of Johnson',
      type: 'Family',
      decisionDate: '2023-10-20',
      decisionType: 'Divorce Granted',
      verdict: 'Settled',
      judge: 'Hon. Judge Demo',
      sentence: 'Joint custody + ETB 15,000 monthly maintenance',
      caseSummary: 'Irretrievable breakdown of marriage. Child custody arrangement approved.',
      appealStatus: 'Appeal dismissed',
      appealDeadline: '2023-12-20',
      attachments: ['Divorce Decree', 'Custody Order', 'Maintenance Agreement'],
      keywords: ['divorce', 'custody', 'maintenance', 'family'],
      details: {
        court: 'Family Court, Addis Ababa',
        jurisdiction: 'Family Division',
        docketNumber: 'FC/FL/089/2023',
        filingDate: '2023-07-15',
        hearingDates: ['2023-08-20', '2023-09-10', '2023-10-05'],
        duration: '3 months, 5 days',
        precedentCases: ['FL-2022-067', 'FL-2021-134'],
        legalCitations: ['Family Code Art. 83', 'Family Code Art. 245'],
        parties: {
          plaintiff: 'Mrs. Sarah Johnson',
          defendant: 'Mr. David Johnson',
          representatives: 'Petitioner Counsel: W/o Amina Mohammed\nRespondent Counsel: Ato Samuel Getachew'
        },
        charges: ['Divorce under Family Code Article 83', 'Child Custody under Family Code Article 245'],
        evidence: ['Marriage certificate', 'Child birth certificates', 'Financial records', 'Testimony from both parties', 'Child psychologist report'],
        proceedings: [
          { date: '2023-07-15', event: 'Petition filed', details: 'Grounds: irretrievable breakdown' },
          { date: '2023-08-20', event: 'Mediation attempted', details: 'Unsuccessful reconciliation efforts' },
          { date: '2023-09-10', event: 'Child assessment', details: 'Social worker report submitted' },
          { date: '2023-10-05', event: 'Final hearing', details: 'Both parties agreed on custody arrangement' },
          { date: '2023-10-20', event: 'Judgment', details: 'Divorce granted with agreed terms' }
        ],
        legalProvisions: ['Family Code Article 83', 'Family Code Article 245', 'Family Code Article 267'],
        notes: 'Best interests of child considered paramount. Joint custody with mother as primary caregiver. Maintenance based on financial capacity.'
      }
    }
  ];

  // Get all unique years from decisions
  const getUniqueYears = () => {
    const years = pastDecisions.map(d => new Date(d.decisionDate).getFullYear());
    return [...new Set(years)].sort((a, b) => b - a);
  };

  // Enhanced search function
  const searchInDecision = (decision, searchTerm, searchBy) => {
    const term = searchTerm.toLowerCase();
    
    if (searchBy === 'all') {
      return (
        decision.caseNumber.toLowerCase().includes(term) ||
        decision.title.toLowerCase().includes(term) ||
        decision.type.toLowerCase().includes(term) ||
        decision.verdict.toLowerCase().includes(term) ||
        decision.judge.toLowerCase().includes(term) ||
        decision.decisionType.toLowerCase().includes(term) ||
        decision.caseSummary.toLowerCase().includes(term) ||
        (decision.keywords && decision.keywords.some(kw => kw.toLowerCase().includes(term)))
      );
    }
    
    switch(searchBy) {
      case 'caseNumber':
        return decision.caseNumber.toLowerCase().includes(term);
      case 'title':
        return decision.title.toLowerCase().includes(term);
      case 'type':
        return decision.type.toLowerCase().includes(term);
      case 'verdict':
        return decision.verdict.toLowerCase().includes(term);
      case 'judge':
        return decision.judge.toLowerCase().includes(term);
      case 'decisionType':
        return decision.decisionType.toLowerCase().includes(term);
      case 'keywords':
        return decision.keywords && decision.keywords.some(kw => kw.toLowerCase().includes(term));
      default:
        return true;
    }
  };

  // Filter decisions
  const filterDecisions = () => {
    let filtered = [...pastDecisions];

    // Apply search filter
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(decision => 
        searchInDecision(decision, searchTerm, searchBy)
      );
    }

    // Apply case type filter
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(decision => decision.type === selectedFilter);
    }

    // Apply year filter
    if (selectedYear !== 'all') {
      filtered = filtered.filter(decision => 
        new Date(decision.decisionDate).getFullYear().toString() === selectedYear
      );
    }

    return filtered;
  };

  // Sort decisions
  const sortDecisions = (decisions) => {
    return [...decisions].sort((a, b) => {
      if (sortBy === 'date') {
        return sortOrder === 'asc' 
          ? new Date(a.decisionDate) - new Date(b.decisionDate)
          : new Date(b.decisionDate) - new Date(a.decisionDate);
      } else if (sortBy === 'caseNumber') {
        return sortOrder === 'asc'
          ? a.caseNumber.localeCompare(b.caseNumber)
          : b.caseNumber.localeCompare(a.caseNumber);
      } else if (sortBy === 'title') {
        return sortOrder === 'asc'
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title);
      }
      return 0;
    });
  };

  const filteredDecisions = filterDecisions();
  const sortedDecisions = sortDecisions(filteredDecisions);

  // Statistics
  const stats = {
    totalDecisions: pastDecisions.length,
    criminal: pastDecisions.filter(d => d.type === 'Criminal').length,
    civil: pastDecisions.filter(d => d.type === 'Civil').length,
    family: pastDecisions.filter(d => d.type === 'Family').length,
    property: pastDecisions.filter(d => d.type === 'Property').length,
    appealed: pastDecisions.filter(d => d.appealStatus !== 'No appeal').length,
    guilty: pastDecisions.filter(d => d.decisionType === 'Guilty' || d.decisionType === 'Plaintiff Wins').length,
    dismissed: pastDecisions.filter(d => d.decisionType === 'Case Dismissed' || d.decisionType === 'Not Guilty').length
  };

  // Get decision color
  const getDecisionColor = (decisionType) => {
    switch(decisionType) {
      case 'Guilty':
      case 'Plaintiff Wins':
      case 'Divorce Granted':
      case 'Claim Allowed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Not Guilty':
      case 'Case Dismissed':
      case 'Defendant Wins':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  // Get case type color
  const getCaseTypeColor = (type) => {
    switch(type) {
      case 'Criminal': return 'border-l-4 border-red-500';
      case 'Civil': return 'border-l-4 border-blue-500';
      case 'Family': return 'border-l-4 border-green-500';
      case 'Property': return 'border-l-4 border-purple-500';
      default: return 'border-l-4 border-gray-500';
    }
  };

  // Get appeal status color
  const getAppealColor = (status) => {
    if (status.includes('Appeal')) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    if (status.includes('No')) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    if (status.includes('dismissed')) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    if (status.includes('pending')) return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSearchTerm('');
    setSearchBy('all');
    setSelectedFilter('all');
    setSelectedYear('all');
    setSortBy('date');
    setSortOrder('desc');
  };

  // Search suggestions
  const getSearchSuggestions = () => {
    if (!searchTerm.trim()) return [];
    
    const suggestions = new Set();
    
    pastDecisions.forEach(decision => {
      if (searchInDecision(decision, searchTerm, searchBy)) {
        suggestions.add(decision.caseNumber);
        suggestions.add(decision.title);
        suggestions.add(decision.type);
        suggestions.add(decision.verdict);
        decision.keywords?.forEach(kw => suggestions.add(kw));
      }
    });
    
    return Array.from(suggestions).slice(0, 5);
  };

  // Handle search suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
  };

  // View full decision details
  const viewFullDecision = (decision) => {
    setSelectedDecision(decision);
    setShowDetailModal(true);
  };

  // Close detail modal
  const closeDetailModal = () => {
    setShowDetailModal(false);
    setSelectedDecision(null);
  };

  // Export decision
  const exportDecision = (decision) => {
    console.log('Exporting decision:', decision);
    // In a real app, this would trigger download
  };

  // Simulate loading
  useEffect(() => {
    if (searchTerm.trim() !== '') {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [searchTerm]);

  // Get case type icon
  const getCaseTypeIcon = (type) => {
    switch(type) {
      case 'Criminal': return <Gavel size={20} />;
      case 'Civil': return <ScaleIcon size={20} />;
      case 'Family': return <Heart size={20} />;
      case 'Property': return <Home size={20} />;
      default: return <FileCheck size={20} />;
    }
  };

  // Detail Modal Component - UPDATED SIZE ONLY
  const DetailModal = ({ decision, onClose }) => {
    if (!decision) return null;

    return (
       <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        {/* MODAL SIZE CHANGED FROM max-w-6xl TO max-w-4xl FOR MEDIUM SIZE */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b dark:border-gray-700 p-4 md:p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    decision.type === 'Criminal' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                    decision.type === 'Civil' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    decision.type === 'Family' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                  }`}>
                    {decision.type} Case
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDecisionColor(decision.decisionType)}`}>
                    {decision.decisionType}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAppealColor(decision.appealStatus)}`}>
                    {decision.appealStatus}
                  </span>
                </div>
                <h1 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white">
                  {decision.caseNumber}: {decision.title}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">{decision.caseSummary}</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 ml-4 flex-shrink-0"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Content - Reduced padding for smaller modal */}
          <div className="overflow-y-auto p-4 md:p-6" style={{ maxHeight: 'calc(90vh - 120px)' }}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Left Column - Main Details */}
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                {/* Case Overview */}
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <FileBarChart size={18} className="mr-2" />
                    Case Overview
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Court</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm flex items-center">
                        <MapPin size={14} className="mr-2" />
                        {decision.details?.court || 'Not specified'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Jurisdiction</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm">{decision.details?.jurisdiction || 'General'}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Docket Number</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm">{decision.details?.docketNumber || decision.caseNumber}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Case Duration</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm flex items-center">
                        <ClockIcon size={14} className="mr-2" />
                        {decision.details?.duration || 'Not specified'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parties Involved */}
                <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <Users size={18} className="mr-2" />
                    Parties Involved
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900 p-3 rounded-lg">
                      <div className="text-xs text-blue-700 dark:text-blue-300 mb-1">Plaintiff/Applicant</div>
                      <div className="font-bold text-blue-800 dark:text-blue-200 text-sm">{decision.details?.parties?.plaintiff}</div>
                      {decision.details?.parties?.representatives && (
                        <div className="mt-1 text-xs text-blue-600 dark:text-blue-400 whitespace-pre-line">
                          {decision.details.parties.representatives.split('\n')[0]}
                        </div>
                      )}
                    </div>
                    <div className="bg-red-50 dark:bg-red-900 p-3 rounded-lg">
                      <div className="text-xs text-red-700 dark:text-red-300 mb-1">Defendant/Respondent</div>
                      <div className="font-bold text-red-800 dark:text-red-200 text-sm">{decision.details?.parties?.defendant}</div>
                      {decision.details?.parties?.representatives && decision.details.parties.representatives.split('\n')[1] && (
                        <div className="mt-1 text-xs text-red-600 dark:text-red-400">
                          {decision.details.parties.representatives.split('\n')[1]}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Charges & Legal Provisions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                      <Shield size={18} className="mr-2" />
                      Charges/Claims
                    </h2>
                    <ul className="space-y-2">
                      {decision.details?.charges?.map((charge, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-2 mt-0.5">
                            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">{index + 1}</span>
                          </div>
                          <div>
                            <span className="text-gray-700 dark:text-gray-300 text-sm">{charge}</span>
                            {decision.details?.legalCitations?.[index] && (
                              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                {decision.details.legalCitations[index]}
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                      <BookOpen size={18} className="mr-2" />
                      Legal Provisions Applied
                    </h2>
                    <ul className="space-y-2">
                      {decision.details?.legalProvisions?.map((provision, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 h-5 w-5 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-2 mt-0.5">
                            <span className="text-green-600 dark:text-green-400 text-xs font-bold">§</span>
                          </div>
                          <div>
                            <span className="text-gray-700 dark:text-gray-300 text-sm">{provision}</span>
                            {decision.details?.precedentCases?.[index] && (
                              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Ref: {decision.details.precedentCases[index]}
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Evidence */}
                <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <ClipboardList size={18} className="mr-2" />
                    Evidence Presented
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {decision.details?.evidence?.map((item, index) => (
                      <div key={index} className="flex items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-2">
                          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">{index + 1}</span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Proceedings Timeline */}
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                    <Layers size={18} className="mr-2" />
                    Case Proceedings Timeline
                  </h2>
                  <div className="relative">
                    <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800"></div>
                    <div className="space-y-4">
                      {decision.details?.proceedings?.map((proceeding, index) => (
                        <div key={index} className="relative pl-8">
                          <div className={`absolute left-1.5 top-1 h-3 w-3 rounded-full ${
                            index === (decision.details?.proceedings?.length || 0) - 1 
                              ? 'bg-green-500 dark:bg-green-400 border-2 border-white dark:border-gray-800'
                              : 'bg-blue-500 dark:bg-blue-400 border-2 border-white dark:border-gray-800'
                          }`}></div>
                          <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm">
                            <div className="font-medium text-gray-800 dark:text-white text-sm">{proceeding.event}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {new Date(proceeding.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </div>
                            {proceeding.details && (
                              <div className="mt-1 text-xs text-gray-600 dark:text-gray-300">{proceeding.details}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Judge's Notes */}
                {decision.details?.notes && (
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-800 p-4 rounded-xl">
                    <h2 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-3 flex items-center">
                      <AlertCircle size={18} className="mr-2" />
                      Judge's Notes & Observations
                    </h2>
                    <p className="text-yellow-700 dark:text-yellow-300 text-sm leading-relaxed">
                      {decision.details.notes}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column - Side Details */}
              <div className="space-y-4 md:space-y-6">
                {/* Verdict Card */}
                <div className={`p-4 rounded-xl shadow-lg ${
                  decision.decisionType === 'Guilty' || decision.decisionType === 'Plaintiff Wins' || 
                  decision.decisionType === 'Divorce Granted' || decision.decisionType === 'Claim Allowed'
                    ? 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border border-green-200 dark:border-green-700'
                    : 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 border border-red-200 dark:border-red-700'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center">
                      <Award size={18} className="mr-2" />
                      Final Verdict
                    </h2>
                    <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                      decision.decisionType === 'Guilty' || decision.decisionType === 'Plaintiff Wins' || 
                      decision.decisionType === 'Divorce Granted' || decision.decisionType === 'Claim Allowed'
                        ? 'bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-200'
                        : 'bg-red-200 text-red-800 dark:bg-red-700 dark:text-red-200'
                    }`}>
                      {decision.verdict}
                    </div>
                  </div>
                  <div className={`text-xl font-bold mb-3 ${
                    decision.decisionType === 'Guilty' || decision.decisionType === 'Plaintiff Wins' || 
                    decision.decisionType === 'Divorce Granted' || decision.decisionType === 'Claim Allowed'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {decision.decisionType}
                  </div>
                  {decision.sentence && decision.sentence !== 'No sentence' && (
                    <div className="mt-3 pt-3 border-t ${
                      decision.decisionType === 'Guilty' || decision.decisionType === 'Plaintiff Wins' || 
                      decision.decisionType === 'Divorce Granted' || decision.decisionType === 'Claim Allowed'
                        ? 'border-green-200 dark:border-green-700'
                        : 'border-red-200 dark:border-red-700'
                    }">
                      <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Sentence/Order</div>
                      <div className="font-bold text-gray-800 dark:text-white text-sm">{decision.sentence}</div>
                      {decision.sentence.includes('ETB') && (
                        <div className="flex items-center mt-1 text-xs text-gray-600 dark:text-gray-400">
                          <DollarSign size={12} className="mr-1" />
                          Monetary award included
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Judge Info */}
                <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <User size={18} className="mr-2" />
                    Presiding Judge
                  </h2>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-3">
                      <User size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-800 dark:text-white text-sm">{decision.judge}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">High Court Judge</div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {decision.details?.court?.split(',')[0] || 'Federal Court'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Case Timeline Summary */}
                <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Case Timeline</h2>
                  <div className="space-y-2">
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Filing Date</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm">
                        {decision.details?.filingDate 
                          ? new Date(decision.details.filingDate).toLocaleDateString()
                          : 'Not specified'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Decision Date</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm">
                        {new Date(decision.decisionDate).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Duration</div>
                      <div className="font-medium text-gray-800 dark:text-white text-sm">
                        {decision.details?.duration || 'Not specified'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Appeal Status</div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAppealColor(decision.appealStatus)}`}>
                        {decision.appealStatus}
                      </span>
                    </div>
                    {decision.appealStatus !== 'No appeal' && decision.appealDeadline && (
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Appeal Deadline</div>
                        <div className="font-medium text-gray-800 dark:text-white text-sm">
                          {new Date(decision.appealDeadline).toLocaleDateString()}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Keywords */}
                <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Case Keywords</h2>
                  <div className="flex flex-wrap gap-2">
                    {decision.keywords?.map((keyword, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium"
                      >
                        #{keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Attachments */}
                <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Attachments</h2>
                  <div className="space-y-2">
                    {decision.attachments?.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center">
                          <FileText size={14} className="text-blue-500 dark:text-blue-400 mr-2" />
                          <div>
                            <div className="font-medium text-gray-800 dark:text-white text-sm">{doc}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">PDF Document</div>
                          </div>
                        </div>
                        <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                          <Eye size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <button
                    onClick={() => exportDecision(decision)}
                    className="w-full flex items-center justify-center px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm"
                  >
                    <Download size={16} className="mr-2" />
                    Export Full Decision
                  </button>
                  <button className="w-full flex items-center justify-center px-3 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all text-sm">
                    <ExternalLink size={16} className="mr-2" />
                    View Public Record
                  </button>
                  <button 
                    onClick={onClose}
                    className="w-full flex items-center justify-center px-3 py-2 bg-gray-100 dark:bg-gray-700 border dark:border-gray-600 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                  >
                    <X size={16} className="mr-2" />
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6 transition-colors duration-300">
      {/* Detail Modal */}
      {showDetailModal && selectedDecision && (
        <DetailModal decision={selectedDecision} onClose={closeDetailModal} />
      )}

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">Past Decisions Archive</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">View and manage all previously recorded decisions</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={clearAllFilters}
              className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <X size={18} className="mr-2" />
              Clear Filters
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download size={18} className="mr-2" />
              Export All
            </button>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.totalDecisions}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Decisions</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.guilty}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Convictions/Allowed</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.dismissed}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Dismissed/Acquitted</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.appealed}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Appealed Cases</div>
        </div>
      </div>

      {/* Enhanced Search and Filters */}
      <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl shadow-sm border dark:border-gray-700 mb-6">
        {/* Search Bar with Suggestions */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search decisions by case number, title, type, verdict, judge, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            )}
          </div>
          
          {/* Search Suggestions */}
          {searchTerm && getSearchSuggestions().length > 0 && (
            <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Suggestions:</div>
              <div className="flex flex-wrap gap-2">
                {getSearchSuggestions().map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search By Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Search By</label>
            <select
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value)}
              className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Fields</option>
              <option value="caseNumber">Case Number</option>
              <option value="title">Case Title</option>
              <option value="type">Case Type</option>
              <option value="verdict">Verdict</option>
              <option value="judge">Judge</option>
              <option value="decisionType">Decision Type</option>
              <option value="keywords">Keywords</option>
            </select>
          </div>

          {/* Case Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Case Type</label>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="Criminal">Criminal</option>
              <option value="Civil">Civil</option>
              <option value="Family">Family</option>
              <option value="Property">Property</option>
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Years</option>
              {getUniqueYears().map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date">Decision Date</option>
              <option value="caseNumber">Case Number</option>
              <option value="title">Case Title</option>
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Order</label>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="w-full flex items-center justify-center px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              {sortOrder === 'asc' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              <span className="ml-2">{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
            </button>
          </div>
        </div>

        {/* Active Filters */}
        {(searchTerm || selectedFilter !== 'all' || selectedYear !== 'all') && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t dark:border-gray-700">
            <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
            {searchTerm && (
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm flex items-center">
                <Search size={12} className="mr-1" />
                Search: "{searchTerm}"
                <button onClick={() => setSearchTerm('')} className="ml-2">
                  <X size={12} />
                </button>
              </span>
            )}
            {selectedFilter !== 'all' && (
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm flex items-center">
                <Tag size={12} className="mr-1" />
                {selectedFilter}
                <button onClick={() => setSelectedFilter('all')} className="ml-2">
                  <X size={12} />
                </button>
              </span>
            )}
            {selectedYear !== 'all' && (
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm flex items-center">
                <Calendar size={12} className="mr-1" />
                Year: {selectedYear}
                <button onClick={() => setSelectedYear('all')} className="ml-2">
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Search Results Info */}
      <div className="mb-4 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            {isLoading ? 'Searching...' : `Found ${sortedDecisions.length} decisions`}
          </h2>
          {searchTerm && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing results for: <span className="font-medium">"{searchTerm}"</span>
            </p>
          )}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Sorted by {sortBy} ({sortOrder === 'asc' ? 'ascending' : 'descending'})
        </div>
      </div>

      {/* Decisions List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Searching decisions...</p>
          </div>
        ) : sortedDecisions.length > 0 ? (
          sortedDecisions.map((decision) => (
            <div 
              key={decision.id} 
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700 overflow-hidden ${getCaseTypeColor(decision.type)}`}
            >
              {/* Decision Header */}
              <div className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="flex-1">
                    {/* Case info */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        decision.type === 'Criminal' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                        decision.type === 'Civil' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                        decision.type === 'Family' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                      }`}>
                        {decision.type}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDecisionColor(decision.decisionType)}`}>
                        {decision.decisionType}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAppealColor(decision.appealStatus)}`}>
                        {decision.appealStatus}
                      </span>
                    </div>

                    {/* Case details */}
                    <div className="mb-4">
                      <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white mb-1">
                        {decision.caseNumber} - {decision.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">{decision.caseSummary}</p>
                    </div>

                    {/* Meta info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      <div className="flex items-center">
                        <Calendar size={14} className="text-gray-400 dark:text-gray-500 mr-2" />
                        <span className="text-gray-700 dark:text-gray-300">Decided: {new Date(decision.decisionDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <User size={14} className="text-gray-400 dark:text-gray-500 mr-2" />
                        <span className="text-gray-700 dark:text-gray-300">Judge: {decision.judge}</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle size={14} className="text-gray-400 dark:text-gray-500 mr-2" />
                        <span className="text-gray-700 dark:text-gray-300">Verdict: {decision.verdict}</span>
                      </div>
                    </div>

                    {/* Sentence */}
                    {decision.sentence && decision.sentence !== 'No sentence' && (
                      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="font-medium text-gray-700 dark:text-gray-300">Sentence/Order:</div>
                        <div className="text-gray-800 dark:text-gray-200">{decision.sentence}</div>
                      </div>
                    )}
                  </div>

                  {/* Action Button - Now just View */}
                  <div className="flex">
                    <button
                      onClick={() => viewFullDecision(decision)}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                    >
                      <Eye size={20} className="mr-2" />
                      View Full Details
                    </button>
                  </div>
                </div>

                {/* Expand button for quick preview */}
                <div className="mt-4 pt-4 border-t dark:border-gray-700">
                  <button
                    onClick={() => setExpandedDecision(expandedDecision === decision.id ? null : decision.id)}
                    className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                  >
                    <ChevronRightIcon 
                      size={20} 
                      className={`mr-2 transition-transform ${expandedDecision === decision.id ? 'rotate-90' : ''}`}
                    />
                    {expandedDecision === decision.id ? 'Hide Quick Preview' : 'Show Quick Preview'}
                  </button>
                </div>
              </div>

              {/* Expanded Details (Quick Preview) */}
              {expandedDecision === decision.id && (
                <div className="border-t dark:border-gray-700 p-4 md:p-6 bg-gray-50 dark:bg-gray-700">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div>
                      <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Quick Details</h4>
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">Court</div>
                            <div className="font-medium text-gray-800 dark:text-white">{decision.details?.court || 'Not specified'}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">Duration</div>
                            <div className="font-medium text-gray-800 dark:text-white">{decision.details?.duration || 'Not specified'}</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Main Charges</div>
                          <div className="text-gray-700 dark:text-gray-300">
                            {decision.details?.charges?.slice(0, 2).join(', ')}
                            {decision.details?.charges?.length > 2 && '...'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Key Evidence</div>
                          <div className="text-gray-700 dark:text-gray-300">
                            {decision.details?.evidence?.slice(0, 3).join(', ')}
                            {decision.details?.evidence?.length > 3 && '...'}
                          </div>
                        </div>
                      </div>

                      {/* Keywords */}
                      {decision.keywords && decision.keywords.length > 0 && (
                        <div className="mt-6">
                          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Keywords</h4>
                          <div className="flex flex-wrap gap-2">
                            {decision.keywords.map((keyword, index) => (
                              <span key={index} className="px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                                #{keyword}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column */}
                    <div>
                      <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Attached Documents</h4>
                      <div className="space-y-2">
                        {decision.attachments.slice(0, 3).map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg">
                            <div className="flex items-center">
                              <FileText size={16} className="text-blue-500 dark:text-blue-400 mr-3" />
                              <div>
                                <div className="font-medium text-gray-800 dark:text-white">{doc}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">PDF Document</div>
                              </div>
                            </div>
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                              <Eye size={18} />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Quick Stats */}
                      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                            <div className="font-bold text-blue-600 dark:text-blue-400 text-lg">
                              {decision.details?.proceedings?.length || 0}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">Hearings</div>
                          </div>
                          <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                            <div className="font-bold text-blue-600 dark:text-blue-400 text-lg">
                              {decision.details?.evidence?.length || 0}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">Evidence Items</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* View Full Details Button */}
                  <div className="mt-6 pt-6 border-t dark:border-gray-600">
                    <button
                      onClick={() => viewFullDecision(decision)}
                      className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                    >
                      <Target size={20} className="mr-2" />
                      View Complete Case Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <FileSearch size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">No Decisions Found</h3>
            <p className="text-gray-500 dark:text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Footer Stats */}
      {sortedDecisions.length > 0 && (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="text-2xl font-bold text-gray-800 dark:text-white">{sortedDecisions.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Showing</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {sortedDecisions.filter(d => d.type === 'Criminal').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Criminal Cases</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {sortedDecisions.filter(d => d.type === 'Civil').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Civil Cases</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {sortedDecisions.filter(d => d.type === 'Family' || d.type === 'Property').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Family/Property</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewPastDecisions;