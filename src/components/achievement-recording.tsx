import { useState } from 'react';
import { Plus, Upload, Award, Search } from 'lucide-react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Achievement {
  id: string;
  studentId: string;
  studentName: string;
  awardTitle: string;
  rankPosition: string;
  eventName: string;
  organizer: string;
  category: string;
  level: 'School' | 'District' | 'State' | 'National' | 'International';
  date: string;
  description: string;
  certificate: string;
  hours?: number;
  points: number;
  status: 'draft' | 'submitted';
}

export function AchievementRecording({ user }: { user: User }) {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: '1',
      studentId: '101',
      studentName: 'Emma Johnson',
      awardTitle: 'State Swimming Championship - Gold Medal',
      rankPosition: '1st Place',
      eventName: 'State Swimming Championship 2025',
      organizer: 'State Sports Authority',
      category: 'Sports',
      level: 'State',
      date: '2025-11-15',
      description: 'First place in 200m freestyle',
     
      points: 500,
      status: 'submitted'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    awardTitle: '',
    rankPosition: '1st Place',
    eventName: '',
    organizer: '',
    category: 'Sports',
    level: 'School' as Achievement['level'],
    date: '',
    description: '',
    hours: 0
  });

  const students = [
    { id: '101', name: 'Emma Johnson' },
    { id: '102', name: 'Michael Chen' },
    { id: '103', name: 'Sarah Williams' },
    { id: '104', name: 'David Brown' }
  ];

  const categories = ['Sports', 'Music', 'Art', 'Debate', 'Science', 'Drama', 'Technology', 'NSS', 'NCC', 'Cultural'];
  const levels: Achievement['level'][] = ['School', 'District', 'State', 'National', 'International'];
  const ranks = ['1st Place', '2nd Place', '3rd Place', 'Participation', 'Winner', 'Runner-up', 'Certificate of Excellence'];

  const calculatePoints = (level: string, rank: string) => {
    const levelPoints = {
      'International': 1000,
      'National': 500,
      'State': 300,
      'District': 200,
      'School': 100
    };
    const rankMultiplier = rank.includes('1st') || rank.includes('Winner') ? 1 : 
                          rank.includes('2nd') || rank.includes('Runner') ? 0.8 : 
                          rank.includes('3rd') ? 0.6 : 0.4;
    return Math.floor((levelPoints[level as keyof typeof levelPoints] || 100) * rankMultiplier);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const points = calculatePoints(formData.level, formData.rankPosition);
    const newAchievement: Achievement = {
      id: Date.now().toString(),
      ...formData,
      certificate: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=400',
      points,
      status: 'submitted'
    };
    setAchievements([newAchievement, ...achievements]);
    setShowAddForm(false);
    setFormData({
      studentId: '',
      studentName: '',
      awardTitle: '',
      rankPosition: '1st Place',
      eventName: '',
      organizer: '',
      category: 'Sports',
      level: 'School',
      date: '',
      description: '',
      hours: 0
    });
  };

  const handleStudentSelect = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      setFormData({
        ...formData,
        studentId: student.id,
        studentName: student.name
      });
    }
  };

  const filteredAchievements = achievements.filter(achievement =>
    achievement.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    achievement.awardTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">Achievement Recording</h1>
          <p className="text-gray-600">Record student achievements with detailed information</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Record Achievement
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Total Achievements</div>
          <div className="text-3xl">{achievements.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">This Month</div>
          <div className="text-3xl">
            {achievements.filter(a => {
              const monthAgo = new Date();
              monthAgo.setMonth(monthAgo.getMonth() - 1);
              return new Date(a.date) >= monthAgo;
            }).length}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">National/International</div>
          <div className="text-3xl">
            {achievements.filter(a => ['National', 'International'].includes(a.level)).length}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Total Points Awarded</div>
          <div className="text-3xl">{achievements.reduce((sum, a) => sum + a.points, 0)}</div>
        </div>
      </div>

      {/* Add Achievement Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl mb-4">Record New Achievement</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Select Student *</label>
                <select
                  required
                  value={formData.studentId}
                  onChange={(e) => handleStudentSelect(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a student...</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>{student.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Award Title *</label>
                <input
                  type="text"
                  required
                  value={formData.awardTitle}
                  onChange={(e) => setFormData({...formData, awardTitle: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Gold Medal, First Prize"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Rank/Position *</label>
                <select
                  value={formData.rankPosition}
                  onChange={(e) => setFormData({...formData, rankPosition: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {ranks.map(rank => (
                    <option key={rank} value={rank}>{rank}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Event Name *</label>
                <input
                  type="text"
                  required
                  value={formData.eventName}
                  onChange={(e) => setFormData({...formData, eventName: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter event name"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Organizer *</label>
                <input
                  type="text"
                  required
                  value={formData.organizer}
                  onChange={(e) => setFormData({...formData, organizer: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Organizing body/institution"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Competition Level *</label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({...formData, level: e.target.value as Achievement['level']})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Date *</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {['NSS', 'NCC'].includes(formData.category) && (
                <div>
                  <label className="block text-sm mb-2">Hours (for NSS/NCC)</label>
                  <input
                    type="number"
                    value={formData.hours}
                    onChange={(e) => setFormData({...formData, hours: parseInt(e.target.value) || 0})}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Total hours"
                  />
                </div>
              )}
              <div className="md:col-span-2">
                <label className="block text-sm mb-2">Description *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Describe the achievement"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm mb-2">Upload Certificate/Photo</label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG (Max 5MB)</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Record Achievement
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="bg-gray-200 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search achievements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Achievements List */}
      <div className="space-y-4">
        {filteredAchievements.map((achievement) => (
          <div key={achievement.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex gap-6">
              <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={achievement.certificate}
                  alt="Certificate"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg mb-1">{achievement.awardTitle}</h3>
                    <p className="text-gray-600">{achievement.studentName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="text-lg">{achievement.points} pts</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <div className="text-xs text-gray-500">Event</div>
                    <div className="text-sm">{achievement.eventName}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Organizer</div>
                    <div className="text-sm">{achievement.organizer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Position</div>
                    <div className="text-sm">{achievement.rankPosition}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Date</div>
                    <div className="text-sm">{achievement.date}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                    {achievement.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    achievement.level === 'International' ? 'bg-purple-500 text-white' :
                    achievement.level === 'National' ? 'bg-red-500 text-white' :
                    achievement.level === 'State' ? 'bg-orange-500 text-white' :
                    achievement.level === 'District' ? 'bg-green-500 text-white' :
                    'bg-blue-500 text-white'
                  }`}>
                    {achievement.level}
                  </span>
                  {achievement.hours && achievement.hours > 0 && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {achievement.hours} hours
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
