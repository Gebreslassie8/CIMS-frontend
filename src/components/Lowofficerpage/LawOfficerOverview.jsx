import React, { useState, useEffect, useCallback } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, Sector
} from 'recharts';
import {
  AlertTriangle, BarChart3, CheckCircle2, ChevronDown, ChevronUp, Clock,
  TrendingUp, ListChecks, PieChart as PieIcon, Activity, Layers, Sun, Moon, ShieldAlert,
  FileText, // Added for court context
  Gavel,    // Added for court context
  BookOpen  // Added for court context
} from 'lucide-react';

// --- Constants for Theming and Configuration ---
const THEME_COLORS = {
  lineChart: ['#3b82f6', '#10b981', '#ef4444'], // blue, green, red
  areaChart: ['#8b5cf6', '#ec4899'],          // violet, pink
  tooltip: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderColor: '#cbd5e1',
    textPrimary: '#1f2937',
    labelFontWeight: 'bold',
  },
  darkTooltip: {
    backgroundColor: 'rgba(31, 41, 55, 0.95)', // gray-800
    borderColor: '#4b5563', // gray-600
    textPrimary: '#f3f4f6', // gray-100
    labelFontWeight: 'bold',
  },
  axisTickFill: '#6b7280', // gray-500
  darkAxisTickFill: '#9ca3af', // gray-400
};

// Updated KPI_CONFIG for Court Information Management System
const KPI_CONFIG = {
  totalCasesFiled: { icon: FileText, colorClass: "text-blue-500 dark:text-blue-400" },
  casesClosed: { icon: CheckCircle2, colorClass: "text-green-500 dark:text-green-400" },
  avgCaseDuration: { icon: Clock, colorClass: "text-yellow-500 dark:text-yellow-400" },
  pendingUrgentCases: { icon: Gavel, colorClass: "text-red-500 dark:text-red-400" },
};

// --- Mock Data Generation (Simulates API Response for Court System) ---
/**
 * Generates mock monthly case data.
 * @param {number} months - Number of past months to generate data for.
 * @returns {Array<Object>} Array of monthly case data objects.
 */
const generateMonthlyCaseData = (months = 6) => {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = new Date().getMonth();
  return Array.from({ length: months }, (_, i) => {
    const monthIndex = (currentMonth - months + 1 + i + 12) % 12;
    return {
      name: monthNames[monthIndex],
      casesFiled: Math.floor(Math.random() * 150) + 30, // Adjusted numbers for case context
      casesClosed: Math.floor(Math.random() * 120) + 20,
      pendingCases: Math.floor(Math.random() * 80) + 10,
    };
  });
};

// Updated MOCK_DATA for Court Information Management System
const MOCK_DATA = {
  caseTypes: [
    { name: 'Civil Cases', value: 350, fill: '#8884d8' },
    { name: 'Criminal Cases', value: 280, fill: '#82ca9d' },
    { name: 'Family Law', value: 180, fill: '#ffc658' },
    { name: 'Appeals', value: 90, fill: '#ff8042' },
    { name: 'Traffic Violations', value: 450, fill: '#00C49F' },
    { name: 'Bankruptcy', value: 120, fill: '#FFBB28' },
  ],
  caseStatus: [
    { name: 'Newly Filed', value: 75, fill: '#FF6B6B' },
    { name: 'Discovery', value: 120, fill: '#FFD166' },
    { name: 'In Trial', value: 40, fill: '#4BC0C0' },
    { name: 'Awaiting Judgment', value: 30, fill: '#9966FF' },
    { name: 'Closed', value: 300, fill: '#06D6A0' },
    { name: 'Appealed', value: 25, fill: '#118AB2' },
  ],
  casePriority: [ // Renamed from severityData
    { name: 'Urgent', count: 30, fill: '#EF4444' },       // e.g., Habeas Corpus, Emergency Injunctions
    { name: 'High', count: 60, fill: '#F97316' },         // e.g., Major felonies, Complex civil
    { name: 'Standard', count: 250, fill: '#EAB308' },   // e.g., Most civil/criminal cases
    { name: 'Low', count: 150, fill: '#22C55E' },         // e.g., Minor infractions, Simple disputes
  ],
  kpi: {
    totalCasesFiled: { value: "588", trend: "3.1%", trendDirection: "up" },
    casesClosed: { value: "490", trend: "1.5%", trendDirection: "up" },
    avgCaseDuration: { value: "92", unit: "days", trend: "5 days", trendDirection: "down" },
    pendingUrgentCases: { value: "18", trend: "2", trendDirection: "up" },
  }
};

// --- Reusable Components (Structure remains largely the same) ---

