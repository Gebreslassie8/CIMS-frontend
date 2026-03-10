import React, { useState, useEffect } from 'react';
import { FaGavel, FaCalendarAlt, FaFileAlt, FaSearch, FaFilter } from 'react-icons/fa';
import Navbar from './Navbar';
import Footer from './Footer';

const ClosedCaseSummaries = () => {
  const [cases, setCases] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);

  // Mock data - replace with API call in production
  useEffect(() => {
    const mockCases = [
      {
        id: 1,
        caseNumber: "CR-2023-0456",
        title: "State vs. Anderson",
        type: "Criminal",
        decisionDate: "2023-05-15",
        judge: "Hon. Sarah Williams",
        outcome: "Guilty - 5 years imprisonment",
        summary: "Defendant found guilty of embezzlement of company funds over a 3-year period."
      },
      {
        id: 2,
        caseNumber: "CV-2023-0789",
        title: "Smith vs. Johnson Properties",
        type: "Civil",
        decisionDate: "2023-06-22",
        judge: "Hon. Michael Brown",
        outcome: "Plaintiff awarded $125,000 in damages",
        summary: "Property dispute regarding boundary lines and unauthorized construction."
      },
      {
        id: 3,
        caseNumber: "FL-2023-0123",
        title: "In re: Martinez Family",
        type: "Family",
        decisionDate: "2023-04-10",
        judge: "Hon. Elizabeth Taylor",
        outcome: "Joint custody with primary residence to mother",
        summary: "Child custody case involving relocation disputes."
      },
      {
        id: 4,
        caseNumber: "CR-2023-0890",
        title: "State vs. Thompson",
        type: "Criminal",
        decisionDate: "2023-07-30",
        judge: "Hon. Robert Chen",
        outcome: "Not guilty - insufficient evidence",
        summary: "Burglary charges dismissed due to lack of physical evidence."
      }
    ];

    setTimeout(() => {
      setCases(mockCases);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = caseItem.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.judge.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = filterYear === 'all' || caseItem.decisionDate.startsWith(filterYear);
    const matchesType = filterType === 'all' || caseItem.type === filterType;
    return matchesSearch && matchesYear && matchesType;
  });

  const caseTypes = [...new Set(cases.map(caseItem => caseItem.type))];
  const years = [...new Set(cases.map(caseItem => caseItem.decisionDate.substring(0, 4)))];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">         
    <Navbar />
      <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Closed Case Summaries</h2>
      
      <div className="bg-blue-50 p-4 rounded-lg mb-8">
        <p className="text-blue-800 text-center">
          <FaFileAlt className="inline mr-2" />
          Note: Only finalized cases older than 30 days are displayed here. Active cases are restricted to authorized personnel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="md:col-span-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by case number, title, or judge..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-600" />
            <select
              className="border border-gray-300 rounded-lg px-2 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              {caseTypes.map((type, index) => (
                <option key={index} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-gray-600" />
            <select
              className="border border-gray-300 rounded-lg px-2 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
            >
              <option value="all">All Years</option>
              {years.map((year, index) => (
                <option key={index} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredCases.length > 0 ? (
            filteredCases.map(caseItem => (
              <div key={caseItem.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">
                        <FaGavel className="inline mr-2 text-blue-600" />
                        {caseItem.title}
                      </h3>
                      <div className="text-gray-600 mt-1">{caseItem.caseNumber}</div>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <span className={`px-3 py-1 text-sm rounded-full ${
                        caseItem.type === 'Criminal' 
                          ? 'bg-red-100 text-red-800' 
                          : caseItem.type === 'Civil'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {caseItem.type}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-500">Decision Date</div>
                      <div className="font-medium">{new Date(caseItem.decisionDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Presiding Judge</div>
                      <div className="font-medium">{caseItem.judge}</div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500">Outcome</div>
                    <div className="font-medium">{caseItem.outcome}</div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-gray-500">Case Summary</div>
                    <p className="text-gray-700">{caseItem.summary}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">No cases found matching your criteria</div>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('all');
                  setFilterYear('all');
                }}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      )}
        <Footer />
    </div>
  );
};

export default ClosedCaseSummaries;