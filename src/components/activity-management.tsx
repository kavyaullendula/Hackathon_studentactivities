import { useState } from 'react';
import { Plus, Calendar, MapPin, User, Edit, Trash2, Search } from 'lucide-react';
import { User as UserType } from '../App';

interface Activity {
  id: string;
  name: string;
  category: string;
  type: 'Participation' | 'Award' | 'Certification' | 'Competition';
  level: 'School' | 'District' | 'State' | 'National' | 'International';
  date: string;
  venue: string;
  coordinator: string;
  description: string;
  participants: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export function ActivityManagement({ user }: { user: UserType }) {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      name: 'Inter-School Swimming Championship',
      category: 'Sports',
      type: 'Competition',
      level: 'State',
      date: '2025-12-15',
      venue: 'City Sports Complex',
      coordinator: 'Coach Jennifer Smith',
      description: 'Annual state-level swimming competition',
      participants: 45,
      status: 'upcoming'
    },
    {
      id: '2',
      name: 'Music Concert 2025',
      category: 'Cultural',
      type: 'Participation',
      level: 'School',
      date: '2025-12-20',
      venue: 'School Auditorium',
      coordinator: 'Mr. Robert Johnson',
      description: 'Annual music concert featuring student performances',
      participants: 120,
      status: 'upcoming'
    },
    {
      id: '3',
      name: 'Science Olympiad',
      category: 'Academic',
      type: 'Competition',
      level: 'National',
      date: '2025-11-28',
      venue: 'Virtual',
      coordinator: 'Dr. Sarah Anderson',
      description: 'National level science competition',
      participants: 30,
      status: 'completed'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    category: 'Sports',
    type: 'Competition' as Activity['type'],
    level: 'School' as Activity['level'],
    date: '',
    venue: '',
    coordinator: '',
    description: ''
  });

  const categories = ['Sports', 'Cultural', 'Academic', 'Technical', 'Arts', 'NSS', 'NCC', 'Clubs'];
  const types: Activity['type'][] = ['Participation', 'Award', 'Certification', 'Competition'];
  const levels: Activity['level'][] = ['School', 'District', 'State', 'National', 'International'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newActivity: Activity = {
      id: Date.now().toString(),
      ...formData,
      participants: 0,
      status: 'upcoming'
    };
    setActivities([newActivity, ...activities]);
    setShowAddForm(false);
    setFormData({
      name: '',
      category: 'Sports',
      type: 'Competition',
      level: 'School',
      date: '',
      venue: '',
      coordinator: '',
      description: ''
    });
  };

  const handleDelete = (id: string) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  const filteredActivities = activities.filter(activity =>
    activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    activity.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">Activity & Event Management</h1>
          <p className="text-gray-600">Create and manage extracurricular activities and events</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create Activity
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Total Activities</div>
          <div className="text-3xl">{activities.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Upcoming</div>
          <div className="text-3xl">{activities.filter(a => a.status === 'upcoming').length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Ongoing</div>
          <div className="text-3xl">{activities.filter(a => a.status === 'ongoing').length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Completed</div>
          <div className="text-3xl">{activities.filter(a => a.status === 'completed').length}</div>
        </div>
      </div>

      {/* Add Activity Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl mb-4">Create New Activity</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm mb-2">Activity Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter activity name"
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
              <label className="block text-sm mb-2">Activity Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as Activity['type']})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Competition Level *</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({...formData, level: e.target.value as Activity['level']})}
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
            <div>
              <label className="block text-sm mb-2">Venue *</label>
              <input
                type="text"
                required
                value={formData.venue}
                onChange={(e) => setFormData({...formData, venue: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter venue"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Coordinator *</label>
              <input
                type="text"
                required
                value={formData.coordinator}
                onChange={(e) => setFormData({...formData, coordinator: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter coordinator name"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2">Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Describe the activity"
              />
            </div>
            <div className="md:col-span-2 flex gap-4">
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Create Activity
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
            placeholder="Search activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity) => (
          <div key={activity.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  activity.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                  activity.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {activity.status}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4 text-blue-600" />
                </button>
                <button
                  onClick={() => handleDelete(activity.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
            <h3 className="text-lg mb-2">{activity.name}</h3>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{activity.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{activity.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{activity.coordinator}</span>
              </div>
            </div>
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                {activity.category}
              </span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
                {activity.type}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                {activity.level}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">{activity.description}</p>
            <div className="text-sm text-gray-600">
              {activity.participants} participants
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