/**
 * @typedef {Object} CardProps
 * @property {string} title - The title of the card.
 * @property {React.ElementType} [icon=Layers] - Icon component for the card header.
 * @property {React.ReactNode} children - Content of the card.
 * @property {string} [className=""] - Additional CSS classes for the card.
 */
const Card = ({ title, icon, children, className = "" }) => {
  const IconComponent = icon || Layers;
  return (
    <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}>
      <div className="flex items-center text-gray-700 dark:text-gray-300 mb-4">
        <IconComponent size={24} className="mr-3 text-blue-500 dark:text-blue-400" />
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <div className="h-72 md:h-80">
        {children}
      </div>
    </div>
  );
};

/**
 * @typedef {Object} ChartKeyItem
 * @property {string} key - The data key for the line/area.
 * @property {string} name - The display name for the legend.
 */

/**
 * @typedef {Object} LineChartCardProps
 * @property {string} title - Chart title.
 * @property {Array<Object>} data - Data for the chart.
 * @property {string} xKey - Data key for X-axis.
 * @property {Array<ChartKeyItem>} yKeys - Array of data keys and names for Y-axis lines.
 * @property {Array<string>} colors - Array of stroke colors for lines.
 * @property {React.ElementType} [icon=TrendingUp] - Icon for the card.
 * @property {boolean} isDarkMode - Flag for dark mode theme.
 */
const LineChartCard = ({ title, data, xKey, yKeys, colors, icon, isDarkMode }) => {
  const tooltipStyle = isDarkMode ? THEME_COLORS.darkTooltip : THEME_COLORS.tooltip;
  const axisTick = isDarkMode ? THEME_COLORS.darkAxisTickFill : THEME_COLORS.axisTickFill;

  return (
    <Card title={title} icon={icon || TrendingUp}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} className="stroke-gray-300 dark:stroke-gray-700" />
          <XAxis dataKey={xKey} tick={{ fill: axisTick }} />
          <YAxis tick={{ fill: axisTick }} />
          <Tooltip
            contentStyle={{ backgroundColor: tooltipStyle.backgroundColor, borderRadius: '0.5rem', borderColor: tooltipStyle.borderColor }}
            itemStyle={{ color: tooltipStyle.textPrimary }}
            labelStyle={{ color: tooltipStyle.textPrimary, fontWeight: tooltipStyle.labelFontWeight }}
          />
          <Legend />
          {yKeys.map((keyItem, index) => (
            <Line
              key={keyItem.key}
              type="monotone"
              dataKey={keyItem.key}
              name={keyItem.name}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={{ r: 4, className: "fill-current" }}
              activeDot={{ r: 6, className: "fill-current" }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

/**
 * @typedef {Object} BarChartCardProps
 * @property {string} title - Chart title.
 * @property {Array<Object>} data - Data for the chart.
 * @property {string} xKey - Data key for X-axis.
 * @property {string} yKey - Data key for Y-axis bars.
 * @property {string} barName - Display name for the bar in legend/tooltip.
 * @property {Array<string>} colors - Array of fill colors for bars.
 * @property {React.ElementType} [icon=BarChart3] - Icon for the card.
 * @property {string} [className=""] - Additional CSS classes.
 * @property {boolean} isDarkMode - Flag for dark mode theme.
 */
const BarChartCard = ({ title, data, xKey, yKey, barName, colors, icon, className = "", isDarkMode }) => {
  const tooltipStyle = isDarkMode ? THEME_COLORS.darkTooltip : THEME_COLORS.tooltip;
  const axisTick = isDarkMode ? THEME_COLORS.darkAxisTickFill : THEME_COLORS.axisTickFill;
  return (
    <Card title={title} icon={icon || BarChart3} className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} className="stroke-gray-300 dark:stroke-gray-700" />
          <XAxis dataKey={xKey} tick={{ fill: axisTick }} interval={0} angle={-30} textAnchor="end" height={60} />
          <YAxis tick={{ fill: axisTick }} />
          <Tooltip
            contentStyle={{ backgroundColor: tooltipStyle.backgroundColor, borderRadius: '0.5rem', borderColor: tooltipStyle.borderColor }}
            itemStyle={{ color: tooltipStyle.textPrimary }}
            labelStyle={{ color: tooltipStyle.textPrimary, fontWeight: tooltipStyle.labelFontWeight }}
          />
          <Legend />
          <Bar dataKey={yKey} name={barName} radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

const RADIAN = Math.PI / 180;
/**
 * Custom label renderer for PieChart segments.
 */
const renderCustomizedPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) return null; // Don't render label for very small slices

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs font-medium pointer-events-none">
      {`${name} (${(percent * 100).toFixed(0)}%)`}
    </text>
  );
};

/**
 * @typedef {Object} PieChartCardProps
 * @property {string} title - Chart title.
 * @property {Array<Object>} data - Data for the chart. Each object should have a 'fill' property for color.
 * @property {string} dataKey - Data key for segment values.
 * @property {string} nameKey - Data key for segment names.
 * @property {React.ElementType} [icon=PieIcon] - Icon for the card.
 * @property {boolean} isDarkMode - Flag for dark mode theme.
 */
const PieChartCard = ({ title, data, dataKey, nameKey, icon, isDarkMode }) => {
  const tooltipStyle = isDarkMode ? THEME_COLORS.darkTooltip : THEME_COLORS.tooltip;
  return (
    <Card title={title} icon={icon || PieIcon}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            contentStyle={{ backgroundColor: tooltipStyle.backgroundColor, borderRadius: '0.5rem', borderColor: tooltipStyle.borderColor }}
            itemStyle={{ color: tooltipStyle.textPrimary }}
            labelStyle={{ color: tooltipStyle.textPrimary, fontWeight: tooltipStyle.labelFontWeight }}
          />
          <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{paddingTop: '10px'}} />
          <Pie
            data={data}
            cx="50%"
            cy="45%" 
            labelLine={false}
            label={renderCustomizedPieLabel}
            outerRadius="80%"
            fill="#8884d8" 
            dataKey={dataKey}
            nameKey={nameKey}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500" tabIndex={0} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};

/**
 * @typedef {Object} AreaChartCardProps
 * @property {string} title - Chart title.
 * @property {Array<Object>} data - Data for the chart.
 * @property {string} xKey - Data key for X-axis.
 * @property {Array<ChartKeyItem>} yKeys - Array of data keys and names for Y-axis areas.
 * @property {Array<string>} colors - Array of stroke/fill colors for areas.
 * @property {React.ElementType} [icon=Activity] - Icon for the card.
 * @property {boolean} isDarkMode - Flag for dark mode theme.
 */
const AreaChartCard = ({ title, data, xKey, yKeys, colors, icon, isDarkMode }) => {
  const tooltipStyle = isDarkMode ? THEME_COLORS.darkTooltip : THEME_COLORS.tooltip;
  const axisTick = isDarkMode ? THEME_COLORS.darkAxisTickFill : THEME_COLORS.axisTickFill;
  return (
    <Card title={title} icon={icon || Activity}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <defs>
            {yKeys.map((keyItem, index) => (
              <linearGradient key={`gradient-${keyItem.key}`} id={`colorArea${keyItem.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors[index % colors.length]} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={colors[index % colors.length]} stopOpacity={0.1}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} className="stroke-gray-300 dark:stroke-gray-700" />
          <XAxis dataKey={xKey} tick={{ fill: axisTick }} />
          <YAxis tick={{ fill: axisTick }} />
          <Tooltip
            contentStyle={{ backgroundColor: tooltipStyle.backgroundColor, borderRadius: '0.5rem', borderColor: tooltipStyle.borderColor }}
            itemStyle={{ color: tooltipStyle.textPrimary }}
            labelStyle={{ color: tooltipStyle.textPrimary, fontWeight: tooltipStyle.labelFontWeight }}
          />
          <Legend />
          {yKeys.map((keyItem, index) => (
            <Area
              key={keyItem.key}
              type="monotone"
              dataKey={keyItem.key}
              name={keyItem.name}
              stroke={colors[index % colors.length]}
              fillOpacity={1}
              fill={`url(#colorArea${keyItem.key})`}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};

/**
 * @typedef {Object} KpiCardProps
 * @property {string} title - Title of the KPI.
 * @property {string|number} value - Value of the KPI.
 * @property {React.ElementType} icon - Icon for the KPI.
 * @property {string} [trend] - Trend percentage or value.
 * @property {'up'|'down'} [trendDirection] - Direction of the trend.
 * @property {string} [unit=""] - Unit for the KPI value.
 * @property {string} [colorClass="text-blue-500 dark:text-blue-400"] - Tailwind CSS class for the value color.
 */
const KpiCard = ({ title, value, icon, trend, trendDirection, unit = "", colorClass = "text-blue-500 dark:text-blue-400" }) => {
  const IconComponent = icon || Layers;
  const TrendIcon = trendDirection === 'up' ? ChevronUp : ChevronDown;
  const trendColor = trendDirection === 'up' ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400';

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center text-gray-500 dark:text-gray-400 mb-2">
        <IconComponent size={18} className="mr-2" />
        <h4 className="text-sm font-medium">{title}</h4>
      </div>
      <div className={`text-3xl font-bold ${colorClass} mb-1`}>
        {value}
        {unit && <span className="text-lg font-normal ml-1">{unit}</span>}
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

// --- Main Application Component ---
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    monthlyCases: [],
    caseTypes: [],
    caseStatus: [],
    casePriority: [],
    kpi: {}
  });

  useEffect(() => {
    const isLocalStorageDarkMode = localStorage.getItem('darkMode') === 'true';
    const isSystemDarkMode = !('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isLocalStorageDarkMode || isSystemDarkMode) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prevMode => !prevMode);
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setDashboardData({
        monthlyCases: generateMonthlyCaseData(6),
        caseTypes: MOCK_DATA.caseTypes,
        caseStatus: MOCK_DATA.caseStatus,
        casePriority: MOCK_DATA.casePriority,
        kpi: MOCK_DATA.kpi,
      });
      setLoading(false);
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-inter`}>
        <div className="text-center">
          <svg className="animate-spin h-10 w-10 text-blue-500 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xl">Loading Dashboard Data...</p>
        </div>
      </div>
    );
  }
  
  const { monthlyCases, caseTypes, caseStatus, casePriority, kpi } = dashboardData;

  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-6 md:p-8 transition-colors duration-300 font-inter`}>
      <header className="mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">Court Information Management Dashboard</h1>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <section className="mb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiCard title="Total Cases Filed (Month)" value={kpi.totalCasesFiled?.value} icon={KPI_CONFIG.totalCasesFiled.icon} trend={kpi.totalCasesFiled?.trend} trendDirection={kpi.totalCasesFiled?.trendDirection} colorClass={KPI_CONFIG.totalCasesFiled.colorClass} />
          <KpiCard title="Cases Closed (Month)" value={kpi.casesClosed?.value} icon={KPI_CONFIG.casesClosed.icon} trend={kpi.casesClosed?.trend} trendDirection={kpi.casesClosed?.trendDirection} colorClass={KPI_CONFIG.casesClosed.colorClass} />
          <KpiCard title="Avg. Case Duration" value={kpi.avgCaseDuration?.value} unit={kpi.avgCaseDuration?.unit} icon={KPI_CONFIG.avgCaseDuration.icon} trend={kpi.avgCaseDuration?.trend} trendDirection={kpi.avgCaseDuration?.trendDirection} colorClass={KPI_CONFIG.avgCaseDuration.colorClass} />
          <KpiCard title="Pending Urgent Cases" value={kpi.pendingUrgentCases?.value} icon={KPI_CONFIG.pendingUrgentCases.icon} trend={kpi.pendingUrgentCases?.trend} trendDirection={kpi.pendingUrgentCases?.trendDirection} colorClass={KPI_CONFIG.pendingUrgentCases.colorClass} />
        </div>
      </section>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChartCard
          title="Monthly Case Load Trends"
          data={monthlyCases}
          xKey="name"
          yKeys={[
            { key: 'casesFiled', name: 'Cases Filed' },
            { key: 'casesClosed', name: 'Cases Closed' },
          ]}
          colors={THEME_COLORS.lineChart}
          icon={TrendingUp}
          isDarkMode={darkMode}
        />

        <BarChartCard
          title="Cases by Priority"
          data={casePriority}
          xKey="name"
          yKey="count"
          barName="Case Count"
          colors={casePriority.map(s => s.fill)}
          icon={BarChart3} // Could also use Gavel or another relevant icon
          isDarkMode={darkMode}
        />

        <PieChartCard
          title="Case Status Distribution"
          data={caseStatus}
          dataKey="value"
          nameKey="name"
          icon={PieIcon}
          isDarkMode={darkMode}
        />
        
        <AreaChartCard
          title="Pending Cases Over Time"
          data={monthlyCases} 
          xKey="name"
          yKeys={[{ key: 'pendingCases', name: 'Pending Cases' }]}
          colors={[THEME_COLORS.areaChart[0]]} 
          icon={Activity}
          isDarkMode={darkMode}
        />

        <BarChartCard
          title="Cases by Type"
          data={caseTypes}
          xKey="name"
          yKey="value"
          barName="Number of Cases"
          colors={caseTypes.map(s => s.fill)}
          icon={BookOpen} // Changed from ListChecks
          className="lg:col-span-2" 
          isDarkMode={darkMode}
        />
      </main>

      <footer className="mt-12 py-8 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        <p>&copy; {new Date().getFullYear()} Court Information Dashboard. All rights reserved.</p>
        <p>Powered by Recharts & Tailwind CSS. Icons by Lucide.</p>
      </footer>
    </div>
  );
}

// Add this to your index.css or a global stylesheet if you haven't already for the Inter font:
/*
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Inter', sans-serif;
  @apply bg-gray-100 dark:bg-gray-900 transition-colors duration-300;
}
*/
