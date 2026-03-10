import React, { useState } from 'react';
import Colors from "../../stayles/Colors";

const AdminViewDecisions = () => {
  const [decisions, setDecisions] = useState([
    {
      id: 1,
      decisionId: "DEC-001",
      caseNumber: "CR-2024-001",
      caseTitle: "State vs. Alemayehu Kebede",
      decisionDate: "2024-01-10",
      judge: "Judge Solomon",
      decisionType: "Verdict",
      outcome: "Guilty",
      sentence: "3 years imprisonment",
      compensation: null,
      details: "Found guilty of fraud charges under Penal Code Article 391. Sentence includes 3 years imprisonment with possibility of parole after 1 year. Fined ETB 50,000.",
      status: "Final",
      appealDeadline: "2024-02-09",
      caseCategory: "Criminal"
    },
    {
      id: 2,
      decisionId: "DEC-002",
      caseNumber: "CV-2024-015",
      caseTitle: "Mekdes Abebe vs. Addis Construction PLC",
      decisionDate: "2024-01-12",
      judge: "Judge Alemayehu",
      decisionType: "Judgment",
      outcome: "Plaintiff Wins",
      sentence: null,
      compensation: "ETB 500,000",
      details: "Defendant found liable for property damage and breach of contract. Ordered to pay ETB 500,000 in damages plus ETB 25,000 court costs. Defendant given 60 days to comply.",
      status: "Final",
      appealDeadline: "2024-02-11",
      caseCategory: "Civil"
    },
    {
      id: 3,
      decisionId: "DEC-003",
      caseNumber: "FM-2024-008",
      caseTitle: "Tesfaye Girma vs. Aregash Teshome",
      decisionDate: "2024-01-14",
      judge: "Judge Samuel",
      decisionType: "Settlement",
      outcome: "Mutual Agreement",
      sentence: null,
      compensation: null,
      details: "Parties reached mutual agreement on child custody and property division. Child custody granted to mother with visitation rights for father. Property divided 60/40 in favor of plaintiff.",
      status: "Final",
      appealDeadline: "2024-02-13",
      caseCategory: "Family"
    },
    {
      id: 4,
      decisionId: "DEC-004",
      caseNumber: "CR-2023-120",
      caseTitle: "State vs. Michael Johnson",
      decisionDate: "2023-12-20",
      judge: "Judge Solomon",
      decisionType: "Appeal Decision",
      outcome: "Appeal Denied",
      sentence: "Original sentence upheld",
      compensation: null,
      details: "Appeal against previous verdict denied. Original sentence of 5 years imprisonment for embezzlement charges upheld. No further appeals allowed.",
      status: "Final",
      appealDeadline: "Expired",
      caseCategory: "Criminal"
    },
    {
      id: 5,
      decisionId: "DEC-005",
      caseNumber: "CV-2023-098",
      caseTitle: "Ethio Telecom vs. Star Technologies",
      decisionDate: "2023-11-30",
      judge: "Judge Samuel",
      decisionType: "Judgment",
      outcome: "Defendant Wins",
      sentence: null,
      compensation: "ETB 150,000 awarded to defendant",
      details: "Plaintiff's claim dismissed. Counterclaim upheld. Plaintiff ordered to pay ETB 150,000 to defendant for breach of service agreement.",
      status: "Final",
      appealDeadline: "Expired",
      caseCategory: "Commercial"
    },
    {
      id: 6,
      decisionId: "DEC-006",
      caseNumber: "FM-2023-045",
      caseTitle: "Martha Bekele vs. Daniel Bekele",
      decisionDate: "2023-10-25",
      judge: "Judge Alemayehu",
      decisionType: "Divorce Decree",
      outcome: "Divorce Granted",
      sentence: null,
      compensation: null,
      details: "Divorce granted on grounds of irreconcilable differences. Child support ordered at ETB 3,000 per month. Marital home awarded to wife, business assets to husband.",
      status: "Final",
      appealDeadline: "Expired",
      caseCategory: "Family"
    }
  ]);

  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingDecision, setViewingDecision] = useState(null);
  const [sortBy, setSortBy] = useState('newest');

  // Filter decisions
  const filteredDecisions = decisions.filter(decision => {
    if (filter === 'All') return true;
    if (filter === 'Verdict') return decision.decisionType === 'Verdict';
    if (filter === 'Judgment') return decision.decisionType === 'Judgment';
    if (filter === 'Settlement') return decision.decisionType === 'Settlement';
    if (filter === 'Criminal') return decision.caseCategory === 'Criminal';
    if (filter === 'Civil') return decision.caseCategory === 'Civil';
    if (filter === 'Family') return decision.caseCategory === 'Family';
    if (filter === 'Final') return decision.status === 'Final';
    return true;
  }).filter(decision => 
    decision.caseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    decision.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    decision.judge.toLowerCase().includes(searchTerm.toLowerCase()) ||
    decision.decisionId.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.decisionDate) - new Date(a.decisionDate);
    } else if (sortBy === 'oldest') {
      return new Date(a.decisionDate) - new Date(b.decisionDate);
    } else if (sortBy === 'caseNumber') {
      return a.caseNumber.localeCompare(b.caseNumber);
    }
    return 0;
  });

  // Get decision type color
  const getDecisionTypeColor = (type) => {
    switch(type) {
      case 'Verdict': return Colors.red;
      case 'Judgment': return Colors.deepTeal;
      case 'Settlement': return Colors.skyTeal;
      case 'Appeal Decision': return Colors.deepAqua;
      case 'Divorce Decree': return Colors.lightTeal;
      default: return Colors.deepBlue;
    }
  };

  // Get case category color
  const getCaseCategoryColor = (category) => {
    switch(category) {
      case 'Criminal': return Colors.red;
      case 'Civil': return Colors.deepTeal;
      case 'Family': return Colors.skyTeal;
      case 'Commercial': return Colors.deepAqua;
      default: return Colors.gray;
    }
  };

  // Get outcome color
  const getOutcomeColor = (outcome) => {
    if (outcome.includes('Guilty') || outcome.includes('Denied')) return Colors.red;
    if (outcome.includes('Wins') || outcome.includes('Granted')) return Colors.lightTeal;
    if (outcome.includes('Agreement')) return Colors.skyTeal;
    return Colors.deepBlue;
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Statistics
  const stats = {
    total: decisions.length,
    verdicts: decisions.filter(d => d.decisionType === 'Verdict').length,
    judgments: decisions.filter(d => d.decisionType === 'Judgment').length,
    settlements: decisions.filter(d => d.decisionType === 'Settlement').length,
    criminal: decisions.filter(d => d.caseCategory === 'Criminal').length,
    civil: decisions.filter(d => d.caseCategory === 'Civil').length,
    family: decisions.filter(d => d.caseCategory === 'Family').length,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
            Administrator - View Case Decisions
          </h1>
          <p className="text-lg" style={{ color: Colors.smokyGray }}>
            Monitor and review all court decisions and verdicts
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Total Decisions</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.red}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Verdicts</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.verdicts}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.deepAqua}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Judgments</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.judgments}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow" style={{ borderLeft: `4px solid ${Colors.skyTeal}` }}>
            <p className="text-sm font-medium" style={{ color: Colors.gray }}>Settlements</p>
            <p className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>{stats.settlements}</p>
          </div>
        </div>

        {/* Case Category Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>Criminal Cases</p>
              <span className="text-lg font-bold" style={{ color: Colors.red }}>{stats.criminal}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full" 
                style={{ 
                  backgroundColor: Colors.red,
                  width: `${(stats.criminal / stats.total) * 100}%`
                }}
              />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>Civil Cases</p>
              <span className="text-lg font-bold" style={{ color: Colors.deepTeal }}>{stats.civil}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full" 
                style={{ 
                  backgroundColor: Colors.deepTeal,
                  width: `${(stats.civil / stats.total) * 100}%`
                }}
              />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-medium" style={{ color: Colors.gray }}>Family Cases</p>
              <span className="text-lg font-bold" style={{ color: Colors.skyTeal }}>{stats.family}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full" 
                style={{ 
                  backgroundColor: Colors.skyTeal,
                  width: `${(stats.family / stats.total) * 100}%`
                }}
              />
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search decisions by case title, number, judge, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: Colors.lightGray,
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue
                  }}
                />
                <svg 
                  className="absolute left-3 top-3.5 h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{ color: Colors.gray }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium" style={{ color: Colors.deepBlue }}>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2 border rounded"
                  style={{ 
                    borderColor: Colors.deepBlueShade,
                    color: Colors.deepBlue
                  }}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="caseNumber">Case Number</option>
                </select>
              </div>
              
              <div className="flex gap-2">
                {['All', 'Verdict', 'Judgment', 'Settlement', 'Criminal', 'Civil', 'Family'].map((filterType) => (
                  <button
                    key={filterType}
                    onClick={() => setFilter(filterType)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      filter === filterType ? 'text-white' : Colors.deepBlue
                    }`}
                    style={{
                      backgroundColor: filter === filterType ? Colors.deepTeal : Colors.white,
                      color: filter === filterType ? Colors.white : Colors.deepBlue,
                      border: filter === filterType ? 'none' : `1px solid ${Colors.deepBlueShade}`
                    }}
                  >
                    {filterType}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decisions Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ backgroundColor: Colors.lightGray }}>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Decision ID</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Case Details</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Decision Date</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Judge</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Decision Type</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Outcome</th>
                  <th className="text-left p-4 font-semibold" style={{ color: Colors.deepBlue }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDecisions.map((decision) => (
                  <tr key={decision.id} className="border-b hover:bg-gray-50 transition-colors duration-150" style={{ borderColor: Colors.lightGray }}>
                    <td className="p-4">
                      <div className="font-bold" style={{ color: Colors.deepTeal }}>{decision.decisionId}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>{decision.caseNumber}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium mb-1" style={{ color: Colors.deepBlue }}>{decision.caseTitle}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span 
                          className="px-2 py-1 text-xs rounded-full font-medium"
                          style={{ 
                            backgroundColor: `${getCaseCategoryColor(decision.caseCategory)}20`,
                            color: getCaseCategoryColor(decision.caseCategory)
                          }}
                        >
                          {decision.caseCategory}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>{formatDate(decision.decisionDate)}</div>
                      <div className="text-sm" style={{ color: Colors.smokyGray }}>
                        <span className="font-medium">Appeal Deadline:</span> {decision.appealDeadline}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>{decision.judge}</div>
                    </td>
                    <td className="p-4">
                      <span 
                        className="inline-block px-3 py-1.5 rounded-full text-sm font-semibold"
                        style={{ 
                          backgroundColor: `${getDecisionTypeColor(decision.decisionType)}20`,
                          color: getDecisionTypeColor(decision.decisionType)
                        }}
                      >
                        {decision.decisionType}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-medium mb-1" style={{ color: getOutcomeColor(decision.outcome) }}>
                        {decision.outcome}
                      </div>
                      {decision.sentence && (
                        <div className="text-sm" style={{ color: Colors.smokyGray }}>{decision.sentence}</div>
                      )}
                      {decision.compensation && (
                        <div className="text-sm" style={{ color: Colors.smokyGray }}>{decision.compensation}</div>
                      )}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => setViewingDecision(decision)}
                        className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-md"
                        style={{
                          backgroundColor: Colors.deepTeal,
                          color: Colors.white
                        }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Empty State */}
            {filteredDecisions.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: Colors.lightGray }}>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: Colors.gray }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                  No decisions found
                </h3>
                <p style={{ color: Colors.smokyGray }}>
                  {searchTerm ? 'Try a different search term' : 'No decisions recorded in the system'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Export Section */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: Colors.deepBlue }}>Export Decisions</h3>
              <p className="text-sm" style={{ color: Colors.smokyGray }}>
                Export filtered decisions for reporting or archival purposes
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => alert('PDF export started')}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: Colors.white,
                  color: Colors.deepTeal,
                  border: `1px solid ${Colors.deepTeal}`
                }}
              >
                Export as PDF
              </button>
              <button
                onClick={() => alert('Excel export started')}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
              >
                Export as Excel
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: Colors.deepAqua,
                  color: Colors.white
                }}
              >
                Print Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* View Decision Modal */}
      {viewingDecision && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                  Case Decision Details
                </h2>
                <button
                  onClick={() => setViewingDecision(null)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  style={{ color: Colors.smokyGray }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Decision Header */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6" style={{ borderLeft: `4px solid ${getDecisionTypeColor(viewingDecision.decisionType)}` }}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                        {viewingDecision.caseTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4">
                        <p className="text-gray-600">Case: {viewingDecision.caseNumber}</p>
                        <p className="text-gray-600">Decision ID: {viewingDecision.decisionId}</p>
                        <p className="text-gray-600">Category: {viewingDecision.caseCategory}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span 
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{ 
                          backgroundColor: `${getDecisionTypeColor(viewingDecision.decisionType)}20`,
                          color: getDecisionTypeColor(viewingDecision.decisionType)
                        }}
                      >
                        {viewingDecision.decisionType}
                      </span>
                      <span className="text-sm" style={{ color: Colors.smokyGray }}>
                        Status: <span className="font-medium" style={{ color: Colors.deepTeal }}>{viewingDecision.status}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Decision Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <DetailItem 
                      label="Decision Date" 
                      value={formatDate(viewingDecision.decisionDate)}
                      icon="calendar"
                    />
                    <DetailItem 
                      label="Presiding Judge" 
                      value={viewingDecision.judge}
                      icon="scale"
                    />
                    <DetailItem 
                      label="Case Category" 
                      value={viewingDecision.caseCategory}
                      icon="folder"
                    />
                  </div>
                  <div className="space-y-4">
                    <DetailItem 
                      label="Decision Outcome" 
                      value={viewingDecision.outcome}
                      icon="gavel"
                    />
                    {viewingDecision.sentence && (
                      <DetailItem 
                        label="Sentence" 
                        value={viewingDecision.sentence}
                        icon="shield"
                      />
                    )}
                    {viewingDecision.compensation && (
                      <DetailItem 
                        label="Compensation" 
                        value={viewingDecision.compensation}
                        icon="currency"
                      />
                    )}
                    <DetailItem 
                      label="Appeal Deadline" 
                      value={viewingDecision.appealDeadline}
                      icon="clock"
                    />
                  </div>
                </div>

                {/* Full Decision Text */}
                <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                    Full Decision Text
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{viewingDecision.details}</p>
                  </div>
                </div>

                {/* Legal Information */}
                <div className="pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: Colors.deepBlue }}>
                    Legal Information
                  </h4>
                  <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-medium">Legal Status:</span> This decision is legally binding and enforceable.
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-medium">Appeal Rights:</span> Parties may appeal within 30 days of decision date.
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Enforcement:</span> Decision can be enforced through court enforcement mechanisms.
                    </p>
                  </div>
                </div>

                {/* Administrative Actions */}
                <div className="flex flex-wrap gap-3 pt-6 border-t" style={{ borderColor: Colors.lightGray }}>
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: Colors.white,
                      color: Colors.deepTeal,
                      border: `1px solid ${Colors.deepTeal}`
                    }}
                  >
                    Print Decision
                  </button>
                  <button
                    onClick={() => alert('PDF generated')}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={() => alert('Shared with relevant parties')}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: Colors.deepAqua,
                      color: Colors.white
                    }}
                  >
                    Share Decision
                  </button>
                  <button
                    onClick={() => alert('Archived successfully')}
                    className="px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: Colors.skyTeal,
                      color: Colors.white
                    }}
                  >
                    Archive Decision
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for detail items
const DetailItem = ({ label, value, icon }) => {
  const getIcon = (iconName) => {
    const iconStyle = { color: Colors.deepTeal };
    
    switch(iconName) {
      case 'calendar':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
        );
      case 'scale':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        );
      case 'folder':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
          </svg>
        );
      case 'gavel':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'shield':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'currency':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        );
      case 'clock':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={iconStyle}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-start gap-3">
      <div className="mt-1">{getIcon(icon)}</div>
      <div className="flex-1">
        <p className="text-sm font-medium mb-1" style={{ color: Colors.gray }}>{label}</p>
        <p className="font-medium" style={{ color: Colors.deepBlue }}>{value}</p>
      </div>
    </div>
  );
};

export default AdminViewDecisions;