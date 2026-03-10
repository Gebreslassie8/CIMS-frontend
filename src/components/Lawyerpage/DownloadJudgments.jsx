import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  Download,
  Search,
  FileText,
  ExternalLink,
  Calendar,
  Clock,
  User,
  ChevronRight,
  X,
  Star,
  Bookmark,
  Share2,
  Printer,
  Filter,
  ChevronDown,
  Eye,
  AlertCircle,
  FileDown
} from "lucide-react";
import Colors from '../../stayles/Colors';

// Mock judgments data
const mockJudgments = [
  {
    id: '2023-SC-1234',
    caseNumber: '2023-SC-1234',
    title: 'State of New York v. Johnson',
    court: 'Supreme Court of New York',
    date: '2023-05-15',
    summary: 'Landmark decision establishing new precedents for digital privacy rights in the workplace. The court ruled that employees have a reasonable expectation of privacy in personal digital communications conducted on employer-provided devices during non-working hours.',
    jurisdiction: 'Federal',
    citation: '123 U.S. 456 (2023)',
    judge: 'Hon. Sarah M. Thompson',
    category: 'Civil Rights',
    downloadUrl: '#',
    pages: 45,
    rating: 4.8,
    downloads: 1243,
    relevance: 95,
    keywords: ['privacy', 'digital rights', 'employment', 'technology'],
    relatedCases: ['2022-CA-5678', '2021-DC-8910']
  },
  {
    id: '2022-CA-5678',
    caseNumber: '2022-CA-5678',
    title: 'Doe v. TechCorp International',
    court: 'Court of Appeals, 2nd Circuit',
    date: '2022-11-30',
    summary: 'Employment law case regarding wrongful termination and whistleblower protections in the technology sector. Established important precedents for employee protections in startup environments.',
    jurisdiction: 'State',
    citation: '456 State Rep. 789 (2022)',
    judge: 'Hon. Robert J. Williams',
    category: 'Employment Law',
    downloadUrl: '#',
    pages: 32,
    rating: 4.5,
    downloads: 892,
    relevance: 87,
    keywords: ['termination', 'whistleblower', 'startup', 'contract'],
    relatedCases: ['2023-SC-1234', '2020-FED-3456']
  },
  {
    id: '2021-DC-8910',
    caseNumber: '2021-DC-8910',
    title: 'Smith v. City of Los Angeles',
    court: 'District Court of California',
    date: '2021-08-22',
    summary: 'First Amendment case concerning freedom of speech in digital public forums and municipal regulations on online content moderation.',
    jurisdiction: 'Federal',
    citation: '789 F. Supp. 2d 1234 (2021)',
    judge: 'Hon. Maria G. Rodriguez',
    category: 'Constitutional Law',
    downloadUrl: '#',
    pages: 67,
    rating: 4.7,
    downloads: 1567,
    relevance: 92,
    keywords: ['first amendment', 'free speech', 'social media', 'moderation'],
    relatedCases: ['2023-SC-1234', '2019-SC-1122']
  },
  {
    id: '2020-FED-3456',
    caseNumber: '2020-FED-3456',
    title: 'Brown v. National Healthcare Inc.',
    court: 'Federal Court of Claims',
    date: '2020-03-14',
    summary: 'Medical malpractice case establishing new standards for informed consent in experimental medical procedures and genetic testing.',
    jurisdiction: 'Federal',
    citation: '901 F.3d 234 (2020)',
    judge: 'Hon. Thomas K. Anderson',
    category: 'Medical Law',
    downloadUrl: '#',
    pages: 89,
    rating: 4.9,
    downloads: 2345,
    relevance: 84,
    keywords: ['malpractice', 'informed consent', 'genetics', 'healthcare'],
    relatedCases: ['2022-CA-5678']
  },
  {
    id: '2019-SC-1122',
    caseNumber: '2019-SC-1122',
    title: 'Wilson v. State Board of Education',
    court: 'State Supreme Court',
    date: '2019-09-05',
    summary: 'Education law case regarding equal funding for public schools and the constitutional right to quality education.',
    jurisdiction: 'State',
    citation: '345 State 678 (2019)',
    judge: 'Hon. Patricia L. Morgan',
    category: 'Education Law',
    downloadUrl: '#',
    pages: 56,
    rating: 4.6,
    downloads: 1789,
    relevance: 79,
    keywords: ['education', 'funding', 'equal protection', 'schools'],
    relatedCases: ['2021-DC-8910']
  },
  {
    id: '2018-INT-7788',
    caseNumber: '2018-INT-7788',
    title: 'European Commission v. Global Data Corp',
    court: 'International Court of Justice',
    date: '2018-12-01',
    summary: 'International data privacy case establishing cross-border data transfer regulations and extraterritorial application of GDPR.',
    jurisdiction: 'International',
    citation: 'ICJ Rep. 2020, p. 123',
    judge: 'Hon. Jean-Pierre Lefèvre',
    category: 'International Law',
    downloadUrl: '#',
    pages: 112,
    rating: 4.9,
    downloads: 3123,
    relevance: 96,
    keywords: ['gdpr', 'data transfer', 'international', 'privacy'],
    relatedCases: ['2023-SC-1234']
  },
  {
    id: '2024-SC-9999',
    caseNumber: '2024-SC-9999',
    title: 'Modern Tech v. Privacy Advocates',
    court: 'Supreme Court',
    date: '2024-01-20',
    summary: 'Recent decision on AI-generated content and copyright implications in digital media.',
    jurisdiction: 'Federal',
    citation: '555 U.S. 777 (2024)',
    judge: 'Hon. Michael R. Chen',
    category: 'Technology Law',
    downloadUrl: '#',
    pages: 38,
    rating: 4.7,
    downloads: 987,
    relevance: 88,
    keywords: ['ai', 'copyright', 'digital media', 'technology'],
    relatedCases: ['2023-SC-1234']
  },
  {
    id: '2017-AP-4455',
    caseNumber: '2017-AP-4455',
    title: 'Historical Society v. City Council',
    court: 'Appellate Court',
    date: '2017-06-30',
    summary: 'Historic preservation case regarding urban development and cultural heritage protection.',
    jurisdiction: 'State',
    citation: '222 State Rep. 333 (2017)',
    judge: 'Hon. Elizabeth R. Walker',
    category: 'Environmental Law',
    downloadUrl: '#',
    pages: 42,
    rating: 4.4,
    downloads: 765,
    relevance: 72,
    keywords: ['preservation', 'development', 'heritage', 'environment'],
    relatedCases: ['2019-SC-1122']
  }
];

