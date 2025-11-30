import { useState } from 'react';
import { Download, TrendingUp, Users, Award, Calendar } from 'lucide-react';
import { User } from '../App';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export function ReportsAnalytics({ user }: { user: User }) {
  const [timeRange, setTimeRange] = useState('month');
  const [reportType, setReportType] = useState('overview');

  // Mock data for charts
  const categoryData = [
    { name: 'Sports', value: 145 },
    { name: 'Music', value: 89 },
    { name: 'Art', value: 67 },
    { name: 'Science', value: 112 },
    { name: 'Drama', value: 45 },
    { name: 'Technology', value: 78 }
  ];

  const monthlyTrend = [
    { month: 'Jun', achievements: 45 },
    { month: 'Jul', achievements: 52 },
    { month: 'Aug', achievements: 61 },
    { month: 'Sep', achievements: 58 },
    { month: 'Oct', achievements: 73 },
    { month: 'Nov', achievements: 85 }
  ];

  const levelDistribution = [
    { level: 'School', count: 180, percentage: 45 },
    { level: 'District', count: 100, percentage: 25 },
    { level: 'State', count: 80, percentage: 20 },
    { level: 'National', count: 30, percentage: 7.5 },
    { level: 'International', count: 10, percentage: 2.5 }
  ];

  const topStudents = [
    { rank: 1, name: 'Sarah Williams', achievements: 12, points: 1850 },
    { rank: 2, name: 'Emma Johnson', achievements: 8, points: 1450 },
    { rank: 3, name: 'David Brown', achievements: 6, points: 1100 },
    { rank: 4, name: 'Michael Chen', achievements: 5, points: 920 },
    { rank: 5, name: 'Lisa Anderson', achievements: 5, points: 875 }
  ];

  const departmentComparison = [
    { department: 'Science', achievements: 145 },
    { department: 'Arts', achievements: 98 },
    { department: 'Commerce', achievements: 87 }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const handleExportReport = (type: string) => {
    let content = '';
    const date = new Date().toISOString().split('T')[0];

    switch (type) {
      case 'overview':
        content = `ACHIEVEMENT REPORT - OVERVIEW\nGenerated: ${date}\n\n`;
        content += `Category Distribution:\n`;
        categoryData.forEach(cat => {
          content += `${cat.name}: ${cat.value} achievements\n`;
        });
        break;
      case 'students':
        content = `TOP STUDENTS REPORT\nGenerated: ${date}\n\n`;
        content += `Rank\tName\tAchievements\tPoints\n`;
        topStudents.forEach(student => {
          content += `${student.rank}\t${student.name}\t${student.achievements}\t${student.points}\n`;
        });
        break;
      case 'departments':
        content = `DEPARTMENT COMPARISON REPORT\nGenerated: ${date}\n\n`;
        departmentComparison.forEach(dept => {
          content += `${dept.department}: ${dept.achievements} achievements\n`;
        });
        break;
    }

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `achievement-report-${type}-${date}.txt`;
    a.click();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Comprehensive insights and performance metrics</p>
        </div>
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button
            onClick={() => handleExportReport(reportType)}
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">+23%</span>
          </div>
          <div className="text-3xl mb-1">536</div>
          <div className="text-sm opacity-90">Total Achievements</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">+12%</span>
          </div>
          <div className="text-3xl mb-1">1,234</div>
          <div className="text-sm opacity-90">Active Students</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">+18%</span>
          </div>
          <div className="text-3xl mb-1">85</div>
          <div className="text-sm opacity-90">This Month</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">12</span>
          </div>
          <div className="text-3xl mb-1">24</div>
          <div className="text-sm opacity-90">Events This Month</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Category Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-4">Category Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-4">Monthly Achievement Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="achievements" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Level Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-4">Competition Level Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={levelDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="level" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department Comparison */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-4">Department-wise Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="achievements" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Students */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl">Top Performing Students</h2>
          <button
            onClick={() => handleExportReport('students')}
            className="text-sm text-blue-600 hover:underline"
          >
            Export List
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm">Rank</th>
                <th className="px-6 py-3 text-left text-sm">Student Name</th>
                <th className="px-6 py-3 text-left text-sm">Achievements</th>
                <th className="px-6 py-3 text-left text-sm">Points</th>
                <th className="px-6 py-3 text-left text-sm">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {topStudents.map((student) => (
                <tr key={student.rank} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {student.rank <= 3 && (
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                          student.rank === 1 ? 'bg-yellow-400 text-white' :
                          student.rank === 2 ? 'bg-gray-300 text-white' :
                          'bg-orange-300 text-white'
                        }`}>
                          {student.rank}
                        </span>
                      )}
                      {student.rank > 3 && <span>{student.rank}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">{student.name}</td>
                  <td className="px-6 py-4">{student.achievements}</td>
                  <td className="px-6 py-4">{student.points}</td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(student.points / 2000) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
