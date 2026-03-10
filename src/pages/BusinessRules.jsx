import React, { useState } from "react";
import { 
  FaFilePdf, 
  FaSearch, 
  FaChevronDown, 
  FaChevronRight,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaQuestionCircle,
  FaBalanceScale,
  FaUserTie,
  FaFileAlt
} from "react-icons/fa";

const BusinessRules = () => {
  const [expandedRule, setExpandedRule] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("rules");
  const [caseType, setCaseType] = useState("civil");
  const [step, setStep] = useState(1);
  const [allExpanded, setAllExpanded] = useState(false);
  const [filterCategory, setFilterCategory] = useState("");

  // Business Rules from document (Chapter 2.5)
  const businessRules = [
    {
      id: "BR1",
      title: "Mandatory Attendance",
      description: "All parties must attend scheduled court appointments. Failure to appear may result in case dismissal or default judgment.",
      category: "General",
      reference: "Section 2.5.1"
    },
    {
      id: "BR2",
      title: "Judge Assignment",
      description: "Cases are assigned to judges by the court clerk based on specialization and current caseload. Parties may not request specific judges.",
      category: "Personnel",
      reference: "Section 2.5.2"
    },
    {
      id: "BR3",
      title: "Case Filing Requirements",
      description: "All civil cases must be filed with complete documentation including complaint form, supporting evidence, and payment receipt. Incomplete filings will be rejected.",
      category: "Case Management",
      reference: "Section 2.5.3"
    },
    {
      id: "BR4",
      title: "Document Submission",
      description: "All documents must be submitted in triplicate, typed in 12pt font, and signed by the submitting party. Electronic submissions are only accepted for emergency motions.",
      category: "Case Management",
      reference: "Section 2.5.4"
    },
    {
      id: "BR5",
      title: "Hearing Scheduling",
      description: "Hearings must be scheduled at least 14 days in advance. Emergency hearings may be scheduled with 48 hours notice with judicial approval.",
      category: "Case Management",
      reference: "Section 2.5.5"
    },
    {
      id: "BR6",
      title: "Confidentiality",
      description: "All court staff must maintain strict confidentiality of case details. Unauthorized disclosure may result in disciplinary action.",
      category: "Confidentiality",
      reference: "Section 2.5.6"
    },
    {
      id: "BR7",
      title: "Legal Representation",
      description: "Parties may be represented by licensed advocates. Non-licensed representatives require special court permission for each appearance.",
      category: "General",
      reference: "Section 2.5.7"
    },
    {
      id: "BR8",
      title: "Staff Conduct",
      description: "Court staff must remain impartial and professional at all times. Any conflicts of interest must be immediately disclosed to the presiding judge.",
      category: "Personnel",
      reference: "Section 2.5.8"
    },
    {
      id: "BR9",
      title: "Evidence Handling",
      description: "All physical evidence must be logged, tagged, and stored in the evidence room. Digital evidence must be preserved in original format.",
      category: "Case Management",
      reference: "Section 2.5.9"
    },
    {
      id: "BR10",
      title: "Public Access",
      description: "Court records are public unless sealed by judicial order. Members of the public may view non-confidential records during business hours.",
      category: "General",
      reference: "Section 2.5.10"
    }
  ];

  // Filter rules based on search term and category
  const filteredRules = businessRules.filter(rule => {
    const matchesSearch = rule.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         rule.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory ? rule.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

  const toggleRule = (id) => {
    if (expandedRule === id) {
      setExpandedRule(null);
    } else {
      setExpandedRule(id);
    }
  };

  // Fee Structure (from your doc's economic feasibility section)
  const feeStructure = {
    civil: [
      { name: "Filing Fee", amount: 500 },
      { name: "Service Fee", amount: 300 },
      { name: "Hearing Fee", amount: 200 }
    ],
    criminal: [
      { name: "Filing Fee", amount: 700 },
      { name: "Service Fee", amount: 400 },
      { name: "Hearing Fee", amount: 300 }
    ],
    family: [
      { name: "Filing Fee", amount: 400 },
      { name: "Mediation Fee", amount: 600 },
      { name: "Judgment Fee", amount: 300 }
    ]
  };

  // Case Filing Steps
  const filingSteps = [
    {
      step: 1,
      title: "Case Information",
      fields: [
        { label: "Case Type", type: "select", options: ["Civil", "Criminal", "Family"] },
        { label: "Plaintiff Name", type: "text" },
        { label: "Defendant Name", type: "text" }
      ]
    },
    {
      step: 2,
      title: "Document Upload",
      fields: [
        { label: "Complaint Letter", type: "file" },
        { label: "Supporting Evidence", type: "file" },
        { label: "ID Proof", type: "file" }
      ]
    },
    {
      step: 3,
      title: "Payment & Submission",
      fields: [
        { label: "Payment Method", type: "select", options: ["Bank Transfer", "Mobile Money"] },
        { label: "Receipt Upload", type: "file" }
      ]
    }
  ];

  const calculateTotal = () => {
    return feeStructure[caseType].reduce((sum, fee) => sum + fee.amount, 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header with Navigation Tabs */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Court Procedures Portal</h1>
        <div className="flex justify-center border-b border-gray-200">
          <button
            className={`py-4 px-6 font-medium ${activeTab === "rules" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("rules")}
          >
            <FaBalanceScale className="inline mr-2" />
            Business Rules
          </button>
          <button
            className={`py-4 px-6 font-medium ${activeTab === "filing" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("filing")}
          >
            <FaFilePdf className="inline mr-2" />
            Case Filing
          </button>
          <button
            className={`py-4 px-6 font-medium ${activeTab === "fees" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("fees")}
          >
            <FaMoneyBillWave className="inline mr-2" />
            Fee Calculator
          </button>
          <button
            className={`py-4 px-6 font-medium ${activeTab === "faq" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            onClick={() => setActiveTab("faq")}
          >
            <FaQuestionCircle className="inline mr-2" />
            Court FAQ
          </button>
        </div>
      </div>

      {/* Business Rules Tab */}
      {activeTab === "rules" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Rules Content */}
          <div className="lg:col-span-2">
            {/* Search and Filter Bar */}
            <div className="bg-white p-4 rounded-lg shadow mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Search rules (e.g., 'judge', 'filing')"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select
                  className="block w-full md:w-48 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  <option value="General">General</option>
                  <option value="Case Management">Case Management</option>
                  <option value="Confidentiality">Confidentiality</option>
                  <option value="Personnel">Personnel</option>
                </select>
              </div>
            </div>

            {/* Rules Accordion */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">Official Business Rules</h2>
                    <p className="mt-1 text-sm text-gray-500">
                      From Section 2.5 of Court Documentation
                    </p>
                  </div>
                  <button 
                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                    onClick={() => setAllExpanded(!allExpanded)}
                  >
                    {allExpanded ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>
              </div>
              
              {/* Rules List */}
              <ul className="divide-y divide-gray-200">
                {filteredRules.length > 0 ? (
                  filteredRules.map((rule) => (
                    <li key={rule.id} className="hover:bg-gray-50 transition-colors">
                      <div 
                        className="px-4 py-4 sm:px-6 cursor-pointer"
                        onClick={() => toggleRule(rule.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center min-w-0">
                            <span className={`font-mono px-2 py-1 rounded text-xs mr-3 ${
                              rule.category === 'General' ? 'bg-blue-100 text-blue-800' :
                              rule.category === 'Case Management' ? 'bg-purple-100 text-purple-800' :
                              rule.category === 'Confidentiality' ? 'bg-green-100 text-green-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {rule.id}
                            </span>
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {rule.title}
                              <span className="hidden sm:inline-block ml-2 text-xs text-gray-500">
                                ({rule.category})
                              </span>
                            </p>
                          </div>
                          <div className="ml-2 flex-shrink-0 flex">
                            {expandedRule === rule.id ? (
                              <FaChevronDown className="h-4 w-4 text-gray-400" />
                            ) : (
                              <FaChevronRight className="h-4 w-4 text-gray-400" />
                            )}
                          </div>
                        </div>
                        {expandedRule === rule.id && (
                          <div className="mt-3 pl-9">
                            <p className="text-sm text-gray-700 mb-2">{rule.description}</p>
                            <div className="flex flex-wrap justify-between text-xs text-gray-500">
                              <span className="bg-gray-100 px-2 py-1 rounded">
                                Category: {rule.category}
                              </span>
                              <span className="bg-gray-100 px-2 py-1 rounded">
                                Reference: {rule.reference}
                              </span>
                              <span className="bg-gray-100 px-2 py-1 rounded">
                                Last Updated: 15/08/2016
                              </span>
                            </div>
                            {/* Related Documents from your project doc */}
                            {(rule.id === 'BR3' || rule.id === 'BR4') && (
                              <div className="mt-2">
                                <p className="text-xs font-medium text-gray-500 mb-1">
                                  Related Forms:
                                </p>
                                <div className="flex space-x-2">
                                  <a 
                                    href="#" 
                                    className="text-xs text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-1 rounded"
                                  >
                                    Civil Case Form
                                  </a>
                                  <a 
                                    href="#" 
                                    className="text-xs text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-1 rounded"
                                  >
                                    Criminal Case Form
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-8 text-center">
                    <FaSearch className="mx-auto h-8 w-8 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">
                      No rules found
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Try adjusting your search or filter
                    </p>
                  </li>
                )}
              </ul>
            </div>

            {/* Related Resources */}
            <div className="mt-6 bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Related Resources</h2>
              </div>
              <div className="px-4 py-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <a 
                  href="#" 
                  className="p-3 border border-gray-200 rounded-md hover:bg-gray-50 flex items-start"
                >
                  <div className="bg-blue-100 p-2 rounded-md mr-3">
                    <FaFileAlt className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Court Procedures Manual</h3>
                    <p className="mt-1 text-xs text-gray-500">Complete guide to court operations</p>
                  </div>
                </a>
                <a 
                  href="#" 
                  className="p-3 border border-gray-200 rounded-md hover:bg-gray-50 flex items-start"
                >
                  <div className="bg-purple-100 p-2 rounded-md mr-3">
                    <FaCalendarAlt className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Hearing Schedule</h3>
                    <p className="mt-1 text-xs text-gray-500">Upcoming court dates and deadlines</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Reference Sidebar */}
          <div className="space-y-6">
            {/* Key Rules Summary */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Essential Rules</h2>
              </div>
              <div className="px-4 py-5 sm:p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-800 text-xs font-mono px-2 py-1 rounded mr-2">
                      BR1
                    </span>
                    <span className="text-sm">Mandatory appointment attendance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-800 text-xs font-mono px-2 py-1 rounded mr-2">
                      BR2/3
                    </span>
                    <span className="text-sm">Judge assignment protocols</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-800 text-xs font-mono px-2 py-1 rounded mr-2">
                      BR6
                    </span>
                    <span className="text-sm">Case confidentiality</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-800 text-xs font-mono px-2 py-1 rounded mr-2">
                      BR8
                    </span>
                    <span className="text-sm">Staff conduct requirements</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Document References */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Official Documents</h2>
              </div>
              <div className="px-4 py-5 sm:p-6">
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                      <FaFilePdf className="mr-2 text-red-500" />
                      Civil Procedure Code
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                      <FaFilePdf className="mr-2 text-red-500" />
                      Criminal Procedure Code
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                      <FaFilePdf className="mr-2 text-red-500" />
                      Court Administration Act
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Need Help? */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Need Clarification?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Contact the court registrar for official interpretation of these rules.
              </p>
              <button className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                <FaUserTie className="mr-2" />
                Contact Registrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Case Filing Wizard Tab */}
      {activeTab === "filing" && (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-900">New Case Filing Wizard</h2>
            <p className="text-sm text-gray-500">Step {step} of {filingSteps.length}</p>
          </div>
          
          <div className="px-6 py-4">
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-800 mb-4">
                {filingSteps[step-1].title}
              </h3>
              
              <div className="space-y-4">
                {filingSteps[step-1].fields.map((field, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <label className="md:col-span-1 text-sm font-medium text-gray-700">
                      {field.label}
                    </label>
                    <div className="md:col-span-2">
                      {field.type === "select" ? (
                        <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                          {field.options.map((option, i) => (
                            <option key={i} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : field.type === "file" ? (
                        <input 
                          type="file" 
                          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                      ) : (
                        <input
                          type={field.type}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => setStep(step > 1 ? step - 1 : 1)}
                disabled={step === 1}
                className={`px-4 py-2 rounded-md ${step === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Previous
              </button>
              <button
                onClick={() => setStep(step < filingSteps.length ? step + 1 : filingSteps.length)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {step === filingSteps.length ? 'Submit Case' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fee Calculator Tab */}
      {activeTab === "fees" && (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-900">Court Fee Calculator</h2>
          </div>
          
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Case Type
                </label>
                <select
                  value={caseType}
                  onChange={(e) => setCaseType(e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="civil">Civil Case</option>
                  <option value="criminal">Criminal Case</option>
                  <option value="family">Family Case</option>
                </select>
                
                <div className="mt-6 space-y-4">
                  {feeStructure[caseType].map((fee, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-sm text-gray-600">{fee.name}</span>
                      <span className="text-sm font-medium">{fee.amount} ETB</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Fee Summary</h3>
                <div className="space-y-3">
                  {feeStructure[caseType].map((fee, index) => (
                    <div key={index} className="flex justify-between">
                      <span>{fee.name}</span>
                      <span>{fee.amount} ETB</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-300 pt-2 mt-2 font-medium">
                    <div className="flex justify-between">
                      <span>Total Fees</span>
                      <span>{calculateTotal()} ETB</span>
                    </div>
                  </div>
                </div>
                
                <button className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Court FAQ Tab */}
      {activeTab === "faq" && (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-900">Frequently Asked Questions</h2>
          </div>
          
          <div className="px-6 py-4">
            <div className="space-y-6">
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-2">
                  What are the court operating hours?
                </h3>
                <p className="text-sm text-gray-600">
                  The court is open from 8:30 AM to 4:30 PM, Monday through Friday, excluding public holidays.
                </p>
              </div>
              
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-2">
                  How do I request a copy of a court judgment?
                </h3>
                <p className="text-sm text-gray-600">
                  You can request judgment copies at the court registry. Bring valid ID and pay the 50 ETB service fee. 
                  Allow 3-5 working days for processing.
                </p>
              </div>
              
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-2">
                  Can I represent myself in court?
                </h3>
                <p className="text-sm text-gray-600">
                  Yes, individuals may represent themselves (in pro per). However, for complex cases, 
                  we recommend consulting with a licensed advocate (refer to BR7).
                </p>
              </div>
              
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-2">
                  What is the deadline for filing an appeal?
                </h3>
                <p className="text-sm text-gray-600">
                  Appeals must be filed within 30 calendar days from the date of judgment (refer to BR1 for exceptions).
                </p>
              </div>
            </div>
            
            <div className="mt-8 border-t border-gray-200 pt-4">
              <h3 className="text-md font-medium text-gray-900 mb-2">Need more help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Contact the court clerk's office during business hours.
              </p>
              <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                <FaUserTie className="mr-2" />
                Contact Court Clerk
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessRules;