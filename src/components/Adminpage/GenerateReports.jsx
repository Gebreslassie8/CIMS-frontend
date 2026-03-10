import React, { useState } from "react";
import { FiDownload, FiPrinter, FiFilter, FiCalendar, FiSearch } from "react-icons/fi";
import { FaBalanceScale, FaGavel, FaUserTie } from "react-icons/fa";
const GenerateReports = () => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [dateRange, setDateRange] = useState({
    start: "2023-01-01",
    end: "2023-12-31"
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data for reports
  const reportTypes = [
    {
      id: 1,
      title: "Case Disposition Report",
      description: "Summary of case outcomes by judge and case type",
      icon: <FaBalanceScale className="text-blue-500 text-2xl" />,
      category: "Case Management"
    },
    {
      id: 2,
      title: "Docket Schedule Report",
      description: "Daily, weekly, or monthly court schedule",
      icon: <FiCalendar className="text-green-500 text-2xl" />,
      category: "Scheduling"
    },
    {
      id: 3,
      title: "Judge Activity Report",
      description: "Cases handled, dispositions, and backlog by judge",
      icon: <FaGavel className="text-purple-500 text-2xl" />,
      category: "Performance"
    },
    {
      id: 4,
      title: "Attorney Case Load",
      description: "Active cases by attorney with status information",
      icon: <FaUserTie className="text-red-500 text-2xl" />,
      category: "Case Management"
    },
    {
      id: 5,
      title: "Financial Transactions",
      description: "Fees, fines, and payments processed",
      icon: <FiPrinter className="text-yellow-500 text-2xl" />,
      category: "Financial"
    },
    {
      id: 6,
      title: "Case Backlog Analysis",
      description: "Pending cases by age and type",
      icon: <FiFilter className="text-indigo-500 text-2xl" />,
      category: "Performance"
    }
  ];

  // Mock data for generated reports
  const generatedReports = [
    {
      id: 101,
      reportId: 1,
      generatedAt: "2023-05-15T10:30:00",
      generatedBy: "Admin User",
      parameters: { dateRange: "Jan 2023 - Mar 2023", caseType: "All" },
      downloadUrl: "#"
    },
    {
      id: 102,
      reportId: 3,
      generatedAt: "2023-06-20T14:15:00",
      generatedBy: "Admin User",
      parameters: { dateRange: "Jan 2023 - Jun 2023", judge: "All" },
      downloadUrl: "#"
    },
    {
      id: 103,
      reportId: 5,
      generatedAt: "2023-07-01T09:45:00",
      generatedBy: "Court Clerk",
      parameters: { dateRange: "Jun 2023", paymentType: "Fines" },
      downloadUrl: "#"
    }
  ];

  const categories = [...new Set(reportTypes.map(report => report.category))];

  const filteredReports = reportTypes.filter(report => 
    report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateReport = (reportId) => {
    // In a real application, this would call an API
    alert(`Generating report ${reportId} for date range ${dateRange.start} to ${dateRange.end}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Court Reports</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search reports..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Selection Panel */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-700">Available Reports</h2>
            <div className="flex space-x-2">
              <select className="border rounded px-3 py-1 text-sm">
                <option>All Categories</option>
                {categories.map(category => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredReports.map(report => (
              <div 
                key={report.id}
                className={`border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer ${selectedReport?.id === report.id ? 'border-blue-500 bg-blue-50' : ''}`}
                onClick={() => setSelectedReport(report)}
              >
                <div className="flex items-start space-x-3">
                  <div className="mt-1">{report.icon}</div>
                  <div>
                    <h3 className="font-medium text-gray-800">{report.title}</h3>
                    <p className="text-sm text-gray-600">{report.description}</p>
                    <span className="inline-block mt-2 px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                      {report.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report Configuration Panel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">Report Configuration</h2>
          
          {selectedReport ? (
            <>
              <div className="mb-6">
                <h3 className="font-medium text-gray-800 mb-2">{selectedReport.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{selectedReport.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        className="border rounded px-3 py-2 text-sm w-full"
                        value={dateRange.start}
                        onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                      />
                      <input
                        type="date"
                        className="border rounded px-3 py-2 text-sm w-full"
                        value={dateRange.end}
                        onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                      />
                    </div>
                  </div>

                  {/* Additional parameters would be conditionally rendered based on report type */}
                  {selectedReport.id === 1 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Case Type</label>
                      <select className="border rounded px-3 py-2 text-sm w-full">
                        <option>All Case Types</option>
                        <option>Civil</option>
                        <option>Criminal</option>
                        <option>Family</option>
                        <option>Probate</option>
                      </select>
                    </div>
                  )}

                  {selectedReport.id === 3 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Judge</label>
                      <select className="border rounded px-3 py-2 text-sm w-full">
                        <option>All Judges</option>
                        <option>Hon. Judge Smith</option>
                        <option>Hon. Judge Johnson</option>
                        <option>Hon. Judge Williams</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex-1"
                  onClick={() => handleGenerateReport(selectedReport.id)}
                >
                  <FiPrinter className="mr-2" />
                  Generate Report
                </button>
                <button
                  className="flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors"
                  onClick={() => setSelectedReport(null)}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>Select a report from the list to configure and generate it.</p>
            </div>
          )}
        </div>
      </div>

      {/* Generated Reports History */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-6">Generated Reports History</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Generated On</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Generated By</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parameters</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {generatedReports.map(report => {
                const reportInfo = reportTypes.find(r => r.id === report.reportId);
                return (
                  <tr key={report.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{reportInfo?.title || "Unknown Report"}</div>
                      <div className="text-sm text-gray-500">{reportInfo?.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(report.generatedAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {report.generatedBy}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(report.parameters).map(([key, value]) => (
                          <span key={key} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {key}: {value}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        <FiDownload className="inline mr-1" /> PDF
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <FiPrinter className="inline mr-1" /> Print
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GenerateReports;