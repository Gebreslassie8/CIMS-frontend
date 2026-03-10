import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, Sector } from 'recharts';
import { AlertTriangle, BarChart3, CheckCircle2, ChevronDown, ChevronUp, Clock, TrendingUp, ListChecks, PieChart as PieIcon, Activity, Users, ShieldAlert, Layers } from 'lucide-react';

// Mock Data (replace with your actual CIMS data)
const generateMonthlyData = (months = 6) => {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = new Date().getMonth();
  return Array.from({ length: months }, (_, i) => {
    const monthIndex = (currentMonth - months + 1 + i + 12) % 12;
    return {
      name: monthNames[monthIndex],
      incidents: Math.floor(Math.random() * 100) + 20,
      resolved: Math.floor(Math.random() * 80) + 10,
      active: Math.floor(Math.random() * 30) + 5,
    };
  });
};

const incidentTypesData = [
  { name: 'IT Failure', value: 400, fill: '#8884d8' },
  { name: 'Security Breach', value: 300, fill: '#82ca9d' },
  { name: 'Power Outage', value: 200, fill: '#ffc658' },
  { name: 'Hardware Malfunction', value: 278, fill: '#ff8042' },
  { name: 'Software Bug', value: 189, fill: '#00C49F' },
];

const incidentStatusData = [
  { name: 'Open', value: 25, fill: '#FF6B6B' },
  { name: 'In Progress', value: 45, fill: '#FFD166' },
  { name: 'Resolved', value: 150, fill: '#06D6A0' },
  { name: 'Closed', value: 80, fill: '#118AB2' },
];

const severityData = [
    { name: 'Critical', count: 25, fill: '#EF4444' }, // red-500
    { name: 'High', count: 45, fill: '#F97316' },     // orange-500
    { name: 'Medium', count: 70, fill: '#EAB308' },   // yellow-500
    { name: 'Low', count: 110, fill: '#22C55E' },     // green-500
];


// Reusable Card Component
const Card = ({ title, icon, children, className = "" }) => {
  const IconComponent = icon || Layers;
  return (
    <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}>
      <div className="flex items-center text-gray-700 dark:text-gray-300 mb-4">
        <IconComponent size={24} className="mr-3 text-blue-500" />
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <div className="h-72 md:h-80"> {/* Ensure consistent height for charts */}
        {children}
      </div>
    </div>
  );
};

// Reusable Line Chart Card
const LineChartCard = ({ title, data, xKey, yKeys, colors, icon }) => {
  return (
    <Card title={title} icon={icon || TrendingUp}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
          <XAxis dataKey={xKey} tick={{ fill: '#6b7280' }} />
          <YAxis tick={{ fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }}
            itemStyle={{ color: '#1f2937' }}
            labelStyle={{ color: '#1f2937', fontWeight: 'bold' }}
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
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

// Reusable Bar Chart Card
const BarChartCard = ({ title, data, xKey, yKey, barName, colors, icon }) => {
  return (
    <Card title={title} icon={icon || BarChart3}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
          <XAxis dataKey={xKey} tick={{ fill: '#6b7280' }} />
          <YAxis tick={{ fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }}
            itemStyle={{ color: '#1f2937' }}
            labelStyle={{ color: '#1f2937', fontWeight: 'bold' }}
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

// Reusable Pie Chart Card
const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, value }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs font-medium">
      {`${name} (${(percent * 100).toFixed(0)}%)`}
    </text>
  );
};

const PieChartCard = ({ title, data, dataKey, nameKey, icon }) => {
  return (
    <Card title={title} icon={icon || PieIcon}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }}
            itemStyle={{ color: '#1f2937' }}
            labelStyle={{ color: '#1f2937', fontWeight: 'bold' }}
          />
          <Legend layout="horizontal" verticalAlign="bottom" align="center" />
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius="80%"
            fill="#8884d8"
            dataKey={dataKey}
            nameKey={nameKey}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};


// Reusable Area Chart Card
const AreaChartCard = ({ title, data, xKey, yKeys, colors, icon }) => {
  return (
    <Card title={title} icon={icon || Activity}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <defs>
            {yKeys.map((keyItem, index) => (
              <linearGradient key={`gradient-${keyItem.key}`} id={`color${keyItem.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors[index % colors.length]} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={colors[index % colors.length]} stopOpacity={0.1}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
          <XAxis dataKey={xKey} tick={{ fill: '#6b7280' }} />
          <YAxis tick={{ fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '0.5rem', borderColor: '#cbd5e1' }}
            itemStyle={{ color: '#1f2937' }}
            labelStyle={{ color: '#1f2937', fontWeight: 'bold' }}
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
              fill={`url(#color${keyItem.key})`}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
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


// Main App Component
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [monthlyIncidentsData, setMonthlyIncidentsData] = useState([]);

  useEffect(() => {
    setMonthlyIncidentsData(generateMonthlyData(6));
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true' || 
        (!('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  };

  const lineChartColors = ['#3b82f6', '#10b981', '#ef4444']; // blue, green, red
  const areaChartColors = ['#8b5cf6', '#ec4899']; // violet, pink
  const barChartColors = ['#3b82f6', '#14b8a6', '#f59e0b', '#ef4444', '#6366f1']; // blue, teal, amber, red, indigo

  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-6 md:p-8 transition-colors duration-300 font-inter`}>
      <header className="mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">CIMS Overview Dashboard</h1>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <span>☀️</span> : <span>🌙</span>}
          </button>
        </div>
      </header>

      {/* KPI Cards Section */}
      <section className="mb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiCard title="Total Incidents (Month)" value="238" icon={AlertTriangle} trend="5.2%" trendDirection="up" colorClass="text-red-500 dark:text-red-400" />
          <KpiCard title="Resolved Incidents (Month)" value="195" icon={CheckCircle2} trend="2.1%" trendDirection="up" colorClass="text-green-500 dark:text-green-400" />
          <KpiCard title="Avg. Resolution Time" value="4.2" unit="hrs" icon={Clock} trend="0.5 hrs" trendDirection="down" colorClass="text-yellow-500 dark:text-yellow-400" />
          <KpiCard title="Active High Severity" value="12" icon={ShieldAlert} trend="3" trendDirection="up" colorClass="text-purple-500 dark:text-purple-400" />
        </div>
      </section>

      {/* Charts Section */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChartCard
          title="Monthly Incident Trends"
          data={monthlyIncidentsData}
          xKey="name"
          yKeys={[
            { key: 'incidents', name: 'Total Incidents' },
            { key: 'resolved', name: 'Resolved Incidents' },
          ]}
          colors={lineChartColors}
          icon={TrendingUp}
        />

        <BarChartCard
          title="Incidents by Severity"
          data={severityData}
          xKey="name"
          yKey="count"
          barName="Incident Count"
          colors={severityData.map(s => s.fill)} // Use predefined fill colors
          icon={BarChart3}
        />

        <PieChartCard
          title="Incident Status Distribution"
          data={incidentStatusData}
          dataKey="value"
          nameKey="name"
          icon={PieIcon}
        />
        
        <AreaChartCard
          title="Active Cases Over Time"
          data={monthlyIncidentsData} // Reusing monthly data, 'active' key
          xKey="name"
          yKeys={[{ key: 'active', name: 'Active Cases' }]}
          colors={[areaChartColors[0]]} // Using the first color from areaChartColors
          icon={Activity}
        />

        {/* Example of another Bar Chart for different data */}
        <BarChartCard
          title="Incidents by Type"
          data={incidentTypesData}
          xKey="name"
          yKey="value"
          barName="Number of Incidents"
          colors={incidentTypesData.map(s => s.fill)} // Use predefined fill colors
          icon={ListChecks}
          className="lg:col-span-2" // Make this chart span two columns on large screens
        />
      </main>

      <footer className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} CIMS Dashboard. All rights reserved.</p>
        <p>Powered by Recharts & Tailwind CSS</p>
      </footer>
    </div>
  );
}

// Add this to your index.css or a global stylesheet if you haven't already for the font:
/*
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Inter', sans-serif;
}
*/
