import { useState } from 'react';
import { Star, Eye, EyeOff, Trophy } from 'lucide-react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ShowcaseAchievement {
  id: string;
  studentName: string;
  title: string;
  description: string;
  category: string;
  level: string;
  date: string;
  imageUrl: string;
  featured: boolean;
  visible: boolean;
}

export function AchievementShowcase({ user }: { user: User }) {
  const [achievements, setAchievements] = useState<ShowcaseAchievement[]>([
    {
      id: '1',
      studentName: 'Emma Johnson',
      title: 'State Swimming Championship - Gold Medal',
      description: 'First place in 200m freestyle at state championship',
      category: 'Sports',
      level: 'State',
      date: '2025-11-15',
      imageUrl: 'https://images.unsplash.com/photo-1725622428670-40a7e9add82f?w=400',
      featured: true,
      visible: true
    },
    {
      id: '2',
      studentName: 'Sarah Williams',
      title: 'National Art Exhibition',
      description: 'Selected for national youth art showcase',
      category: 'Art',
      level: 'National',
      date: '2025-09-10',
      imageUrl: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=400',
      featured: true,
      visible: true
    },
    {
      id: '3',
      studentName: 'Michael Chen',
      title: 'Piano Competition Winner',
      description: 'First place in regional piano competition',
      category: 'Music',
      level: 'District',
      date: '2025-10-20',
      imageUrl: 'https://images.unsplash.com/photo-1667816878987-bfbece40b561?w=400',
      featured: false,
      visible: true
    }
  ]);

  const toggleFeatured = (id: string) => {
    setAchievements(achievements.map(a =>
      a.id === id ? { ...a, featured: !a.featured } : a
    ));
  };

  const toggleVisibility = (id: string) => {
    setAchievements(achievements.map(a =>
      a.id === id ? { ...a, visible: !a.visible } : a
    ));
  };

  const featuredAchievements = achievements.filter(a => a.featured);
  const visibleAchievements = achievements.filter(a => a.visible);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Achievement Showcase</h1>
        <p className="text-gray-600">Manage featured achievements for school website and notice boards</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <span className="text-3xl">{achievements.length}</span>
          </div>
          <div className="text-sm text-gray-600">Total Achievements</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-purple-500" />
            <span className="text-3xl">{featuredAchievements.length}</span>
          </div>
          <div className="text-sm text-gray-600">Featured</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-8 h-8 text-blue-500" />
            <span className="text-3xl">{visibleAchievements.length}</span>
          </div>
          <div className="text-sm text-gray-600">Visible on Website</div>
        </div>
      </div>

      {/* Featured Section */}
      <div className="mb-8">
        <h2 className="text-2xl mb-4">Featured Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredAchievements.map((achievement) => (
            <div key={achievement.id} className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src={achievement.imageUrl}
                  alt={achievement.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                </div>
              </div>
              <div className="p-6 text-white">
                <h3 className="text-lg mb-2">{achievement.title}</h3>
                <p className="text-sm mb-2 opacity-90">{achievement.studentName}</p>
                <p className="text-sm opacity-80 mb-4">{achievement.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
                    {achievement.level}
                  </span>
                  <span className="text-xs">{achievement.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Achievements */}
      <div>
        <h2 className="text-2xl mb-4">All Achievements</h2>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm">Image</th>
                <th className="px-6 py-4 text-left text-sm">Title</th>
                <th className="px-6 py-4 text-left text-sm">Student</th>
                <th className="px-6 py-4 text-left text-sm">Category</th>
                <th className="px-6 py-4 text-left text-sm">Level</th>
                <th className="px-6 py-4 text-left text-sm">Date</th>
                <th className="px-6 py-4 text-left text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {achievements.map((achievement) => (
                <tr key={achievement.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <ImageWithFallback
                      src={achievement.imageUrl}
                      alt={achievement.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div>{achievement.title}</div>
                    <div className="text-sm text-gray-500">{achievement.description}</div>
                  </td>
                  <td className="px-6 py-4">{achievement.studentName}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {achievement.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {achievement.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{achievement.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleFeatured(achievement.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          achievement.featured
                            ? 'bg-yellow-100 hover:bg-yellow-200'
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                        title={achievement.featured ? 'Remove from featured' : 'Add to featured'}
                      >
                        <Star className={`w-4 h-4 ${
                          achievement.featured ? 'text-yellow-600 fill-yellow-600' : 'text-gray-600'
                        }`} />
                      </button>
                      <button
                        onClick={() => toggleVisibility(achievement.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          achievement.visible
                            ? 'bg-blue-100 hover:bg-blue-200'
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                        title={achievement.visible ? 'Hide from website' : 'Show on website'}
                      >
                        {achievement.visible ? (
                          <Eye className="w-4 h-4 text-blue-600" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-gray-600" />
                        )}
                      </button>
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
