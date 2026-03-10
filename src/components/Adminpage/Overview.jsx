import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, Sector } from 'recharts';
import { Gavel, Scale, FileText, Users, CalendarDays, CheckCircle2, ChevronDown, ChevronUp, Clock, Layers, BarChart3, PieChart as PieIcon, Activity, UserCheck } from 'lucide-react';

// A professional color palette for a legal/corporate dashboard.
// I'm using these colors consistently across the charts.
const legalColors = {
  deepBlue: '#0d47a1',   // A strong, authoritative blue for primary elements.
  mediumBlue: '#1976d2',  // A slightly lighter blue for secondary elements.
  lightBlue: '#42a5f5',   // An accent blue.
  successGreen: '#2e7d32',// For 'Resolved' or 'Completed' statuses.
  warningOrange: '#f57c00',// For 'Pending' or 'In-progress'.
  infoGray: '#616161',    // A neutral gray for general info.
  accentTeal: '#00796b',   // A professional teal for another accent.
};

// --- MOCK DATA FOR LEGAL CASE MANAGEMENT ---

// Data for users by their role in the system.
const userRolesData = [
  { name: "Judge", count: 12, fill: legalColors.deepBlue },
  { name: "Lawyer", count: 75, fill: legalColors.mediumBlue },
  { name: "Law Officer", count: 25, fill: legalColors.accentTeal },
  { name: "Client", count: 250, fill: legalColors.lightBlue },
  { name: "Admin", count: 5, fill: legalColors.infoGray },
];

// Data for the current status of all cases in the system.
const caseStatusData = [
  { name: 'Resolved', value: 350, fill: legalColors.successGreen },
  { name: 'In Trial', value: 120, fill: legalColors.warningOrange },
  { name: 'Pending', value: 210, fill: legalColors.lightBlue },
  { name: 'Appealed', value: 45, fill: legalColors.deepBlue },
];

// Data for case filings over the last 6 months.
const monthlyCaseData = ((months = 6) => {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = new Date().getMonth();
  return Array.from({ length: months }, (_, i) => {
    const monthIndex = (currentMonth - months + 1 + i + 12) % 12;
    return {
      name: monthNames[monthIndex],
      newCases: Math.floor(Math.random() * 80) + 20,
      closedCases: Math.floor(Math.random() * 70) + 15,
    };
  });
})();

// Data for cases categorized by type.
const caseTypesData = [
    { name: 'Civil', count: 280, fill: legalColors.mediumBlue },
    { name: 'Criminal', count: 150, fill: legalColors.deepBlue },
    { name: 'Family Law', count: 180, fill: legalColors.accentTeal },
    { name: 'Corporate', count: 95, fill: legalColors.lightBlue },
    { name: 'Property', count: 115, fill: legalColors.infoGray },
];


// --- REUSABLE COMPONENTS ---

// Reusable Card Component for wrapping charts and content.
const Card = ({ title, icon, children, className = "" }) => {
  const IconComponent = icon || Layers;
  return (
    <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}>
      <div className="flex items-center text-gray-700 dark:text-gray-300 mb-4">
        <IconComponent size={24} className="mr-3 text-blue-800 dark:text-blue-400" />
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <div className="h-72 md:h-80">
        {children}
      </div>
    </div>
  );
};

