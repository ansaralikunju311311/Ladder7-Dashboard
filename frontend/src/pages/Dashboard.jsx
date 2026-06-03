import React from 'react';
import useDashboard from '../hooks/useDashboard';
import Card from '../components/Card';
import { Users, UserCheck, UserX, Percent, Loader2, AlertCircle } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const Dashboard = () => {
  const { stats, loading, error } = useDashboard();

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh]">
        <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
        <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium">Loading analytics data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
        <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-4 rounded-full mb-4">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Failed to load analytics</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-md">{error}</p>
      </div>
    );
  }

  const { totalUsers, activeUsers, inactiveUsers, roleStats, registrationTrend } = stats;

  const activeRatio = totalUsers > 0 ? ((activeUsers / totalUsers) * 100).toFixed(1) : '0.0';

  // Role Statistics details for the Roles card
  const adminCount = roleStats.find(r => r.role === 'Admin')?.count || 0;
  const managerCount = roleStats.find(r => r.role === 'Manager')?.count || 0;
  const userCount = roleStats.find(r => r.role === 'User')?.count || 0;

  // Custom colors for role pie chart
  const COLORS = ['#0ea5e9', '#0d9488', '#64748b'];

  const pieData = [
    { name: 'Admin', value: adminCount },
    { name: 'Manager', value: managerCount },
    { name: 'User', value: userCount },
  ].filter(item => item.value > 0);

  // Custom tooltip for area chart
  const CustomAreaTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-lg shadow-md">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{payload[0].payload.date}</p>
          <p className="text-sm font-bold text-primary-600 dark:text-primary-400">{payload[0].value} New Users</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-8 space-y-8 flex-1 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Total Users"
          value={totalUsers}
          icon={Users}
          description="Overall users registered"
          trend="+12%"
          trendType="up"
          color="primary"
        />
        <Card
          title="Active Users"
          value={activeUsers}
          icon={UserCheck}
          description="Users currently online/active"
          trend="+5%"
          trendType="up"
          color="success"
        />
        <Card
          title="Inactive Users"
          value={inactiveUsers}
          icon={UserX}
          description="Users with no recent activity"
          trend="-2%"
          trendType="down"
          color="danger"
        />
        <Card
          title="Active Ratio"
          value={`${activeRatio}%`}
          icon={Percent}
          description="Percentage of active accounts"
          color="warning"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Registration Trend Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 transition-all duration-200">
          <div className="flex flex-col mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">User Growth</h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Daily user registration registrations for the last 30 days</span>
          </div>
          <div className="h-75 w-full">
            {registrationTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={registrationTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUserGrowth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                  <XAxis 
                    dataKey="date" 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                  />
                  <YAxis 
                    tickLine={false} 
                    axisLine={false}
                    allowDecimals={false}
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                  />
                  <Tooltip content={<CustomAreaTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#0ea5e9" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorUserGrowth)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600">
                No registration trend data available
              </div>
            )}
          </div>
        </div>

        {/* Role Distribution Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 transition-all duration-200 flex flex-col">
          <div className="flex flex-col mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Role Breakdown</h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Distribution of users across system roles</span>
          </div>
          <div className="h-[250px] w-full flex items-center justify-center relative">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      borderRadius: '8px', 
                      border: 'none',
                      color: '#fff'
                    }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-slate-400 dark:text-slate-600">No role statistics available</div>
            )}
            
            {/* Custom display inside donut */}
            {pieData.length > 0 && (
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-xs font-semibold text-slate-400">Total</span>
                <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{totalUsers}</span>
              </div>
            )}
          </div>
          
          {/* Custom legend grid */}
          <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
            {pieData.map((entry, idx) => (
              <div key={entry.name} className="flex flex-col items-center text-center">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{entry.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
