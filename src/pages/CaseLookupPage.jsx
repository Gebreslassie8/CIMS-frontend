import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const CaseLookupPage = () => {
  const [caseId, setCaseId] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [activeTab, setActiveTab] = useState("details");
  const [flippedCards, setFlippedCards] = useState([false, false, false]);

  // Sample case IDs for demonstration
  const sampleCaseIds = [
    "CIV-2025-00123",
    "CRM-2025-00456",
    "FAM-2025-00789"
  ];

  const handleSearch = () => {
    if (!caseId.trim()) {
      console.log("Please enter a case ID");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockResult = {
        id: caseId,
        status: "Pending Hearing",
        assignedJudge: "Judge Alemayehu",
        date: "June 15, 2025",
        parties: [
          { name: "Plaintiff: Amanuel T.", role: "Plaintiff" },
          { name: "Defendant: Selam K.", role: "Defendant" }
        ],
        documents: [
          { name: "Initial Complaint", date: "May 1, 2025", type: "Filing" },
          { name: "Defendant Response", date: "May 15, 2025", type: "Response" }
        ],
        history: [
          { date: "May 1, 2025", event: "Case filed" },
          { date: "May 15, 2025", event: "Response submitted" },
          { date: "June 1, 2025", event: "Preliminary hearing scheduled" }
        ]
      };

      setResult(mockResult);
      addToRecentSearches(caseId);
      setIsLoading(false);
    }, 800);
  };

  const addToRecentSearches = (id) => {
    if (!recentSearches.includes(id)) {
      setRecentSearches([id, ...recentSearches].slice(0, 5));
    }
  };

  const handleSampleCaseClick = (sampleId) => {
    setCaseId(sampleId);
    setTimeout(() => handleSearch(), 100);
  };

  const toggleCardFlip = (index) => {
    const newFlippedCards = [...flippedCards];
    newFlippedCards[index] = !newFlippedCards[index];
    setFlippedCards(newFlippedCards);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-10 max-w-4xl">
        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 transition-all duration-300 hover:shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Case Lookup</h1>
          <p className="text-gray-600 text-center mb-6">
            Search for case information by entering the Case ID below
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Enter Case ID (e.g. CIV-2025-00123)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              {recentSearches.length > 0 && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
                  {recentSearches.map((search, index) => (
                    <div 
                      key={index}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
                      onClick={() => setCaseId(search)}
                    >
                      {search}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className={`px-6 py-3 rounded-lg font-medium text-white transition-all duration-200 ${
                isLoading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700 hover:scale-105'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </span>
              ) : 'Search Case'}
            </button>
          </div>

          {/* Results Section */}
          {result ? (
            <div className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md">
              <div className="bg-gray-100 p-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Case: <span className="font-normal">{result.id}</span>
                </h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    result.status.includes('Pending') ? 'bg-yellow-100 text-yellow-800' :
                    result.status.includes('Closed') ? 'bg-gray-100 text-gray-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {result.status}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    Next Hearing: {result.date}
                  </span>
                </div>
              </div>

              <div className="border-b border-gray-200">
                <nav className="flex -mb-px">
                  <button
                    onClick={() => setActiveTab("details")}
                    className={`px-4 py-3 text-sm font-medium ${activeTab === "details" ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Case Details
                  </button>
                  <button
                    onClick={() => setActiveTab("parties")}
                    className={`px-4 py-3 text-sm font-medium ${activeTab === "parties" ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Parties
                  </button>
                  <button
                    onClick={() => setActiveTab("documents")}
                    className={`px-4 py-3 text-sm font-medium ${activeTab === "documents" ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Documents
                  </button>
                  <button
                    onClick={() => setActiveTab("history")}
                    className={`px-4 py-3 text-sm font-medium ${activeTab === "history" ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    Case History
                  </button>
                </nav>
              </div>

              <div className="p-4">
                {activeTab === "details" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">Case Information</h3>
                      <div className="space-y-2">
                        <p><span className="font-medium">Assigned Judge:</span> {result.assignedJudge}</p>
                        <p><span className="font-medium">Case Type:</span> Civil</p>
                        <p><span className="font-medium">Filing Date:</span> May 1, 2025</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">Upcoming Events</h3>
                      <div className="space-y-2">
                        <p><span className="font-medium">Next Hearing:</span> {result.date}</p>
                        <p><span className="font-medium">Location:</span> Courtroom 4B</p>
                        <p><span className="font-medium">Deadline:</span> June 10, 2025 (Document submission)</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "parties" && (
                  <div className="space-y-4">
                    {result.parties.map((party, index) => (
                      <div key={index} className="border-b border-gray-100 pb-3 last:border-0">
                        <p className="font-medium">{party.name}</p>
                        <p className="text-sm text-gray-600">{party.role}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "documents" && (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Document</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {result.documents.map((doc, index) => (
                          <tr key={index}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{doc.name}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{doc.type}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{doc.date}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                              <button className="text-blue-600 hover:text-blue-800">View</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === "history" && (
                  <div className="flow-root">
                    <ul className="-mb-8">
                      {result.history.map((event, index) => (
                        <li key={index}>
                          <div className="relative pb-8">
                            {index !== result.history.length - 1 ? (
                              <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>
                            ) : null}
                            <div className="relative flex space-x-3">
                              <div>
                                <span className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white">
                                  <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                  </svg>
                                </span>
                              </div>
                              <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                <div>
                                  <p className="text-sm text-gray-800">{event.event}</p>
                                </div>
                                <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                  <time>{event.date}</time>
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-700">No case information</h3>
              <p className="mt-1 text-gray-500">Enter a case ID to search for case details.</p>
            </div>
          )}
        </div>

        {/* Transformable Help Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 - By Case Number */}
          <div 
            className={`relative h-64 [perspective:1000px] cursor-pointer transition-all duration-500 ${flippedCards[0] ? 'scale-95' : 'hover:scale-105'}`}
            onClick={() => toggleCardFlip(0)}
          >
            <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
              flippedCards[0] ? '[transform:rotateY(180deg)]' : ''
            }`}>
              {/* Front of Card */}
              <div className="absolute w-full h-full bg-white rounded-lg shadow-md p-6 [backface-visibility:hidden] flex flex-col border-l-4 border-blue-500">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="font-medium text-gray-800 mb-2">By Case Number</h3>
                <p className="text-sm text-gray-600 flex-grow">
                  Find your case number on court documents or correspondence you've received.
                </p>
                <p className="text-xs text-blue-600 mt-2">Click to see sample case IDs</p>
              </div>
              
              {/* Back of Card */}
              <div className="absolute w-full h-full bg-blue-50 rounded-lg shadow-md p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col border-l-4 border-blue-500">
                <h3 className="font-medium text-gray-800 mb-4">Sample Case IDs</h3>
                <ul className="space-y-2">
                  {sampleCaseIds.map((id, index) => (
                    <li 
                      key={index}
                      className="px-3 py-2 bg-white rounded-md shadow-sm hover:bg-blue-100 transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSampleCaseClick(id);
                      }}
                    >
                      <span className="text-sm font-mono">{id}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-blue-600 mt-auto pt-2">Click to search a sample case</p>
              </div>
            </div>
          </div>

          {/* Card 2 - At the Courthouse */}
          <div 
            className={`relative h-64 [perspective:1000px] cursor-pointer transition-all duration-500 ${flippedCards[1] ? 'scale-95' : 'hover:scale-105'}`}
            onClick={() => toggleCardFlip(1)}
          >
            <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
              flippedCards[1] ? '[transform:rotateY(180deg)]' : ''
            }`}>
              {/* Front of Card */}
              <div className="absolute w-full h-full bg-white rounded-lg shadow-md p-6 [backface-visibility:hidden] flex flex-col border-l-4 border-green-500">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-medium text-gray-800 mb-2">At the Courthouse</h3>
                <p className="text-sm text-gray-600 flex-grow">
                  Visit the clerk's office with your ID for assistance locating a case.
                </p>
                <p className="text-xs text-blue-600 mt-2">Click for location details</p>
              </div>
              
              {/* Back of Card */}
              <div className="absolute w-full h-full bg-green-50 rounded-lg shadow-md p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col border-l-4 border-green-500">
                <h3 className="font-medium text-gray-800 mb-4">Courthouse Location</h3>
                <div className="space-y-2">
                  <p className="text-sm"><strong>Address:</strong> 123 Justice Ave, Addis Ababa</p>
                  <p className="text-sm"><strong>Hours:</strong> Mon-Fri, 8:30AM - 4:30PM</p>
                  <p className="text-sm"><strong>Contact:</strong> (555) 123-4567</p>
                </div>
                <div className="mt-4 p-2 bg-white rounded-md">
                  <p className="text-xs text-gray-600">Bring valid photo ID and any case documents you have.</p>
                </div>
                <p className="text-xs text-blue-600 mt-auto pt-2">Click to return</p>
              </div>
            </div>
          </div>

          {/* Card 3 - Contact Support */}
          <div 
            className={`relative h-64 [perspective:1000px] cursor-pointer transition-all duration-500 ${flippedCards[2] ? 'scale-95' : 'hover:scale-105'}`}
            onClick={() => toggleCardFlip(2)}
          >
            <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
              flippedCards[2] ? '[transform:rotateY(180deg)]' : ''
            }`}>
              {/* Front of Card */}
              <div className="absolute w-full h-full bg-white rounded-lg shadow-md p-6 [backface-visibility:hidden] flex flex-col border-l-4 border-purple-500">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="font-medium text-gray-800 mb-2">Contact Support</h3>
                <p className="text-sm text-gray-600 flex-grow">
                  Call or email our clerk's office for assistance with case lookup.
                </p>
                <p className="text-xs text-blue-600 mt-2">Click for contact details</p>
              </div>
              
              {/* Back of Card */}
              <div className="absolute w-full h-full bg-purple-50 rounded-lg shadow-md p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col border-l-4 border-purple-500">
                <h3 className="font-medium text-gray-800 mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <p className="text-sm">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm">clerk@courtexample.gov</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium">Hours</p>
                      <p className="text-sm">Mon-Fri, 8:30AM - 4:30PM</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-auto pt-2">Click to return</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CaseLookupPage;