// Reusable Line Chart Card
const LineChartCard = ({ title, data, xKey, yKeys, colors, icon }) => {
  return (
    <Card title={title} icon={icon}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
          <XAxis dataKey={xKey} tick={{ fill: '#6b7280' }} />
          <YAxis tick={{ fill: '#6b7280' }} />
          <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }} />
          <Legend />
          {yKeys.map((keyItem, index) => (
            <Line key={keyItem.key} type="monotone" dataKey={keyItem.key} name={keyItem.name} stroke={colors[index % colors.length]} strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

// Reusable Bar Chart Card - NOW WITH VERTICAL BARS
const BarChartCard = ({ title, data, xKey, yKey, barName, icon }) => {
  return (
    <Card title={title} icon={icon}>
      <ResponsiveContainer width="100%" height="100%">
        {/* Removed layout="vertical" to make bars vertical (the default) */}
        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
            {/* XAxis is now the category axis */}
            <XAxis dataKey={xKey} tick={{ fill: '#6b7280' }} />
            {/* YAxis is now the numerical value axis */}
            <YAxis tick={{ fill: '#6b7280' }} />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }} />
            <Legend />
            {/* Updated radius for vertical bars (rounds top corners) */}
            <Bar dataKey={yKey} name={barName} radius={[4, 4, 0, 0]}>
                {data.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
            </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

// Reusable Pie Chart Card
const PieChartCard = ({ title, data, dataKey, nameKey, icon }) => {
  return (
    <Card title={title} icon={icon}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }} />
          <Legend layout="horizontal" verticalAlign="bottom" align="center" />
          <Pie data={data} cx="50%" cy="50%" labelLine={false} innerRadius="50%" outerRadius="80%" fill="#8884d8" paddingAngle={5} dataKey={dataKey} nameKey={nameKey} >
            {data.map((entry) => (
              <Cell key={`cell-${entry.name}`} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};

// KPI Card Component
const KpiCard = ({ title, value, icon, trend, trendDirection, unit = "", colorClass = "text-blue-500" }) => {
  const IconComponent = icon || Layers;
  const TrendIcon = trendDirection === 'up' ? ChevronUp : ChevronDown;
  const trendColor = trendDirection === 'up' ? 'text-green-500' : 'text-red-500';

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center text-gray-500 dark:text-gray-400 mb-2">
        <IconComponent size={18} className="mr-2" />
        <h4 className="text-sm font-medium">{title}</h4>
      </div>
      <div className={`text-3xl font-bold ${colorClass} mb-1`}>
        {value}
        <span className="text-lg font-normal ml-1">{unit}</span>
      </div>
      {trend && (
        <div className={`flex items-center text-xs ${trendColor}`}>
          <TrendIcon size={16} className="mr-1" />
          <span>{trend} vs last period</span>
        </div>
      )}
    </div>
  );
};


// --- MAIN APP COMPONENT ---
 function Overview() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('darkMode') === 'true' || (!('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(prevMode => {
      if (!prevMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('darkMode', 'true');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('darkMode', 'false');
      }
      return !prevMode;
    });
  };

  const lineChartColors = [legalColors.mediumBlue, legalColors.successGreen];

  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-6 md:p-8 transition-colors duration-300 font-inter`}>
      <header className="mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-800 dark:text-blue-400">Admin Dashboard: Case Management</h1>
          <button onClick={toggleDarkMode} className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors" aria-label="Toggle dark mode">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <section className="mb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiCard title="Total Active Cases" value="725" icon={Gavel} trend="3.1%" trendDirection="up" colorClass="text-blue-800 dark:text-blue-400" />
          <KpiCard title="Total Users" value="347" icon={Users} trend="12 new" trendDirection="up" colorClass="text-teal-700 dark:text-teal-400" />
          <KpiCard title="Cases Resolved (Month)" value="89" icon={CheckCircle2} trend="5.2%" trendDirection="down" colorClass="text-green-700 dark:text-green-400" />
          <KpiCard title="Avg. Case Duration" value="92" unit="days" icon={Clock} trend="4 days" trendDirection="up" colorClass="text-orange-600 dark:text-orange-400" />
        </div>
      </section>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChartCard
            title="Users by Role"
            data={userRolesData}
            xKey="name"
            yKey="count"
            barName="User Count"
            icon={UserCheck}
        />
        <PieChartCard
            title="Case Status Distribution"
            data={caseStatusData}
            dataKey="value"
            nameKey="name"
            icon={PieIcon}
        />
        <LineChartCard
            title="Monthly Case Filings"
            data={monthlyCaseData}
            xKey="name"
            yKeys={[
                { key: 'newCases', name: 'New Cases' },
                { key: 'closedCases', name: 'Closed Cases' },
            ]}
            colors={lineChartColors}
            icon={CalendarDays}
        />
        <BarChartCard
            title="Cases by Type"
            data={caseTypesData}
            xKey="name"
            yKey="count"
            barName="Case Count"
            icon={Scale}
        />
      </main>
    </div>
  );
}

export default Overview;
