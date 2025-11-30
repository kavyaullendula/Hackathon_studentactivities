import { useState } from 'react';
import { 
  LogOut,
  LayoutDashboard,
  Users,
  Calendar,
  Award,
  CheckCircle,
  BarChart3,
  Bell,
  Settings,
  FileText,
  Trophy
} from 'lucide-react';
import { User } from '../App';
import { StudentManagement } from './student-management';
import { ActivityManagement } from './activity-management';
import { AchievementRecording } from './achievement-recording';
import { VerificationWorkflow } from './verification-workflow';
import { ReportsAnalytics } from './reports-analytics';
import { AchievementShowcase } from './achievement-showcase';
import { NotificationCenter } from './notification-center';
import { SystemSettings } from './system-settings';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type AdminView = 
  | 'dashboard'
  | 'students'
  | 'activities'
  | 'achievements'
  | 'verification'
  | 'reports'
  | 'showcase'
  | 'notifications'
  | 'settings';

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeView, setActiveView] = useState<AdminView>('dashboard');
  const [notificationCount, setNotificationCount] = useState(5);

  const menuItems = [
    { id: 'dashboard' as AdminView, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students' as AdminView, label: 'Student Management', icon: Users },
    { id: 'activities' as AdminView, label: 'Activity & Events', icon: Calendar },
    { id: 'achievements' as AdminView, label: 'Record Achievements', icon: Award },
    { id: 'verification' as AdminView, label: 'Verification Workflow', icon: CheckCircle },
    { id: 'reports' as AdminView, label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'showcase' as AdminView, label: 'Achievement Showcase', icon: Trophy },
    { id: 'notifications' as AdminView, label: 'Notifications', icon: Bell, badge: notificationCount },
    { id: 'settings' as AdminView, label: 'System Settings', icon: Settings }
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'students':
        return <StudentManagement user={user} />;
      case 'activities':
        return <ActivityManagement user={user} />;
      case 'achievements':
        return <AchievementRecording user={user} />;
      case 'verification':
        return <VerificationWorkflow user={user} />;
      case 'reports':
        return <ReportsAnalytics user={user} />;
      case 'showcase':
        return <AchievementShowcase user={user} />;
      case 'notifications':
        return <NotificationCenter user={user} />;
      case 'settings':
        return <SystemSettings user={user} />;
      default:
        return <DashboardHome user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Achievement</div>
              <div>System</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm truncate">{user.name}</div>
              <div className="text-xs text-gray-500 capitalize">{user.role.replace('-', ' ')}</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                  isActive
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {renderContent()}
      </div>
    </div>
  );
}

function DashboardHome({ user }: { user: User }) {
  const stats = [
    { label: 'Total Students', value: '1,234', change: '+12%', color: 'blue' },
    { label: 'Total Achievements', value: '3,456', change: '+23%', color: 'green' },
    { label: 'Pending Approvals', value: '45', change: '-5%', color: 'yellow' },
    { label: 'Active Events', value: '12', change: '+8%', color: 'purple' }
  ];

  const recentActivities = [
    { student: 'Emma Johnson', activity: 'Submitted State Swimming Championship certificate', time: '2 hours ago', type: 'pending' },
    { student: 'Michael Chen', activity: 'Piano Competition Winner approved', time: '4 hours ago', type: 'approved' },
    { student: 'Sarah Williams', activity: 'Art Exhibition achievement recorded', time: '1 day ago', type: 'recorded' },
    { student: 'David Brown', activity: 'Debate Championship submitted', time: '2 days ago', type: 'pending' }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Welcome back, {user.name}!</h1>
        <p className="text-gray-600">Here's what's happening with extracurricular activities today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600">{stat.label}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="text-3xl">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${
                activity.type === 'pending' ? 'bg-yellow-500' :
                activity.type === 'approved' ? 'bg-green-500' : 'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <div className="mb-1">
                  <span>{activity.student}</span> - {activity.activity}
                </div>
                <div className="text-sm text-gray-500">{activity.time}</div>
              </div>
              {activity.type === 'pending' && (
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
                  Review
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
