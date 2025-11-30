import { Medal, Trophy, Award, TrendingUp } from 'lucide-react';
import { User } from '../App';

export function Leaderboard({ user }: { user: User }) {
  const students = [
    { rank: 1, name: 'Sarah Williams', class: '11th Grade', achievements: 12, points: 1850, change: 'up' },
    { rank: 2, name: 'Emma Johnson', class: '10th Grade', achievements: 8, points: 1450, change: 'up' },
    { rank: 3, name: 'David Brown', class: '9th Grade', achievements: 6, points: 1100, change: 'same' },
    { rank: 4, name: 'Michael Chen', class: '10th Grade', achievements: 5, points: 920, change: 'down' },
    { rank: 5, name: 'Lisa Anderson', class: '11th Grade', achievements: 5, points: 875, change: 'up' },
    { rank: 6, name: 'James Wilson', class: '12th Grade', achievements: 4, points: 750, change: 'same' },
    { rank: 7, name: 'Olivia Martinez', class: '9th Grade', achievements: 4, points: 680, change: 'up' }
  ];

  const categoryLeaders = [
    { category: 'Sports', leader: 'Emma Johnson', points: 850 },
    { category: 'Science', leader: 'Sarah Williams', points: 650 },
    { category: 'Arts', leader: 'Michael Chen', points: 420 },
    { category: 'Music', leader: 'Lisa Anderson', points: 380 }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Leaderboard</h1>
        <p className="text-gray-600">See where you stand among top performers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white p-6 rounded-xl shadow-lg">
          <Trophy className="w-10 h-10 mb-4 opacity-80" />
          <div className="text-3xl mb-1">#1</div>
          <div className="text-sm opacity-90">{students[0].name}</div>
          <div className="text-xs opacity-75">{students[0].points} points</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 rounded-xl shadow-lg">
          <Medal className="w-10 h-10 mb-4 opacity-80" />
          <div className="text-3xl mb-1">Your Rank</div>
          <div className="text-sm opacity-90">#3 of {students.length}</div>
          <div className="text-xs opacity-75">Top 15%</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-6 rounded-xl shadow-lg">
          <TrendingUp className="w-10 h-10 mb-4 opacity-80" />
          <div className="text-3xl mb-1">+250</div>
          <div className="text-sm opacity-90">Points This Month</div>
          <div className="text-xs opacity-75">Keep it up!</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
        <div className="p-6 border-b">
          <h2 className="text-2xl">Top Performers</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm">Rank</th>
              <th className="px-6 py-4 text-left text-sm">Student</th>
              <th className="px-6 py-4 text-left text-sm">Class</th>
              <th className="px-6 py-4 text-left text-sm">Achievements</th>
              <th className="px-6 py-4 text-left text-sm">Points</th>
              <th className="px-6 py-4 text-left text-sm">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {students.map((student) => (
              <tr
                key={student.rank}
                className={`hover:bg-gray-50 ${student.name === user.name ? 'bg-purple-50' : ''}`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {student.rank === 1 && (
                      <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white">
                        1
                      </div>
                    )}
                    {student.rank === 2 && (
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white">
                        2
                      </div>
                    )}
                    {student.rank === 3 && (
                      <div className="w-8 h-8 bg-orange-300 rounded-full flex items-center justify-center text-white">
                        3
                      </div>
                    )}
                    {student.rank > 3 && <span>{student.rank}</span>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {student.name}
                    {student.name === user.name && (
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">You</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">{student.class}</td>
                <td className="px-6 py-4">{student.achievements}</td>
                <td className="px-6 py-4">{student.points}</td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-1 ${
                    student.change === 'up' ? 'text-green-600' :
                    student.change === 'down' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {student.change === 'up' && '↑'}
                    {student.change === 'down' && '↓'}
                    {student.change === 'same' && '−'}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl mb-6">Category Leaders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categoryLeaders.map((cat, index) => (
            <div key={index} className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-purple-600" />
                <div className="text-sm text-gray-600">{cat.category}</div>
              </div>
              <div className="mb-1">{cat.leader}</div>
              <div className="text-sm text-purple-600">{cat.points} points</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