// Filters data
const jurisdictions = ['All', 'Federal', 'State', 'International'];
const categories = ['All', 'Civil Rights', 'Employment Law', 'Constitutional Law', 'Medical Law', 'Education Law', 'International Law', 'Technology Law', 'Environmental Law'];

// Validation Schema for Advanced Search
const SearchSchema = Yup.object().shape({
  searchQuery: Yup.string().min(2, 'Search term must be at least 2 characters'),
  caseNumber: Yup.string(),
  citation: Yup.string(),
  judgeName: Yup.string(),
});

// Helper function to extract unique years from judgments
const getUniqueYearsFromJudgments = (judgments) => {
  const years = judgments.map(judgment => {
    const date = new Date(judgment.date);
    return date.getFullYear().toString();
  });
  
  // Get unique years and sort in descending order
  const uniqueYears = [...new Set(years)].sort((a, b) => b - a);
  
  // Add "All" option at the beginning
  return ['All', ...uniqueYears];
};

const DownloadJudgments = () => {
  // State management
  const [judgments, setJudgments] = useState([]);
  const [filteredJudgments, setFilteredJudgments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedJudgment, setSelectedJudgment] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState({});
  const [filters, setFilters] = useState({
    jurisdiction: 'All',
    year: 'All',
    category: 'All',
    sortBy: 'relevance'
  });
  const [bookmarkedJudgments, setBookmarkedJudgments] = useState([]);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['privacy', 'employment', 'education']);
  const [selectedFormats, setSelectedFormats] = useState(['pdf', 'docx']);
  const [availableYears, setAvailableYears] = useState(['All']);

  // Initialize judgments and extract years
  useEffect(() => {
    setJudgments(mockJudgments);
    setFilteredJudgments(mockJudgments);
    
    // Extract years from judgments
    const years = getUniqueYearsFromJudgments(mockJudgments);
    setAvailableYears(years);
  }, []);

  const handleSearch = (values) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const { searchQuery, caseNumber, citation, judgeName } = values;
      
      const filtered = mockJudgments.filter(judgment => {
        const matchesSearch = !searchQuery || 
          judgment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          judgment.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          judgment.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()));
        
        const matchesCaseNumber = !caseNumber || judgment.caseNumber.includes(caseNumber);
        const matchesCitation = !citation || judgment.citation.includes(citation);
        const matchesJudge = !judgeName || judgment.judge.toLowerCase().includes(judgeName.toLowerCase());
        
        const matchesFilters = 
          (filters.jurisdiction === 'All' || judgment.jurisdiction === filters.jurisdiction) &&
          (filters.year === 'All' || judgment.date.startsWith(filters.year)) &&
          (filters.category === 'All' || judgment.category === filters.category);
        
        return matchesSearch && matchesCaseNumber && matchesCitation && matchesJudge && matchesFilters;
      });

      // Sort filtered results
      const sorted = [...filtered].sort((a, b) => {
        switch(filters.sortBy) {
          case 'date':
            return new Date(b.date) - new Date(a.date);
          case 'downloads':
            return b.downloads - a.downloads;
          case 'rating':
            return b.rating - a.rating;
          case 'relevance':
          default:
            return b.relevance - a.relevance;
        }
      });

      setFilteredJudgments(sorted);
      setIsLoading(false);
      
      // Add to recent searches if not empty
      if (searchQuery && !recentSearches.includes(searchQuery)) {
        setRecentSearches(prev => [searchQuery, ...prev.slice(0, 4)]);
      }
    }, 800);
  };

  // Update years when judgments change
  useEffect(() => {
    const years = getUniqueYearsFromJudgments(filteredJudgments.length > 0 ? filteredJudgments : judgments);
    setAvailableYears(years);
  }, [filteredJudgments, judgments]);

  const handleDownload = (judgmentId, format = 'pdf') => {
    setDownloadProgress(prev => ({ ...prev, [judgmentId]: { progress: 0, format } }));
    
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const current = prev[judgmentId];
        const newProgress = current.progress + 20;
        
        if (newProgress >= 100) {
          clearInterval(interval);
          
          // Simulate completion
          setTimeout(() => {
            setDownloadProgress(prev => {
              const updated = { ...prev };
              delete updated[judgmentId];
              return updated;
            });
            
            alert(`✅ Judgment downloaded successfully in ${format.toUpperCase()} format!`);
          }, 300);
          
          return { ...prev, [judgmentId]: { progress: 100, format } };
        }
        
        return { ...prev, [judgmentId]: { progress: newProgress, format } };
      });
    }, 200);
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const toggleBookmark = (judgmentId) => {
    if (bookmarkedJudgments.includes(judgmentId)) {
      setBookmarkedJudgments(prev => prev.filter(id => id !== judgmentId));
    } else {
      setBookmarkedJudgments(prev => [...prev, judgmentId]);
    }
  };

  const handleQuickSearch = (query) => {
    handleSearch({ searchQuery: query, caseNumber: '', citation: '', judgeName: '' });
  };

  const formatFileSize = (pages) => {
    const sizeInMB = (pages * 0.05).toFixed(1);
    return `${sizeInMB} MB`;
  };

  const calculateReadingTime = (pages) => {
    const minutes = Math.ceil(pages * 2);
    return `${minutes} min read`;
  };

  // Get current year for display
  const currentYear = new Date().getFullYear();
  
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
                <FileDown size={32} style={styles.icon} />
                Legal Judgment Downloader
              </h1>
              <p className="mt-2" style={{ color: Colors.smokyGray }}>
                Professional tool for accessing court judgments and legal precedents
              </p>
              <div className="mt-2 text-sm" style={{ color: Colors.deepAqua }}>
                Database updated through {currentYear} • {availableYears.length - 1} years of case law
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <span className="text-sm" style={{ color: Colors.deepAqua }}>
                {bookmarkedJudgments.length} bookmarked • {judgments.length} judgments available
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-md p-6" style={styles.card}>
              <h3 className="font-semibold mb-4" style={styles.header}>
                <Filter size={18} className="inline mr-2" />
                Database Statistics
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Total Judgments</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {judgments.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Years Covered</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {availableYears.length - 1} years
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Current Year</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {currentYear}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: Colors.smokyGray }}>Total Downloads</span>
                  <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                    {judgments.reduce((acc, j) => acc + j.downloads, 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-md p-6" style={styles.card}>
              <h3 className="font-semibold mb-4 flex items-center justify-between" style={styles.header}>
                <span>Filters</span>
                <button
                  onClick={() => setFilters({ jurisdiction: 'All', year: 'All', category: 'All', sortBy: 'relevance' })}
                  className="text-sm" style={{ color: Colors.deepAqua }}
                >
                  Reset All
                </button>
              </h3>
              
              <div className="space-y-4">
                {/* Jurisdiction */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={styles.label}>
                    Jurisdiction
                  </label>
                  <div className="space-y-2">
                    {jurisdictions.map(jurisdiction => (
                      <button
                        key={jurisdiction}
                        onClick={() => handleFilterChange('jurisdiction', jurisdiction)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition ${
                          filters.jurisdiction === jurisdiction 
                            ? 'font-semibold' 
                            : 'hover:bg-gray-50'
                        }`}
                        style={filters.jurisdiction === jurisdiction ? 
                          { backgroundColor: Colors.lightTealShade, color: Colors.deepAqua } : 
                          { color: Colors.smokyGray }}
                      >
                        {jurisdiction}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Year - Dynamic */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={styles.label}>
                    Year
                    <span className="ml-2 text-xs" style={{ color: Colors.gray }}>
                      ({availableYears.length - 1} years available)
                    </span>
                  </label>
                  <div className="max-h-48 overflow-y-auto pr-2">
                    <div className="space-y-2">
                      {availableYears.map(year => (
                        <button
                          key={year}
                          onClick={() => handleFilterChange('year', year)}
                          className={`w-full text-left px-3 py-2 rounded-lg transition ${
                            filters.year === year 
                              ? 'font-semibold' 
                              : 'hover:bg-gray-50'
                          }`}
                          style={filters.year === year ? 
                            { backgroundColor: Colors.lightTealShade, color: Colors.deepAqua } : 
                            { color: Colors.smokyGray }}
                        >
                          {year === 'All' ? 'All Years' : year}
                          {year !== 'All' && year === currentYear.toString() && (
                            <span className="ml-2 text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-800">
                              Current
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Year Range (Alternative View) */}
                {availableYears.length > 1 && (
                  <div>
                    <label className="block text-sm font-medium mb-2" style={styles.label}>
                      Year Range
                    </label>
                    <div className="text-center p-2 rounded-lg" style={styles.infoCard}>
                      <div className="text-sm" style={{ color: Colors.deepAqua }}>
                        {availableYears.filter(y => y !== 'All').sort((a, b) => a - b)[0]} - {currentYear}
                      </div>
                      <div className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
                        {currentYear - parseInt(availableYears.filter(y => y !== 'All').sort((a, b) => a - b)[0]) + 1} years of coverage
                      </div>
                    </div>
                  </div>
                )}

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
                    <option value="relevance">Relevance</option>
                    <option value="date">Most Recent</option>
                    <option value="downloads">Most Downloaded</option>
                    <option value="rating">Highest Rated</option>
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
                    onClick={() => handleQuickSearch(search)}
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
                initialValues={{ searchQuery: '', caseNumber: '', citation: '', judgeName: '' }}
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
                        placeholder="Search judgments by keywords, case name, or legal terms..."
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
                      onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
                      className="flex items-center gap-2 text-sm mb-4"
                      style={{ color: Colors.deepAqua }}
                    >
                      <ChevronDown size={16} className={`transition-transform ${showAdvancedSearch ? 'rotate-180' : ''}`} />
                      Advanced Search Options
                    </button>

                    {/* Advanced Search Fields */}
                    {showAdvancedSearch && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg mb-4" style={styles.infoCard}>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Case Number
                          </label>
                          <input
                            type="text"
                            name="caseNumber"
                            value={values.caseNumber}
                            onChange={handleChange}
                            placeholder="e.g., 2023-SC-1234"
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Citation
                          </label>
                          <input
                            type="text"
                            name="citation"
                            value={values.citation}
                            onChange={handleChange}
                            placeholder="e.g., 123 U.S. 456"
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Judge Name
                          </label>
                          <input
                            type="text"
                            name="judgeName"
                            value={values.judgeName}
                            onChange={handleChange}
                            placeholder="e.g., Hon. Sarah Thompson"
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2" style={styles.label}>
                            Category
                          </label>
                          <select
                            value={filters.category}
                            onChange={(e) => handleFilterChange('category', e.target.value)}
                            className="w-full p-3 rounded-lg focus:ring-2"
                            style={styles.inputField}
                          >
                            {categories.map(category => (
                              <option key={category} value={category}>{category}</option>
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
                  {isLoading ? 'Searching...' : `${filteredJudgments.length} judgments found`}
                </h2>
                {!isLoading && filteredJudgments.length > 0 && (
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-sm" style={{ color: Colors.smokyGray }}>
                      Sorted by {filters.sortBy === 'relevance' ? 'relevance' : 
                      filters.sortBy === 'date' ? 'most recent' :
                      filters.sortBy === 'downloads' ? 'most downloaded' : 'highest rated'}
                    </p>
                    {filters.year !== 'All' && (
                      <span className="text-xs px-2 py-1 rounded-full" 
                            style={{ backgroundColor: Colors.lightTealShade, color: Colors.deepAqua }}>
                        Year: {filters.year}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm" style={{ color: Colors.smokyGray }}>Download Format:</span>
                <div className="flex gap-2">
                  {['pdf', 'docx', 'txt'].map(format => (
                    <button
                      key={format}
                      onClick={() => setSelectedFormats(prev => 
                        prev.includes(format) 
                          ? prev.filter(f => f !== format)
                          : [...prev, format]
                      )}
                      className={`px-3 py-1 text-sm rounded-lg transition ${
                        selectedFormats.includes(format) 
                          ? 'font-semibold' 
                          : 'opacity-50'
                      }`}
                      style={selectedFormats.includes(format) ? 
                        styles.secondaryButton : 
                        { color: Colors.gray, border: `1px solid ${Colors.gray}` }}
                    >
                      {format.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Loading State */}
            {isLoading ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 mx-auto mb-6" style={{ borderColor: Colors.deepTeal }}></div>
                <h3 className="text-lg font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  Searching Legal Databases
                </h3>
                <p style={{ color: Colors.smokyGray }}>
                  Scanning {availableYears.length - 1} years of court records...
                </p>
              </div>
            ) : filteredJudgments.length > 0 ? (
              <div className="space-y-4">
                {filteredJudgments.map(judgment => (
                  <div key={judgment.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg" style={styles.card}>
                    <div className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        {/* Left Column - Case Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-lg font-bold mb-1" style={styles.header}>
                                {judgment.title}
                              </h3>
                              <div className="flex flex-wrap items-center gap-3 mb-3">
                                <span className="px-3 py-1 rounded-full text-xs font-medium" 
                                      style={{ backgroundColor: Colors.lightTealShade, color: Colors.deepAqua }}>
                                  {judgment.court}
                                </span>
                                <span className="flex items-center gap-1 text-sm" style={{ color: Colors.gray }}>
                                  <Calendar size={14} /> {judgment.date}
                                </span>
                                <span className="flex items-center gap-1 text-sm" style={{ color: Colors.gray }}>
                                  <FileText size={14} /> {judgment.caseNumber}
                                </span>
                                {new Date(judgment.date).getFullYear() === currentYear && (
                                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                                    New This Year
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => toggleBookmark(judgment.id)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition"
                                style={{ color: bookmarkedJudgments.includes(judgment.id) ? Colors.deepAqua : Colors.mediumGray }}
                                title={bookmarkedJudgments.includes(judgment.id) ? 'Remove bookmark' : 'Bookmark'}
                              >
                                <Bookmark size={20} fill={bookmarkedJudgments.includes(judgment.id) ? 'currentColor' : 'none'} />
                              </button>
                              <button
                                onClick={() => setSelectedJudgment(judgment)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition"
                                style={{ color: Colors.deepTeal }}
                                title="View details"
                              >
                                <Eye size={20} />
                              </button>
                            </div>
                          </div>

                          <p className="mb-4" style={{ color: Colors.smokyGray }}>
                            {judgment.summary}
                          </p>

                          {/* Keywords */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {judgment.keywords.map((keyword, idx) => (
                              <span key={idx} className="px-2 py-1 bg-gray-100 rounded text-xs" style={{ color: Colors.gray }}>
                                #{keyword}
                              </span>
                            ))}
                          </div>

                          {/* Stats */}
                          <div className="flex flex-wrap items-center gap-4 text-sm">
                            <span className="flex items-center gap-1" style={{ color: Colors.gray }}>
                              <User size={14} /> {judgment.judge}
                            </span>
                            <span className="flex items-center gap-1" style={{ color: Colors.gray }}>
                              <FileText size={14} /> {judgment.pages} pages ({formatFileSize(judgment.pages)})
                            </span>
                            <span className="flex items-center gap-1" style={{ color: Colors.gray }}>
                              <Clock size={14} /> {calculateReadingTime(judgment.pages)}
                            </span>
                            <span className="flex items-center gap-1" style={{ color: Colors.gray }}>
                              <Star size={14} fill="currentColor" /> {judgment.rating} ({judgment.downloads} downloads)
                            </span>
                          </div>
                        </div>

                        {/* Right Column - Actions */}
                        <div className="flex flex-col gap-3">
                          <div className="text-right">
                            <div className="text-sm mb-1" style={{ color: Colors.deepAqua }}>
                              Relevance: {judgment.relevance}%
                            </div>
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="h-2 rounded-full"
                                style={{ ...styles.progressBar, width: `${judgment.relevance}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => setSelectedJudgment(judgment)}
                              className="px-4 py-2 rounded-lg transition flex items-center justify-center gap-2"
                              style={styles.secondaryButton}
                              onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                              onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                            >
                              <ExternalLink size={16} /> View Details
                            </button>
                            
                            <button
                              onClick={() => handleDownload(judgment.id, 'pdf')}
                              disabled={downloadProgress[judgment.id]}
                              className={`px-4 py-2 rounded-lg transition font-semibold flex items-center justify-center gap-2 ${
                                downloadProgress[judgment.id] ? 'opacity-50 cursor-not-allowed' : ''
                              }`}
                              style={styles.primaryButton}
                              onMouseEnter={(e) => !downloadProgress[judgment.id] && Object.assign(e.target.style, styles.primaryButtonHover)}
                              onMouseLeave={(e) => !downloadProgress[judgment.id] && Object.assign(e.target.style, styles.primaryButton)}
                            >
                              <Download size={16} /> Download
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Download Progress */}
                      {downloadProgress[judgment.id] && (
                        <div className="mt-4 p-3 rounded-lg" style={styles.infoCard}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium" style={{ color: Colors.deepAqua }}>
                              Downloading {downloadProgress[judgment.id].format.toUpperCase()}...
                            </span>
                            <span className="text-sm" style={{ color: Colors.deepAqua }}>
                              {downloadProgress[judgment.id].progress}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full transition-all duration-300"
                              style={{ ...styles.progressBar, width: `${downloadProgress[judgment.id].progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <AlertCircle size={48} className="mx-auto mb-4" style={{ color: Colors.deepBlueShade }} />
                <h3 className="text-lg font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  No Judgments Found
                </h3>
                <p className="mb-4" style={{ color: Colors.smokyGray }}>
                  Try different search terms or adjust your filters
                </p>
                {filters.year !== 'All' && (
                  <p className="mb-6 text-sm" style={{ color: Colors.deepAqua }}>
                    Currently filtering for year: {filters.year}
                  </p>
                )}
                <button
                  onClick={() => handleSearch({ searchQuery: '', caseNumber: '', citation: '', judgeName: '' })}
                  className="px-6 py-2 rounded-lg transition font-semibold"
                  style={styles.primaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                >
                  Show All Judgments
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Judgment Detail Modal */}
      {selectedJudgment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b" style={{ backgroundColor: Colors.lightTealShade }}>
              <div className="flex items-center gap-4">
                <FileText size={28} style={{ color: Colors.deepAqua }} />
                <div>
                  <h2 className="text-xl font-bold" style={{ color: Colors.deepAqua }}>
                    {selectedJudgment.title}
                  </h2>
                  <p className="text-sm" style={{ color: Colors.deepTeal }}>
                    {selectedJudgment.caseNumber} • {selectedJudgment.court} • {selectedJudgment.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleBookmark(selectedJudgment.id)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition"
                  style={{ color: bookmarkedJudgments.includes(selectedJudgment.id) ? Colors.deepAqua : Colors.mediumGray }}
                  title={bookmarkedJudgments.includes(selectedJudgment.id) ? 'Remove bookmark' : 'Bookmark'}
                >
                  <Bookmark size={20} fill={bookmarkedJudgments.includes(selectedJudgment.id) ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={() => setSelectedJudgment(null)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition"
                  style={{ color: Colors.deepTeal }}
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-1" style={styles.label}>Case Number</h4>
                    <p style={{ color: Colors.deepBlue }}>{selectedJudgment.caseNumber}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-1" style={styles.label}>Citation</h4>
                    <p style={{ color: Colors.deepBlue }}>{selectedJudgment.citation}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-1" style={styles.label}>Judge</h4>
                    <p style={{ color: Colors.deepBlue }}>{selectedJudgment.judge}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-1" style={styles.label}>Jurisdiction</h4>
                    <p style={{ color: Colors.deepBlue }}>{selectedJudgment.jurisdiction}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-1" style={styles.label}>Year</h4>
                    <p style={{ color: Colors.deepBlue }}>
                      {new Date(selectedJudgment.date).getFullYear()}
                      {new Date(selectedJudgment.date).getFullYear() === currentYear && (
                        <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-800">
                          Current Year
                        </span>
                      )}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-1" style={styles.label}>Category</h4>
                    <span className="px-3 py-1 rounded-full text-sm" 
                          style={{ backgroundColor: Colors.lightTealShade, color: Colors.deepAqua }}>
                      {selectedJudgment.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-medium mb-3" style={styles.label}>Summary</h4>
                <p className="leading-relaxed" style={{ color: Colors.smokyGray }}>
                  {selectedJudgment.summary}
                </p>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-medium mb-3" style={styles.label}>Document Details</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg" style={styles.infoCard}>
                    <div className="text-xl font-bold mb-1" style={{ color: Colors.deepAqua }}>
                      {selectedJudgment.pages}
                    </div>
                    <div className="text-xs" style={{ color: Colors.smokyGray }}>Pages</div>
                  </div>
                  <div className="text-center p-3 rounded-lg" style={styles.infoCard}>
                    <div className="text-xl font-bold mb-1" style={{ color: Colors.deepAqua }}>
                      {formatFileSize(selectedJudgment.pages)}
                    </div>
                    <div className="text-xs" style={{ color: Colors.smokyGray }}>File Size</div>
                  </div>
                  <div className="text-center p-3 rounded-lg" style={styles.infoCard}>
                    <div className="text-xl font-bold mb-1" style={{ color: Colors.deepAqua }}>
                      {selectedJudgment.rating}
                    </div>
                    <div className="text-xs" style={{ color: Colors.smokyGray }}>Rating</div>
                  </div>
                  <div className="text-center p-3 rounded-lg" style={styles.infoCard}>
                    <div className="text-xl font-bold mb-1" style={{ color: Colors.deepAqua }}>
                      {selectedJudgment.downloads.toLocaleString()}
                    </div>
                    <div className="text-xs" style={{ color: Colors.smokyGray }}>Downloads</div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-medium mb-3" style={styles.label}>Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedJudgment.keywords.map((keyword, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-sm" style={{ color: Colors.gray }}>
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {selectedJudgment.relatedCases && selectedJudgment.relatedCases.length > 0 && (
                <div className="mb-8">
                  <h4 className="text-sm font-medium mb-3" style={styles.label}>Related Cases</h4>
                  <div className="space-y-2">
                    {selectedJudgment.relatedCases.map((caseId, idx) => {
                      const relatedCase = mockJudgments.find(j => j.caseNumber === caseId);
                      return relatedCase ? (
                        <div key={idx} className="p-3 rounded-lg hover:bg-gray-50 transition cursor-pointer" style={styles.card}>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                                {relatedCase.title}
                              </p>
                              <p className="text-xs mt-1" style={{ color: Colors.gray }}>
                                {relatedCase.caseNumber} • {relatedCase.date}
                              </p>
                            </div>
                            <ChevronRight size={16} style={{ color: Colors.mediumGray }} />
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setSelectedJudgment(null)}
                  className="px-6 py-3 rounded-lg transition flex-1"
                  style={styles.secondaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                >
                  Close Details
                </button>
                <button
                  onClick={() => {
                    handleDownload(selectedJudgment.id, 'pdf');
                    setSelectedJudgment(null);
                  }}
                  className="px-6 py-3 rounded-lg transition font-semibold flex items-center justify-center gap-2 flex-1"
                  style={styles.primaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                >
                  <Download size={18} /> Download Full Judgment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DownloadJudgments;