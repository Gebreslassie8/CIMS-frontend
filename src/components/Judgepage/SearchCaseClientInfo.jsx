import React, { useState, useEffect } from "react";
import {
  FiSearch,
  FiUser,
  FiBriefcase,
  FiCalendar,
  FiPhone,
  FiMail,
  FiMapPin,
  FiFilter,
  FiDownload,
  FiPrinter
} from "react-icons/fi";
import { FaBalanceScale, FaGavel, FaUserTie } from "react-icons/fa";

const SearchCaseClientInfo = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("case"); // 'case' or 'client'
  const [filter, setFilter] = useState({
    status: "all",
    dateRange: "all",
    caseType: "all"
  });
  const [results, setResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with API calls in production
  const mockCases = [
    {
      id: 1,
      caseNumber: "CR-2023-001",
      title: "State vs. Anderson",
      type: "Criminal",
      status: "Active",
      filingDate: "2023-01-15",
      parties: [
        {
          id: 101,
          name: "John Anderson",
          role: "Defendant",
          contact: "555-0101",
          email: "j.anderson@example.com",
          address: "123 Main St, Anytown"
        },
        {
          id: 102,
          name: "State of California",
          role: "Plaintiff",
          contact: "555-0100",
          email: "da.county@example.gov",
          address: "County District Attorney's Office"
        }
      ],
      attorney: "James Wilson, Esq.",
      judge: "Hon. Judge Smith",
      nextHearing: "2023-07-20T09:30:00"
    },
    {
      id: 2,
      caseNumber: "CV-2023-045",
      title: "Doe vs. Acme Corp",
      type: "Civil",
      status: "Pending",
      filingDate: "2023-02-10",
      parties: [
        {
          id: 201,
          name: "Jane Doe",
          role: "Plaintiff",
          contact: "555-0202",
          email: "jane.doe@example.com",
          address: "456 Oak Ave, Somewhere"
        },
        {
          id: 202,
          name: "Acme Corporation",
          role: "Defendant",
          contact: "555-0200",
          email: "legal@acme.example.com",
          address: "789 Corporate Blvd, Industry"
        }
      ],
      attorney: "Sarah Connor, Esq.",
      judge: "Hon. Judge Johnson",
      nextHearing: "2023-07-22T11:00:00"
    }
  ];

  const mockClients = [
    {
      id: 101,
      name: "John Anderson",
      type: "Individual",
      cases: ["CR-2023-001"],
      contact: "555-0101",
      email: "j.anderson@example.com",
      address: "123 Main St, Anytown",
      attorney: "James Wilson, Esq.",
      lastContact: "2023-06-15"
    },
    {
      id: 201,
      name: "Jane Doe",
      type: "Individual",
      cases: ["CV-2023-045"],
      contact: "555-0202",
      email: "jane.doe@example.com",
      address: "456 Oak Ave, Somewhere",
      attorney: "Sarah Connor, Esq.",
      lastContact: "2023-06-18"
    },
    {
      id: 202,
      name: "Acme Corporation",
      type: "Organization",
      cases: ["CV-2023-045"],
      contact: "555-0200",
      email: "legal@acme.example.com",
      address: "789 Corporate Blvd, Industry",
      attorney: "Corporate Legal Team",
      lastContact: "2023-06-20"
    }
  ];

  // Simulate search API call
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setResults([]);
      setSelectedResult(null);
      return;
    }
  
    setIsLoading(true);
    const timer = setTimeout(() => {
      const data = searchType === "case" ? mockCases : mockClients;
      const filtered = data.filter(item => {
        // For case search
        if (searchType === "case") {
          const caseMatches = 
            item.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.parties.some(party => 
              party.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
          
          const filterMatches = 
            (filter.status === "all" || item.status === filter.status) &&
            (filter.caseType === "all" || item.type === filter.caseType);
          
          return caseMatches && filterMatches;
        }
        // For client search
        else {
          const clientMatches = 
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.cases && item.cases.some(caseNum => 
              caseNum.toLowerCase().includes(searchTerm.toLowerCase())
            ));
          
          const filterMatches = 
            (filter.status === "all" || item.status === filter.status) &&
            (filter.caseType === "all" || item.type === filter.caseType);
          
          return clientMatches && filterMatches;
        }
      });
  
      setResults(filtered);
      setIsLoading(false);
    }, 500);
  
    return () => clearTimeout(timer);
  }, [searchTerm, searchType, filter]);
  

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
    setSearchTerm("");
    setResults([]);
    setSelectedResult(null);
    setFilter({
      status: "all",
      dateRange: "all",
      caseType: "all"
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateTimeString) => {
    return new Date(dateTimeString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handlePrint = () => {
    alert(`Printing ${searchType} information...`);
  };

  const handleDownload = () => {
    alert(`Downloading ${searchType} information as PDF...`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Case & Client Information Search
        </h1>
      </div>

      {/* Search Controls */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex space-x-2">
            <button
              className={`px-4 py-2 rounded-lg flex items-center ${
                searchType === "case" 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-200 text-gray-800"
              }`}
              onClick={() => handleSearchTypeChange("case")}
            >
              <FiBriefcase className="mr-2" /> Case Search
            </button>
            <button
              className={`px-4 py-2 rounded-lg flex items-center ${
                searchType === "client" 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-200 text-gray-800"
              }`}
              onClick={() => handleSearchTypeChange("client")}
            >
              <FiUser className="mr-2" /> Client Search
            </button>
          </div>

          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${searchType === "case" ? "case number, title, or party..." : "client name or case number..."}`}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {searchType === "case" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Case Type</label>
                <select
                  className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-lg"
                  value={filter.caseType}
                  onChange={(e) => setFilter({...filter, caseType: e.target.value})}
                >
                  <option value="all">All Case Types</option>
                  <option value="Criminal">Criminal</option>
                  <option value="Civil">Civil</option>
                  <option value="Family">Family</option>
                  <option value="Probate">Probate</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-lg"
                  value={filter.status}
                  onChange={(e) => setFilter({...filter, status: e.target.value})}
                >
                  <option value="all">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Closed">Closed</option>
                  <option value="Appealed">Appealed</option>
                </select>
              </div>
            </>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-lg"
              value={filter.dateRange}
              onChange={(e) => setFilter({...filter, dateRange: e.target.value})}
            >
              <option value="all">All Dates</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="year">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Results List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="font-medium text-gray-700">
                {isLoading ? "Searching..." : `Results (${results.length})`}
              </h3>
            </div>
            
            {results.length > 0 ? (
              <ul className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
                {results.map(result => (
                  <li 
                    key={result.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedResult?.id === result.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedResult(result)}
                  >
                    {searchType === "case" ? (
                      <div>
                        <div className="flex items-start">
                          <div className="mt-1 mr-3">
                            {result.type === 'Criminal' ? (
                              <FaGavel className="text-red-500" />
                            ) : result.type === 'Civil' ? (
                              <FaBalanceScale className="text-blue-500" />
                            ) : (
                              <FaUserTie className="text-purple-500" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {result.caseNumber}
                            </h4>
                            <p className="text-sm text-gray-600">{result.title}</p>
                            <div className="mt-2 flex items-center text-xs text-gray-500">
                              <FiCalendar className="mr-1" />
                              Filed: {formatDate(result.filingDate)}
                            </div>
                            <span className={`inline-block mt-2 px-2 py-1 text-xs rounded ${
                              result.status === 'Active' ? 'bg-green-100 text-green-800' :
                              result.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {result.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-start">
                          <div className="mt-1 mr-3">
                            <FiUser className="text-gray-500" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {result.name}
                            </h4>
                            <p className="text-sm text-gray-600 capitalize">{result.type}</p>
                            <div className="mt-2 flex items-center text-xs text-gray-500">
                              <FiBriefcase className="mr-1" />
                              Cases: {result.cases.join(", ")}
                            </div>
                            <div className="mt-1 flex items-center text-xs text-gray-500">
                              <FiCalendar className="mr-1" />
                              Last contact: {formatDate(result.lastContact)}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-gray-500">
                {searchTerm ? (
                  <p>No {searchType} results found for "{searchTerm}"</p>
                ) : (
                  <p>Enter search terms to find {searchType} information</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Detailed View */}
        <div className="lg:col-span-2">
          {selectedResult ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h3 className="font-medium text-gray-700">
                  {searchType === "case" ? (
                    <>
                      Case Details: <span className="text-blue-600">{selectedResult.caseNumber}</span>
                    </>
                  ) : (
                    <>
                      Client Details: <span className="text-blue-600">{selectedResult.name}</span>
                    </>
                  )}
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={handlePrint}
                    className="flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-800 p-2 rounded-lg transition-colors"
                    title="Print"
                  >
                    <FiPrinter />
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-800 p-2 rounded-lg transition-colors"
                    title="Download"
                  >
                    <FiDownload />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {searchType === "case" ? (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
                        Case Information
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-500">Case Number</p>
                          <p className="font-medium">{selectedResult.caseNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Title</p>
                          <p className="font-medium">{selectedResult.title}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Type</p>
                          <p className="font-medium">{selectedResult.type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Status</p>
                          <p className="font-medium">{selectedResult.status}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Filing Date</p>
                          <p className="font-medium">{formatDate(selectedResult.filingDate)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Assigned Judge</p>
                          <p className="font-medium">{selectedResult.judge}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Attorney</p>
                          <p className="font-medium">{selectedResult.attorney}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Next Hearing</p>
                          <p className="font-medium">
                            {selectedResult.nextHearing ? formatDateTime(selectedResult.nextHearing) : "Not scheduled"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
                        Parties
                      </h4>
                      <div className="space-y-4">
                        {selectedResult.parties.map((party, index) => (
                          <div key={index} className="border border-gray-200 rounded-lg p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">Name</p>
                                <p className="font-medium">{party.name}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Role</p>
                                <p className="font-medium">{party.role}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Contact</p>
                                <p className="font-medium flex items-center">
                                  <FiPhone className="mr-1" /> {party.contact}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium flex items-center">
                                  <FiMail className="mr-1" /> {party.email}
                                </p>
                              </div>
                              <div className="md:col-span-2">
                                <p className="text-sm text-gray-500">Address</p>
                                <p className="font-medium flex items-center">
                                  <FiMapPin className="mr-1" /> {party.address}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
                        Client Information
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-500">Name</p>
                          <p className="font-medium">{selectedResult.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Type</p>
                          <p className="font-medium capitalize">{selectedResult.type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Contact</p>
                          <p className="font-medium flex items-center">
                            <FiPhone className="mr-1" /> {selectedResult.contact}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="font-medium flex items-center">
                            <FiMail className="mr-1" /> {selectedResult.email}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-sm text-gray-500">Address</p>
                          <p className="font-medium flex items-center">
                            <FiMapPin className="mr-1" /> {selectedResult.address}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Attorney/Representative</p>
                          <p className="font-medium">{selectedResult.attorney}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Last Contact</p>
                          <p className="font-medium">{formatDate(selectedResult.lastContact)}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
                        Associated Cases
                      </h4>
                      <div className="space-y-2">
                        {selectedResult.cases.map((caseNum, index) => {
                          const caseInfo = mockCases.find(c => c.caseNumber === caseNum);
                          return (
                            <div key={index} className="border border-gray-200 rounded-lg p-3">
                              <div className="flex items-start">
                                <div className="mt-1 mr-3">
                                  {caseInfo?.type === 'Criminal' ? (
                                    <FaGavel className="text-red-500" />
                                  ) : caseInfo?.type === 'Civil' ? (
                                    <FaBalanceScale className="text-blue-500" />
                                  ) : (
                                    <FaUserTie className="text-purple-500" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium">{caseNum}</p>
                                  {caseInfo && (
                                    <>
                                      <p className="text-sm text-gray-600">{caseInfo.title}</p>
                                      <div className="mt-1 flex items-center text-xs text-gray-500">
                                        <FiCalendar className="mr-1" />
                                        Status: {caseInfo.status} • Filed: {formatDate(caseInfo.filingDate)}
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md overflow-hidden p-8 text-center">
              <FiSearch className="mx-auto text-4xl text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                {results.length > 0 ? "Select an item to view details" : "No results to display"}
              </h3>
              <p className="text-gray-500">
                {results.length > 0 
                  ? "Click on any item in the results list to see detailed information"
                  : "Try adjusting your search or filters to find what you're looking for"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchCaseClientInfo;