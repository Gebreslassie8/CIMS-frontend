import React, { useState } from 'react';
import { 
  FileText,
  Download,
  Printer,
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Eye,
  Share2,
  Mail,
  User,
  Scale,
  DollarSign,
  CalendarDays,
  FolderOpen,
  FileSpreadsheet,
  FilePieChart,
  FileBarChart
} from 'lucide-react';
import Colors from '../../stayles/Colors';

const GenerateReport = () => {
  const [selectedReportType, setSelectedReportType] = useState('case_summary');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [caseTypeFilter, setCaseTypeFilter] = useState('all');
  const [judgeFilter, setJudgeFilter] = useState('all');
  const [expandedSection, setExpandedSection] = useState(null);
  const [generatedReport, setGeneratedReport] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Report Types
  const reportTypes = [
    {
      id: 'case_summary',
      title: 'Case Summary Report',
      description: 'Overview of all cases handled',
      icon: <FileText size={24} />,
      color: Colors.deepTeal
    },
    {
      id: 'performance',
      title: 'Judicial Performance',
      description: 'Judge productivity and efficiency',
      icon: <BarChart3 size={24} />,
      color: Colors.skyTeal
    },
    {
      id: 'backlog',
      title: 'Case Backlog Analysis',
      description: 'Pending cases and aging analysis',
      icon: <AlertCircle size={24} />,
      color: Colors.lightTeal
    },
    {
      id: 'financial',
      title: 'Financial Report',
      description: 'Court fees and financial summary',
      icon: <DollarSign size={24} />,
      color: '#10B981'
    },
    {
      id: 'case_type',
      title: 'Case Type Distribution',
      description: 'Breakdown by case categories',
      icon: <PieChart size={24} />,
      color: '#8B5CF6'
    },
    {
      id: 'custom',
      title: 'Custom Report',
      description: 'Build your own report criteria',
      icon: <Filter size={24} />,
      color: Colors.deepBlue
    }
  ];

  // Mock data for reports
  const mockReportData = {
    case_summary: {
      title: "Case Summary Report - Q4 2024",
      generatedDate: new Date().toISOString(),
      period: "October 1, 2024 - December 31, 2024",
      summary: {
        totalCases: 156,
        civilCases: 89,
        criminalCases: 67,
        completedCases: 112,
        pendingCases: 44,
        avgDispositionTime: "45 days",
        clearanceRate: "71.8%"
      },
      casesByMonth: [
        { month: 'Oct', civil: 28, criminal: 18, total: 46 },
        { month: 'Nov', civil: 32, criminal: 24, total: 56 },
        { month: 'Dec', civil: 29, criminal: 25, total: 54 }
      ],
      topJudges: [
        { name: 'Judge Alemayehu Bekele', cases: 42, clearance: '85%' },
        { name: 'Judge Selamawit Tesfaye', cases: 38, clearance: '79%' },
        { name: 'Judge Daniel Assefa', cases: 35, clearance: '82%' }
      ]
    },
    performance: {
      title: "Judicial Performance Report",
      period: "Last 90 Days",
      judges: [
        {
          name: 'Judge Alemayehu Bekele',
          totalCases: 42,
          completed: 36,
          pending: 6,
          avgTime: '38 days',
          efficiency: '92%',
          rating: 4.8
        },
        {
          name: 'Judge Selamawit Tesfaye',
          totalCases: 38,
          completed: 30,
          pending: 8,
          avgTime: '52 days',
          efficiency: '86%',
          rating: 4.5
        }
      ]
    }
  };

  const handleGenerateReport = () => {
    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      setGeneratedReport(mockReportData[selectedReportType]);
      setIsGenerating(false);
    }, 1500);
  };

  const handleExportReport = (format) => {
    alert(`Exporting report as ${format.toUpperCase()}...`);
    // Implement actual export logic here
  };

  const ReportSection = ({ title, children, icon, defaultExpanded = false }) => {
    const isExpanded = expandedSection === title;
    
    return (
      <div className="bg-white rounded-xl border mb-4 overflow-hidden"
        style={{ borderColor: Colors.lightGray }}>
        <button
          onClick={() => setExpandedSection(isExpanded ? null : title)}
          className="w-full p-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          style={{ borderBottom: isExpanded ? `1px solid ${Colors.lightGray}` : 'none' }}
        >
          <div className="flex items-center gap-3">
            {icon}
            <h3 className="font-bold text-lg" style={{ color: Colors.deepBlue }}>
              {title}
            </h3>
          </div>
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {isExpanded && (
          <div className="p-4">
            {children}
          </div>
        )}
      </div>
    );
  };

  const StatCard = ({ title, value, icon, change, color }) => (
    <div className="bg-white rounded-xl p-4 border" style={{ borderColor: Colors.lightGray }}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium" style={{ color: Colors.smokyGray }}>
          {title}
        </div>
        <div style={{ color }}>{icon}</div>
      </div>
      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepBlue }}>
        {value}
      </div>
      {change && (
        <div className="text-sm" style={{ color: change > 0 ? '#10B981' : Colors.red }}>
          {change > 0 ? '+' : ''}{change}% from last period
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen p-4 md:p-6" style={{ backgroundColor: Colors.backgroundColor }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl" style={{ backgroundColor: Colors.lightTealShade }}>
              <FileText size={28} style={{ color: Colors.deepTeal }} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold" style={{ color: Colors.deepBlue }}>
                Generate Judicial Reports
              </h1>
              <p className="text-base mt-1" style={{ color: Colors.smokyGray }}>
                Create comprehensive reports for court analysis and decision making
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Report Configuration */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border p-6 sticky top-6"
              style={{ borderColor: Colors.lightGray }}>
              
              <h2 className="text-xl font-bold mb-6" style={{ color: Colors.deepBlue }}>
                <Filter className="inline mr-2" size={20} />
                Report Configuration
              </h2>

              {/* Report Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3" style={{ color: Colors.deepBlue }}>
                  Select Report Type
                </label>
                <div className="space-y-3">
                  {reportTypes.map((report) => (
                    <button
                      key={report.id}
                      onClick={() => setSelectedReportType(report.id)}
                      className={`w-full p-4 rounded-xl border text-left transition-all ${
                        selectedReportType === report.id ? 'ring-2 ring-offset-2' : ''
                      }`}
                      style={{
                        backgroundColor: selectedReportType === report.id ? 
                          report.color + '10' : Colors.white,
                        borderColor: selectedReportType === report.id ? 
                          report.color : Colors.lightGray,
                        color: selectedReportType === report.id ? 
                          Colors.deepBlue : Colors.deepBlue,
                        ringColor: report.color
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg" style={{ backgroundColor: report.color + '20' }}>
                          <span style={{ color: report.color }}>{report.icon}</span>
                        </div>
                        <div>
                          <div className="font-bold">{report.title}</div>
                          <div className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
                            {report.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Range */}
              <ReportSection title="Date Range" icon={<Calendar size={20} />} defaultExpanded>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full p-3 rounded-lg border"
                      style={{
                        backgroundColor: Colors.backgroundColor,
                        borderColor: Colors.lightGray,
                        color: Colors.deepBlue
                      }}
                      value={dateRange.start}
                      onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      End Date
                    </label>
                    <input
                      type="date"
                      className="w-full p-3 rounded-lg border"
                      style={{
                        backgroundColor: Colors.backgroundColor,
                        borderColor: Colors.lightGray,
                        color: Colors.deepBlue
                      }}
                      value={dateRange.end}
                      onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                    />
                  </div>
                </div>
              </ReportSection>

              {/* Filters */}
              <ReportSection title="Filters" icon={<Filter size={20} />}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Case Type
                    </label>
                    <select
                      className="w-full p-3 rounded-lg border"
                      style={{
                        backgroundColor: Colors.backgroundColor,
                        borderColor: Colors.lightGray,
                        color: Colors.deepBlue
                      }}
                      value={caseTypeFilter}
                      onChange={(e) => setCaseTypeFilter(e.target.value)}
                    >
                      <option value="all">All Case Types</option>
                      <option value="civil">Civil Cases</option>
                      <option value="criminal">Criminal Cases</option>
                      <option value="family">Family Cases</option>
                      <option value="commercial">Commercial Cases</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                      Judge
                    </label>
                    <select
                      className="w-full p-3 rounded-lg border"
                      style={{
                        backgroundColor: Colors.backgroundColor,
                        borderColor: Colors.lightGray,
                        color: Colors.deepBlue
                      }}
                      value={judgeFilter}
                      onChange={(e) => setJudgeFilter(e.target.value)}
                    >
                      <option value="all">All Judges</option>
                      <option value="judge1">Judge Alemayehu Bekele</option>
                      <option value="judge2">Judge Selamawit Tesfaye</option>
                      <option value="judge3">Judge Daniel Assefa</option>
                    </select>
                  </div>
                </div>
              </ReportSection>

              {/* Generate Button */}
              <button
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="w-full py-3 rounded-xl font-bold text-lg transition-colors mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
                onMouseEnter={(e) => !isGenerating && (e.target.style.backgroundColor = Colors.skyTeal)}
                onMouseLeave={(e) => !isGenerating && (e.target.style.backgroundColor = Colors.deepTeal)}
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Generating Report...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <FileText size={20} />
                    Generate Report
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right Column - Report Preview */}
          <div className="lg:col-span-2">
            {generatedReport ? (
              <div className="space-y-6">
                {/* Report Header */}
                <div className="bg-white rounded-xl border p-6"
                  style={{ borderColor: Colors.lightGray }}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                        {generatedReport.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                          <Calendar size={14} />
                          Period: {generatedReport.period}
                        </span>
                        <span className="flex items-center gap-2" style={{ color: Colors.smokyGray }}>
                          <Clock size={14} />
                          Generated: {new Date(generatedReport.generatedDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleExportReport('pdf')}
                        className="px-4 py-2 rounded-lg font-medium flex items-center gap-2"
                        style={{
                          backgroundColor: Colors.deepTeal,
                          color: Colors.white
                        }}
                      >
                        <FileText size={18} />
                        PDF
                      </button>
                      <button
                        onClick={() => handleExportReport('excel')}
                        className="px-4 py-2 rounded-lg font-medium flex items-center gap-2"
                        style={{
                          backgroundColor: '#10B981',
                          color: Colors.white
                        }}
                      >
                        <FileSpreadsheet size={18} />
                        Excel
                      </button>
                      <button
                        onClick={() => handleExportReport('print')}
                        className="px-4 py-2 rounded-lg font-medium flex items-center gap-2"
                        style={{
                          backgroundColor: Colors.backgroundColor,
                          color: Colors.deepBlue,
                          border: `1px solid ${Colors.lightGray}`
                        }}
                      >
                        <Printer size={18} />
                        Print
                      </button>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  {generatedReport.summary && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <StatCard
                        title="Total Cases"
                        value={generatedReport.summary.totalCases}
                        icon={<FolderOpen size={20} />}
                        color={Colors.deepTeal}
                      />
                      <StatCard
                        title="Civil Cases"
                        value={generatedReport.summary.civilCases}
                        icon={<Scale size={20} />}
                        color={Colors.skyTeal}
                      />
                      <StatCard
                        title="Criminal Cases"
                        value={generatedReport.summary.criminalCases}
                        icon={<AlertCircle size={20} />}
                        color={Colors.lightTeal}
                      />
                      <StatCard
                        title="Clearance Rate"
                        value={generatedReport.summary.clearanceRate}
                        icon={<TrendingUp size={20} />}
                        color="#10B981"
                      />
                    </div>
                  )}

                  {/* Additional Stats */}
                  {generatedReport.summary && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm font-medium mb-1" style={{ color: Colors.smokyGray }}>
                          Completed Cases
                        </div>
                        <div className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                          {generatedReport.summary.completedCases}
                          <span className="text-lg font-normal ml-2" style={{ color: '#10B981' }}>
                            ✓
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm font-medium mb-1" style={{ color: Colors.smokyGray }}>
                          Pending Cases
                        </div>
                        <div className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                          {generatedReport.summary.pendingCases}
                          <span className="text-lg font-normal ml-2" style={{ color: Colors.red }}>
                            ⚠️
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm font-medium mb-1" style={{ color: Colors.smokyGray }}>
                          Avg. Disposition Time
                        </div>
                        <div className="text-2xl font-bold" style={{ color: Colors.deepBlue }}>
                          {generatedReport.summary.avgDispositionTime}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Monthly Breakdown */}
                {generatedReport.casesByMonth && (
                  <div className="bg-white rounded-xl border p-6"
                    style={{ borderColor: Colors.lightGray }}>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2"
                      style={{ color: Colors.deepBlue }}>
                      <BarChart3 size={20} />
                      Monthly Case Distribution
                    </h3>
                    <div className="space-y-4">
                      {generatedReport.casesByMonth.map((monthData, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium" style={{ color: Colors.deepBlue }}>
                              {monthData.month} 2024
                            </span>
                            <span className="font-bold" style={{ color: Colors.deepTeal }}>
                              {monthData.total} cases
                            </span>
                          </div>
                          <div className="flex h-6 rounded-lg overflow-hidden">
                            <div 
                              className="h-full transition-all duration-500"
                              style={{ 
                                width: `${(monthData.civil / monthData.total) * 100}%`,
                                backgroundColor: Colors.deepTeal 
                              }}
                              title={`Civil: ${monthData.civil}`}
                            ></div>
                            <div 
                              className="h-full transition-all duration-500"
                              style={{ 
                                width: `${(monthData.criminal / monthData.total) * 100}%`,
                                backgroundColor: Colors.skyTeal 
                              }}
                              title={`Criminal: ${monthData.criminal}`}
                            ></div>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span style={{ color: Colors.deepTeal }}>
                              Civil: {monthData.civil}
                            </span>
                            <span style={{ color: Colors.skyTeal }}>
                              Criminal: {monthData.criminal}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Top Judges */}
                {generatedReport.topJudges && (
                  <div className="bg-white rounded-xl border p-6"
                    style={{ borderColor: Colors.lightGray }}>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2"
                      style={{ color: Colors.deepBlue }}>
                      <Users size={20} />
                      Top Performing Judges
                    </h3>
                    <div className="space-y-4">
                      {generatedReport.topJudges.map((judge, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg border"
                          style={{ borderColor: Colors.lightGray }}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: Colors.lightTealShade }}>
                              <User size={20} style={{ color: Colors.deepTeal }} />
                            </div>
                            <div>
                              <div className="font-bold" style={{ color: Colors.deepBlue }}>
                                {judge.name}
                              </div>
                              <div className="text-sm" style={{ color: Colors.smokyGray }}>
                                {judge.cases} cases handled
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg" style={{ color: '#10B981' }}>
                              {judge.clearance}
                            </div>
                            <div className="text-sm" style={{ color: Colors.smokyGray }}>
                              Clearance Rate
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Performance Table */}
                {generatedReport.judges && (
                  <div className="bg-white rounded-xl border p-6 overflow-x-auto"
                    style={{ borderColor: Colors.lightGray }}>
                    <h3 className="text-xl font-bold mb-4" style={{ color: Colors.deepBlue }}>
                      Judicial Performance Details
                    </h3>
                    <table className="w-full">
                      <thead>
                        <tr className="border-b" style={{ borderColor: Colors.lightGray }}>
                          <th className="text-left py-3 px-4 font-medium" style={{ color: Colors.deepBlue }}>
                            Judge
                          </th>
                          <th className="text-left py-3 px-4 font-medium" style={{ color: Colors.deepBlue }}>
                            Total Cases
                          </th>
                          <th className="text-left py-3 px-4 font-medium" style={{ color: Colors.deepBlue }}>
                            Completed
                          </th>
                          <th className="text-left py-3 px-4 font-medium" style={{ color: Colors.deepBlue }}>
                            Pending
                          </th>
                          <th className="text-left py-3 px-4 font-medium" style={{ color: Colors.deepBlue }}>
                            Avg. Time
                          </th>
                          <th className="text-left py-3 px-4 font-medium" style={{ color: Colors.deepBlue }}>
                            Efficiency
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {generatedReport.judges.map((judge, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50" 
                            style={{ borderColor: Colors.lightGray }}>
                            <td className="py-3 px-4">
                              <div className="font-medium" style={{ color: Colors.deepBlue }}>
                                {judge.name}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold" style={{ color: Colors.deepTeal }}>
                                {judge.totalCases}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <CheckCircle size={16} style={{ color: '#10B981' }} />
                                <span style={{ color: Colors.deepBlue }}>{judge.completed}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <AlertCircle size={16} style={{ color: Colors.red }} />
                                <span style={{ color: Colors.deepBlue }}>{judge.pending}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4" style={{ color: Colors.smokyGray }}>
                              {judge.avgTime}
                            </td>
                            <td className="py-3 px-4">
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                                style={{ 
                                  backgroundColor: judge.efficiency > '85%' ? 
                                    '#D1FAE5' : '#FEF3C7',
                                  color: judge.efficiency > '85%' ? 
                                    '#065F46' : '#92400E'
                                }}>
                                <TrendingUp size={14} />
                                {judge.efficiency}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Report Actions */}
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-3 rounded-lg font-medium flex items-center gap-2"
                    style={{
                      backgroundColor: Colors.deepTeal,
                      color: Colors.white
                    }}>
                    <Mail size={18} />
                    Email Report
                  </button>
                  <button className="px-6 py-3 rounded-lg font-medium flex items-center gap-2"
                    style={{
                      backgroundColor: Colors.backgroundColor,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.lightGray}`
                    }}>
                    <Share2 size={18} />
                    Share Report
                  </button>
                  <button className="px-6 py-3 rounded-lg font-medium flex items-center gap-2"
                    style={{
                      backgroundColor: Colors.backgroundColor,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.lightGray}`
                    }}>
                    <FilePieChart size={18} />
                    Create Dashboard
                  </button>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white rounded-xl border p-8 md:p-12 text-center"
                style={{ borderColor: Colors.lightGray }}>
                <div className="max-w-md mx-auto">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: Colors.backgroundColor }}>
                    <FileBarChart size={32} style={{ color: Colors.lightGray }} />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                    Generate Your First Report
                  </h3>
                  
                  <p className="mb-6" style={{ color: Colors.smokyGray }}>
                    Select report type, configure filters, and generate comprehensive 
                    judicial reports for analysis and decision making.
                  </p>
                  
                  <div className="text-sm text-left space-y-3 bg-gray-50 p-4 rounded-lg mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: Colors.deepTeal, color: Colors.white }}>
                        1
                      </div>
                      <span style={{ color: Colors.deepBlue }}>
                        Select report type from left panel
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: Colors.deepTeal, color: Colors.white }}>
                        2
                      </div>
                      <span style={{ color: Colors.deepBlue }}>
                        Configure date range and filters
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: Colors.deepTeal, color: Colors.white }}>
                        3
                      </div>
                      <span style={{ color: Colors.deepBlue }}>
                        Click "Generate Report" to create
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Report History Section */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4" style={{ color: Colors.deepBlue }}>
            Recent Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Q3 2024 Case Summary', date: 'Sep 30, 2024', type: 'Case Summary' },
              { title: 'Monthly Performance Review', date: 'Nov 15, 2024', type: 'Performance' },
              { title: 'Backlog Analysis Report', date: 'Oct 31, 2024', type: 'Backlog' }
            ].map((report, index) => (
              <div key={index} className="bg-white rounded-xl border p-4 hover:shadow-sm transition-shadow"
                style={{ borderColor: Colors.lightGray }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold mb-1" style={{ color: Colors.deepBlue }}>
                      {report.title}
                    </h4>
                    <div className="text-sm" style={{ color: Colors.smokyGray }}>
                      {report.type} • {report.date}
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-gray-50"
                    style={{ color: Colors.deepTeal }}>
                    <Eye size={18} />
                  </button>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: Colors.backgroundColor,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.lightGray}`
                    }}>
                    <Download size={14} />
                    Download
                  </button>
                  <button className="flex-1 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: Colors.backgroundColor,
                      color: Colors.deepBlue,
                      border: `1px solid ${Colors.lightGray}`
                    }}>
                    <Printer size={14} />
                    Print
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateReport;