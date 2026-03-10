import React, { useState, useEffect } from 'react';
import { 
  Gavel, 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Shield,
  BookOpen,
  Users,
  FileCheck,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Award,
  Target,
  Zap,
  UserPlus,
  Activity,
  Eye,
  Edit,
  FolderPlus,
  Bell,
  Download,
  Filter
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';

const JudgeOverview = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('6M');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Professional stats cards
  const judgeStats = [
    { 
      title: "Total Cases Assigned", 
      value: "142", 
      icon: <Gavel className="h-7 w-7" />,
      change: "+8 this month",
      color: "text-blue-600",
      gradient: "from-blue-500 to-blue-600",
      trend: 12.5
    },
    { 
      title: "New Cases This Week", 
      value: "12", 
      icon: <FolderPlus className="h-7 w-7" />,
      change: "+3 from last week",
      color: "text-emerald-600",
      gradient: "from-emerald-500 to-emerald-600",
      trend: 8.3
    },
    { 
      title: "Avg. Resolution Time", 
      value: "42", 
      icon: <Clock className="h-7 w-7" />,
      change: "days (↓ 5.2)",
      color: "text-indigo-600",
      gradient: "from-indigo-500 to-indigo-600",
      trend: -5.2
    },
    { 
      title: "Active Hearings", 
      value: "15", 
      icon: <Calendar className="h-7 w-7" />,
      change: "8 scheduled today",
      color: "text-purple-600",
      gradient: "from-purple-500 to-purple-600",
      trend: 4
    },
    { 
      title: "Appeal Rate", 
      value: "8.2%", 
      icon: <Shield className="h-7 w-7" />,
      change: "Below 10% target",
      color: "text-green-600",
      gradient: "from-green-500 to-green-600",
      trend: -1.8
    },
    { 
      title: "Recent Activity", 
      value: "47", 
      icon: <Activity className="h-7 w-7" />,
      change: "actions this week",
      color: "text-amber-600",
      gradient: "from-amber-500 to-amber-600",
      trend: 15
    }
  ];

  // NEW: Recent Assigned Cases
  const newAssignedCases = [
    { 
      id: "CR-2024-045",
      title: "State vs. John Doe",
      type: "Criminal",
      subType: "Fraud Case",
      assignedDate: "Today, 09:30 AM",
      priority: "High",
      complexity: "Complex",
      duration: "Expected: 6 months",
      plaintiff: "Public Prosecutor",
      defendant: "John Doe",
      status: "New",
      evidence: "Digital evidence pending"
    },
    { 
      id: "CV-2024-087",
      title: "Smith Enterprises vs. Johnson Corp",
      type: "Civil",
      subType: "Contract Breach",
      assignedDate: "Yesterday, 2:00 PM",
      priority: "Medium",
      complexity: "Moderate",
      duration: "Expected: 4 months",
      plaintiff: "Smith Enterprises",
      defendant: "Johnson Corporation",
      status: "Document Review",
      evidence: "All documents submitted"
    },
    { 
      id: "FL-2024-032",
      title: "In re: Marriage of Davis",
      type: "Family Law",
      subType: "Divorce Settlement",
      assignedDate: "2 days ago",
      priority: "High",
      complexity: "Sensitive",
      duration: "Expected: 3 months",
      plaintiff: "Sarah Davis",
      defendant: "Michael Davis",
      status: "Mediation Phase",
      evidence: "Financial docs pending"
    },
    { 
      id: "PR-2024-021",
      title: "Land Boundary Dispute",
      type: "Property",
      subType: "Real Estate",
      assignedDate: "3 days ago",
      priority: "Low",
      complexity: "Simple",
      duration: "Expected: 2 months",
      plaintiff: "Abraham Tekle",
      defendant: "Kebede Mengesha",
      status: "Survey Required",
      evidence: "Survey report awaited"
    }
  ];

  // NEW: Recent Activity Log
  const recentActivityLog = [
    {
      id: 1,
      action: "Case Assigned",
      caseId: "CR-2024-045",
      description: "New fraud case assigned by Chief Judge",
      timestamp: "10 minutes ago",
      icon: <UserPlus className="h-4 w-4" />,
      color: "bg-blue-100 text-blue-600",
      user: "System",
      details: "Digital evidence review required"
    },
    {
      id: 2,
      action: "Judgment Delivered",
      caseId: "CV-2024-041",
      description: "Final judgment delivered in contract dispute",
      timestamp: "2 hours ago",
      icon: <FileCheck className="h-4 w-4" />,
      color: "bg-green-100 text-green-600",
      user: "Your Honor",
      details: "Case closed, parties notified"
    },
    {
      id: 3,
      action: "Evidence Reviewed",
      caseId: "FL-2024-019",
      description: "Financial documents reviewed and admitted",
      timestamp: "Yesterday, 3:45 PM",
      icon: <Eye className="h-4 w-4" />,
      color: "bg-purple-100 text-purple-600",
      user: "Your Honor",
      details: "34 documents reviewed"
    },
    {
      id: 4,
      action: "Hearing Scheduled",
      caseId: "CR-2024-028",
      description: "Preliminary hearing scheduled for next week",
      timestamp: "2 days ago",
      icon: <Calendar className="h-4 w-4" />,
      color: "bg-amber-100 text-amber-600",
      user: "Court Clerk",
      details: "Witness list submitted"
    },
    {
      id: 5,
      action: "Judgment Drafted",
      caseId: "PR-2024-015",
      description: "Initial judgment drafted for property case",
      timestamp: "3 days ago",
      icon: <Edit className="h-4 w-4" />,
      color: "bg-indigo-100 text-indigo-600",
      user: "Your Honor",
      details: "Awaiting final review"
    },
    {
      id: 6,
      action: "Case Reassigned",
      caseId: "CV-2024-035",
      description: "Case reassigned due to conflict of interest",
      timestamp: "4 days ago",
      icon: <Users className="h-4 w-4" />,
      color: "bg-red-100 text-red-600",
      user: "Chief Judge",
      details: "Transferred to Judge Mohamed"
    }
  ];

  // Advanced Chart Data
  const caseAssignmentTrend = [
    { month: 'Jan', assigned: 18, resolved: 15, backlog: 3 },
    { month: 'Feb', assigned: 22, resolved: 18, backlog: 4 },
    { month: 'Mar', assigned: 25, resolved: 21, backlog: 4 },
    { month: 'Apr', assigned: 20, resolved: 17, backlog: 3 },
    { month: 'May', assigned: 28, resolved: 24, backlog: 4 },
    { month: 'Jun', assigned: 24, resolved: 22, backlog: 2 },
    { month: 'Jul', assigned: 26, resolved: 23, backlog: 3 },
    { month: 'Aug', assigned: 30, resolved: 27, backlog: 3 }
  ];

  const caseTypeDistribution = [
    { name: 'Criminal', value: 38, color: '#EF4444' },
    { name: 'Civil', value: 28, color: '#3B82F6' },
    { name: 'Family Law', value: 22, color: '#10B981' },
    { name: 'Property', value: 18, color: '#F59E0B' },
    { name: 'Commercial', value: 14, color: '#8B5CF6' }
  ];

  const activityTimeline = [
    { day: 'Mon', cases: 8, hearings: 3, judgments: 2 },
    { day: 'Tue', cases: 12, hearings: 4, judgments: 3 },
    { day: 'Wed', cases: 10, hearings: 5, judgments: 1 },
    { day: 'Thu', cases: 14, hearings: 6, judgments: 4 },
    { day: 'Fri', cases: 9, hearings: 4, judgments: 2 },
    { day: 'Sat', cases: 3, hearings: 1, judgments: 0 },
    { day: 'Sun', cases: 1, hearings: 0, judgments: 0 }
  ];

  const judgePerformanceMetrics = [
    { subject: 'Case Assignment', score: 92, fullMark: 100 },
    { subject: 'Judgment Quality', score: 94, fullMark: 100 },
    { subject: 'Timeliness', score: 88, fullMark: 100 },
    { subject: 'Legal Analysis', score: 96, fullMark: 100 },
    { subject: 'Court Management', score: 91, fullMark: 100 },
    { subject: 'Stakeholder Sat.', score: 89, fullMark: 100 }
  ];

  // Today's Professional Schedule
  const professionalSchedule = [
    { 
      time: "09:00", 
      title: "Criminal Hearing", 
      case: "CR-2024-015", 
      duration: "2h", 
      priority: "High",
      location: "Courtroom 3",
      type: "Witness Testimony"
    },
    { 
      time: "11:30", 
      title: "New Case Assignment", 
      case: "CV-2024-087", 
      duration: "1h", 
      priority: "Medium",
      location: "Chambers",
      type: "Initial Review"
    },
    { 
      time: "14:00", 
      title: "Judgment Delivery", 
      case: "FL-2024-019", 
      duration: "1h", 
      priority: "High",
      location: "Courtroom 1",
      type: "Final Judgment"
    }
  ];

  const pendingJudgments = [
    { case: "CR-2024-008", days: 2, complexity: "High", type: "Murder Trial", deadline: "Tomorrow" },
    { case: "CV-2024-032", days: 5, complexity: "Medium", type: "Contract Dispute", deadline: "3 days" }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading Judicial Dashboard...</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-bold text-gray-800 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-gray-600">{entry.name}</span>
              </div>
              <span className="font-bold ml-4">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      {/* Professional Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div className="mb-6 lg:mb-0">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-2xl shadow-lg">
                <Gavel className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Judicial Dashboard</h1>
                <p className="text-gray-600 mt-1">Hon. Judge Solomon A. • Sheka Zone 1st Instant Court</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-lg font-medium">
                Court ID: JUDGE_014
              </span>
              <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-sm rounded-lg font-medium">
                8 Years Experience
              </span>
              <span className="px-3 py-1.5 bg-purple-50 text-purple-700 text-sm rounded-lg font-medium">
                Criminal & Civil Law
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              {['1M', '3M', '6M', '1Y'].map((period) => (
                <button
                  key={period}
                  onClick={() => setTimeRange(period)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    timeRange === period
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
            <button className="flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg">
              <Download className="h-4 w-4 mr-2" />
              <span className="font-medium">Export Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Professional Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {judgeStats.map((stat, index) => (
          <div key={index} className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} inline-block mb-4 shadow-md`}>
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium mb-2">{stat.title}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                <div className="flex items-center mt-3">
                  <span className={`text-sm font-medium px-3 py-1.5 rounded-full ${
                    stat.trend > 0 
                      ? 'bg-green-50 text-green-700' 
                      : 'bg-blue-50 text-blue-700'
                  }`}>
                    {stat.trend > 0 ? '↑' : '↓'} {Math.abs(stat.trend)}% • {stat.change}
                  </span>
                </div>
              </div>
              <div className="relative">
                <div className="w-20 h-20">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[{value: 75}, {value: 25}]}
                        cx="50%"
                        cy="50%"
                        innerRadius={25}
                        outerRadius={35}
                        paddingAngle={0}
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                      >
                        <Cell fill="currentColor" className="text-blue-500" />
                        <Cell fill="currentColor" className="text-gray-200" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-700">75%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NEW: New Assigned Cases & Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* New Assigned Cases */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <FolderPlus className="h-6 w-6 text-emerald-600 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Newly Assigned Cases</h2>
                <p className="text-gray-500 text-sm">Recent case assignments requiring attention</p>
              </div>
            </div>
            <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg font-medium">
              4 New Cases
            </span>
          </div>
          <div className="space-y-4">
            {newAssignedCases.map((caseItem, index) => (
              <div key={index} className="group p-4 border border-gray-200 rounded-xl hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          caseItem.type === 'Criminal' ? 'bg-red-100 text-red-800' :
                          caseItem.type === 'Civil' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {caseItem.type}
                        </span>
                        <span className="text-sm text-gray-500">{caseItem.subType}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        caseItem.priority === 'High' ? 'bg-red-100 text-red-800' :
                        caseItem.priority === 'Medium' ? 'bg-amber-100 text-amber-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {caseItem.priority} Priority
                      </span>
                    </div>
                    <div className="mt-3">
                      <h3 className="font-bold text-lg text-gray-800">{caseItem.id}</h3>
                      <p className="text-gray-600 mt-1">{caseItem.title}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="text-sm">
                        <span className="text-gray-500">Plaintiff:</span>
                        <span className="font-medium ml-2">{caseItem.plaintiff}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-500">Defendant:</span>
                        <span className="font-medium ml-2">{caseItem.defendant}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-500">Complexity:</span>
                        <span className="font-medium ml-2">{caseItem.complexity}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-500">Status:</span>
                        <span className="font-medium ml-2">{caseItem.status}</span>
                      </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-500">
                      <span className="font-medium">Assigned: </span>
                      {caseItem.assignedDate} • {caseItem.duration}
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                      <span className="font-medium">Evidence Status: </span>
                      {caseItem.evidence}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-100">
                  <button className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                    <Eye className="h-4 w-4 inline mr-2" />
                    Review Case
                  </button>
                  <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all">
                    <BookOpen className="h-4 w-4 inline mr-2" />
                    Start Analysis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Activity className="h-6 w-6 text-purple-600 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Recent Activity Log</h2>
                <p className="text-gray-500 text-sm">Latest judicial actions and updates</p>
              </div>
            </div>
            <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium">
              47 Actions
            </span>
          </div>
          <div className="space-y-4">
            {recentActivityLog.map((activity) => (
              <div key={activity.id} className="group p-4 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50/30 transition-all">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${activity.color}`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-gray-800">{activity.action}</span>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm font-medium text-gray-700">{activity.caseId}</span>
                        </div>
                        <p className="text-gray-600 mt-1">{activity.description}</p>
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                          <span>By: {activity.user}</span>
                          <span className="mx-2">•</span>
                          <span>{activity.details}</span>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500 whitespace-nowrap">{activity.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Showing 6 of 47 recent activities</span>
              <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                View All Activity →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Case Assignment Trend */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <LineChartIcon className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Case Assignment Trend</h2>
                <p className="text-gray-500 text-sm">Monthly case inflow vs resolution</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                <span className="text-sm text-gray-600">Assigned</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
                <span className="text-sm text-gray-600">Resolved</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={caseAssignmentTrend}>
                <defs>
                  <linearGradient id="colorAssigned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="assigned" 
                  stroke="#3B82F6" 
                  fill="url(#colorAssigned)" 
                  strokeWidth={3}
                  name="Cases Assigned"
                />
                <Area 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="#10B981" 
                  fill="url(#colorResolved)" 
                  strokeWidth={3}
                  name="Cases Resolved"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Timeline */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <BarChart3 className="h-6 w-6 text-amber-600 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Weekly Activity Breakdown</h2>
                <p className="text-gray-500 text-sm">Daily judicial activities</p>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="cases" 
                  name="New Cases" 
                  fill="#3B82F6" 
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="hearings" 
                  name="Hearings" 
                  fill="#10B981" 
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="judgments" 
                  name="Judgments" 
                  fill="#8B5CF6" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section - Schedule & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Calendar className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Today's Schedule</h2>
                <p className="text-gray-500 text-sm">August 12, 2016</p>
              </div>
            </div>
            <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium">
              3 Sessions
            </span>
          </div>
          <div className="space-y-4">
            {professionalSchedule.map((item, index) => (
              <div key={index} className="group p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg">
                      <span className="font-bold text-lg">{item.time}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{item.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">Case: {item.case}</p>
                      <div className="flex items-center space-x-3 mt-2">
                        <span className="text-sm text-gray-500">{item.type}</span>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-sm text-gray-500">{item.location}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.priority === 'High' ? 'bg-red-100 text-red-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {item.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Radar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center mb-6">
            <Target className="h-6 w-6 text-indigo-600 mr-3" />
            <div>
              <h2 className="text-xl font-bold text-gray-800">Performance Metrics</h2>
              <p className="text-gray-500 text-sm">Judicial competency analysis</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={judgePerformanceMetrics}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#6B7280', fontSize: 11 }}
                />
                <PolarRadiusAxis 
                  angle={30} 
                  domain={[0, 100]}
                  tick={{ fill: '#6B7280', fontSize: 10 }}
                />
                <Radar
                  name="Your Performance"
                  dataKey="score"
                  stroke="#6366F1"
                  fill="#6366F1"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Judgments */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <AlertCircle className="h-6 w-6 text-amber-600 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Pending Judgments</h2>
                <p className="text-gray-500 text-sm">Require immediate attention</p>
              </div>
            </div>
            <span className="px-4 py-2 bg-amber-50 text-amber-700 rounded-lg font-medium">
              2 Urgent
            </span>
          </div>
          <div className="space-y-4">
            {pendingJudgments.map((item, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-xl hover:border-amber-300 transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-lg text-gray-800">{item.case}</div>
                    <div className="text-sm text-gray-600 mt-1">{item.type}</div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.complexity === 'High' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.complexity}
                    </span>
                    <div className="mt-2">
                      <span className="text-sm font-medium text-amber-600">Due: {item.deadline}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Pending for {item.days} days</span>
                  </div>
                  <button className="px-4 py-2 bg-amber-50 text-amber-700 rounded-lg text-sm font-medium hover:bg-amber-100 transition-colors">
                    Draft Judgment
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

export default JudgeOverview;