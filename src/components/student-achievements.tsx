import { useState } from 'react';
import { Calendar, Star, Award, Filter } from 'lucide-react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Achievement {
  id: string;
  category: string;
  title: string;
  description: string;
  date: string;
  level: string;
  imageUrl: string;
  points: number;
  status: 'approved' | 'pending' | 'rejected';
}

export function StudentAchievements({ user }: { user: User }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');

  const achievements: Achievement[] = [
    {
      id: '1',
      category: 'Sports',
      title: 'State Swimming Championship',
      description: 'First place in 200m freestyle at the state championship. Set a new school record with a time of 1:58.42.',
      date: '2025-11-15',
      level: 'State',
      imageUrl: 'https://images.unsplash.com/photo-1725622428670-40a7e9add82f?w=400',
      points: 500,
      status: 'approved'
    },
    {
      id: '2',
      category: 'Science',
      title: 'Science Fair Excellence',
      description: 'Best project award in district science fair for research on renewable energy solutions.',
      date: '2025-07-12',
      level: 'District',
      imageUrl: 'https://images.unsplash.com/photo-1761445777166-0d4b6f365f4c?w=400',
      points: 300,
      status: 'approved'
    },
    {
      id: '3',
      category: 'Leadership',
      title: 'Student Council President',
      description: 'Elected as student council president, leading various school initiatives.',
      date: '2025-09-01',
      level: 'School',
      imageUrl: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=400',
      points: 250,
      status: 'approved'
    }
  ];

  const categories = ['All', ...new Set(achievements.map(a => a.category))];

  const filteredAchievements = selectedCategory === 'All'
    ? achievements
    : achievements.filter(a => a.category === selectedCategory);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">My Achievements</h1>
        <p className="text-gray-600">View and track all your accomplishments</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-purple-500 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'timeline' ? 'bg-purple-500 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Timeline
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((achievement) => (
            <div key={achievement.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <ImageWithFallback
                  src={achievement.imageUrl}
                  alt={achievement.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-purple-500 text-white rounded-full text-sm">
                    {achievement.level}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    {achievement.category}
                  </span>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm">{achievement.points}</span>
                  </div>
                </div>
                <h3 className="text-xl mb-2">{achievement.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{achievement.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-2" />
                  {achievement.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-purple-200"></div>
            <div className="space-y-8">
              {filteredAchievements.map((achievement) => (
                <div key={achievement.id} className="relative pl-20">
                  <div className="absolute left-0 w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white">
                    <Award className="w-8 h-8" />
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={achievement.imageUrl}
                          alt={achievement.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                            {achievement.category}
                          </span>
                          <span className="px-3 py-1 bg-purple-500 text-white rounded-full text-sm">
                            {achievement.level}
                          </span>
                          <div className="flex items-center gap-1 text-yellow-500 ml-auto">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-sm">{achievement.points} pts</span>
                          </div>
                        </div>
                        <h3 className="text-xl mb-2">{achievement.title}</h3>
                        <p className="text-gray-600 mb-2">{achievement.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-2" />
                          {achievement.date}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
