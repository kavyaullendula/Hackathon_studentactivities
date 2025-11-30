import { Trophy, Star, Medal, Award, TrendingUp, Calendar } from 'lucide-react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function StudentProfile({ user }: { user: User }) {
  const studentData = {
    totalAchievements: 8,
    totalPoints: 1450,
    rank: 3,
    totalStudents: 250,
    badges: ['Gold Performer', 'Active Member', 'Sports Star'],
    recentAchievements: [
      {
        id: '1',
        title: 'State Swimming Championship',
        category: 'Sports',
        date: '2025-11-15',
        points: 500,
        status: 'approved'
      },
      {
        id: '2',
        title: 'Science Fair Excellence',
        category: 'Science',
        date: '2025-07-12',
        points: 300,
        status: 'approved'
      },
      {
        id: '3',
        title: 'Art Competition Entry',
        category: 'Art',
        date: '2025-11-20',
        points: 0,
        status: 'pending'
      }
    ],
    categoryBreakdown: [
      { category: 'Sports', count: 3, points: 850 },
      { category: 'Science', count: 2, points: 400 },
      { category: 'Leadership', count: 1, points: 100 },
      { category: 'Community Service', count: 1, points: 100 },
      { category: 'Arts', count: 1, points: 0 }
    ]
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Welcome back, {user.name}!</h1>
        <p className="text-gray-600">Here's your achievement overview</p>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-200">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=400"
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl mb-2">{user.name}</h2>
            <p className="text-gray-600 mb-4">{user.class} • Section {user.section}</p>
            <div className="flex flex-wrap gap-6 justify-center md:justify-start">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-700">{studentData.totalAchievements} Achievements</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700">{studentData.totalPoints} Points</span>
              </div>
              <div className="flex items-center gap-2">
                <Medal className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700">Rank #{studentData.rank} of {studentData.totalStudents}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Trophy className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Total</span>
          </div>
          <div className="text-3xl mb-1">{studentData.totalAchievements}</div>
          <div className="text-sm opacity-90">Achievements</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Star className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">+23%</span>
          </div>
          <div className="text-3xl mb-1">{studentData.totalPoints}</div>
          <div className="text-sm opacity-90">Total Points</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Medal className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Top 5%</span>
          </div>
          <div className="text-3xl mb-1">#{studentData.rank}</div>
          <div className="text-sm opacity-90">Class Rank</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">New</span>
          </div>
          <div className="text-3xl mb-1">{studentData.badges.length}</div>
          <div className="text-sm opacity-90">Badges Earned</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {studentData.recentAchievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  achievement.status === 'approved' ? 'bg-green-500' :
                  achievement.status === 'pending' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}></div>
                <div className="flex-1">
                  <div className="mb-1">{achievement.title}</div>
                  <div className="text-sm text-gray-500 flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    {achievement.date}
                  </div>
                </div>
                <div className="text-right">
                  {achievement.points > 0 && (
                    <div className="flex items-center gap-1 text-yellow-500 mb-1">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{achievement.points}</span>
                    </div>
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    achievement.status === 'approved' ? 'bg-green-100 text-green-700' :
                    achievement.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {achievement.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-4">Category Breakdown</h2>
          <div className="space-y-4">
            {studentData.categoryBreakdown.map((cat, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span>{cat.category}</span>
                  <span className="text-gray-600">{cat.count} achievements • {cat.points} pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                    style={{ width: `${(cat.count / studentData.totalAchievements) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl mb-4">My Badges</h2>
        <div className="flex flex-wrap gap-4">
          {studentData.badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
              <Award className="w-6 h-6 text-purple-600" />
              <span className="text-purple-700">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
