import { useState } from 'react';
import {
  LogOut,
  LayoutDashboard,
  Trophy,
  Upload,
  Award,
  FileText,
  Bell,
  MessageSquare,
  Medal
} from 'lucide-react';
import { User } from '../App';
import { StudentProfile } from './student-profile';
import { StudentAchievements } from './student-achievements';
import { AchievementSubmission } from './achievement-submission';
import { StudentParticipation } from './student-participation';
import { StudentPortfolio } from './student-portfolio';
import { StudentNotifications } from './student-notifications';
import { StudentFeedback } from './student-feedback';
import { Leaderboard } from './leaderboard';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

type StudentView =
  | 'dashboard'
  | 'achievements'
  | 'submit'
  | 'participation'
  | 'portfolio'
  | 'notifications'
  | 'feedback'
  | 'leaderboard';

export function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const [activeView, setActiveView] = useState<StudentView>('dashboard');
  const [notificationCount] = useState(3);

  const menuItems = [
    { id: 'dashboard' as StudentView, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'achievements' as StudentView, label: 'My Achievements', icon: Trophy },
    { id: 'submit' as StudentView, label: 'Submit Achievement', icon: Upload },
    { id: 'participation' as StudentView, label: 'Participation Tracker', icon: Award },
    { id: 'portfolio' as StudentView, label: 'My Portfolio', icon: FileText },
    { id: 'leaderboard' as StudentView, label: 'Leaderboard', icon: Medal },
    { id: 'notifications' as StudentView, label: 'Notifications', icon: Bell, badge: notificationCount },
    { id: 'feedback' as StudentView, label: 'Subject Feedback', icon: MessageSquare }
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'achievements':
        return <StudentAchievements user={user} />;
      case 'submit':
        return <AchievementSubmission user={user} />;
      case 'participation':
        return <StudentParticipation user={user} />;
      case 'portfolio':
        return <StudentPortfolio user={user} />;
      case 'notifications':
        return <StudentNotifications user={user} />;
      case 'feedback':
        return <StudentFeedback user={user} />;
      case 'leaderboard':
        return <Leaderboard user={user} />;
      default:
        return <StudentProfile user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Achievement</div>
              <div>Portal</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm truncate">{user.name}</div>
              <div className="text-xs text-gray-600">{user.class}</div>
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
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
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
