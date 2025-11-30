import { useState } from 'react';
import { Upload, Send, CheckCircle } from 'lucide-react';
import { User } from '../App';

interface Submission {
  id: string;
  title: string;
  status: 'pending' | 'under-review' | 'approved' | 'rejected';
  submittedDate: string;
  reviewNote?: string;
}

export function AchievementSubmission({ user }: { user: User }) {
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: '1',
      title: 'Art Competition Entry',
      status: 'pending',
      submittedDate: '2025-11-20'
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Sports',
    eventName: '',
    position: '1st Place',
    level: 'School' as 'School' | 'District' | 'State' | 'National' | 'International',
    date: '',
    organizer: '',
    description: ''
  });

  const categories = ['Sports', 'Music', 'Art', 'Debate', 'Science', 'Drama', 'Technology', 'NSS', 'NCC'];
  const positions = ['1st Place', '2nd Place', '3rd Place', 'Participation', 'Winner', 'Certificate'];
  const levels = ['School', 'District', 'State', 'National', 'International'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSubmission: Submission = {
      id: Date.now().toString(),
      title: formData.title,
      status: 'pending',
      submittedDate: new Date().toISOString().split('T')[0]
    };
    setSubmissions([newSubmission, ...submissions]);
    setFormData({
      title: '',
      category: 'Sports',
      eventName: '',
      position: '1st Place',
      level: 'School',
      date: '',
      organizer: '',
      description: ''
    });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Submit Achievement</h1>
        <p className="text-gray-600">Upload your certificates and achievement details for verification</p>
      </div>

      {/* Submission Form */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl mb-6">Achievement Details</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2">Achievement Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., Gold Medal in Swimming"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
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
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Name of the event/competition"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Position/Rank *</label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({...formData, position: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {positions.map(pos => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Competition Level *</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({...formData, level: e.target.value as any})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2">Organizing Body/Institution *</label>
              <input
                type="text"
                required
                value={formData.organizer}
                onChange={(e) => setFormData({...formData, organizer: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Who organized the event?"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2">Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                rows={4}
                placeholder="Describe your achievement..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2">Upload Certificate/Proof *</label>
              <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center hover:bg-purple-50 cursor-pointer transition-colors">
                <Upload className="w-12 h-12 mx-auto mb-3 text-purple-500" />
                <p className="mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PDF, JPG, PNG (Max 5MB)</p>
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4 rounded-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-2 text-lg"
          >
            <Send className="w-5 h-5" />
            Submit for Verification
          </button>
        </form>
      </div>

      {/* Submission History */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl mb-6">Submission History</h2>
        <div className="space-y-4">
          {submissions.map((submission) => (
            <div key={submission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h3 className="mb-1">{submission.title}</h3>
                <p className="text-sm text-gray-500">Submitted on {submission.submittedDate}</p>
                {submission.reviewNote && (
                  <p className="text-sm text-gray-600 mt-2 italic">Note: {submission.reviewNote}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                {submission.status === 'approved' && <CheckCircle className="w-5 h-5 text-green-500" />}
                <span className={`px-4 py-2 rounded-lg text-sm ${
                  submission.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  submission.status === 'under-review' ? 'bg-blue-100 text-blue-700' :
                  submission.status === 'approved' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {submission.status.replace('-', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
