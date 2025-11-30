import { useState } from 'react';
import { CheckCircle, XCircle, Clock, Eye, MessageSquare } from 'lucide-react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PendingAchievement {
  id: string;
  studentId: string;
  studentName: string;
  awardTitle: string;
  eventName: string;
  category: string;
  level: string;
  date: string;
  description: string;
  certificate: string;
  submittedDate: string;
  status: 'pending' | 'under-review' | 'approved' | 'rejected';
  reviewNote?: string;
}

export function VerificationWorkflow({ user }: { user: User }) {
  const [achievements, setAchievements] = useState<PendingAchievement[]>([
    {
      id: '1',
      studentId: '101',
      studentName: 'Emma Johnson',
      awardTitle: 'District Science Fair - First Prize',
      eventName: 'District Science Fair 2025',
      category: 'Science',
      level: 'District',
      date: '2025-11-20',
      description: 'Won first prize for innovative renewable energy project',
      certificate: 'https://images.unsplash.com/photo-1761445777166-0d4b6f365f4c?w=400',
      submittedDate: '2025-11-21',
      status: 'pending'
    },
    {
      id: '2',
      studentId: '102',
      studentName: 'Michael Chen',
      awardTitle: 'Regional Music Competition',
      eventName: 'Regional Classical Music Competition',
      category: 'Music',
      level: 'State',
      date: '2025-11-18',
      description: 'Second place in piano performance',
      certificate: 'https://images.unsplash.com/photo-1667816878987-bfbece40b561?w=400',
      submittedDate: '2025-11-22',
      status: 'under-review'
    },
    {
      id: '3',
      studentId: '103',
      studentName: 'Sarah Williams',
      awardTitle: 'Art Exhibition Recognition',
      eventName: 'Youth Art Showcase 2025',
      category: 'Art',
      level: 'National',
      date: '2025-11-10',
      description: 'Selected for national youth art exhibition',
      certificate: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?w=400',
      submittedDate: '2025-11-11',
      status: 'approved',
      reviewNote: 'Excellent achievement. Approved for showcase.'
    }
  ]);

  const [selectedAchievement, setSelectedAchievement] = useState<PendingAchievement | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [filterStatus, setFilterStatus] = useState<PendingAchievement['status'] | 'all'>('all');

  const stats = {
    pending: achievements.filter(a => a.status === 'pending').length,
    underReview: achievements.filter(a => a.status === 'under-review').length,
    approved: achievements.filter(a => a.status === 'approved').length,
    rejected: achievements.filter(a => a.status === 'rejected').length
  };

  const handleApprove = (achievementId: string) => {
    setAchievements(achievements.map(a =>
      a.id === achievementId
        ? { ...a, status: 'approved', reviewNote }
        : a
    ));
    setSelectedAchievement(null);
    setReviewNote('');
  };

  const handleReject = (achievementId: string) => {
    if (!reviewNote.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    setAchievements(achievements.map(a =>
      a.id === achievementId
        ? { ...a, status: 'rejected', reviewNote }
        : a
    ));
    setSelectedAchievement(null);
    setReviewNote('');
  };

  const handleSendBack = (achievementId: string) => {
    setAchievements(achievements.map(a =>
      a.id === achievementId
        ? { ...a, status: 'pending', reviewNote }
        : a
    ));
    setSelectedAchievement(null);
    setReviewNote('');
  };

  const filteredAchievements = filterStatus === 'all'
    ? achievements
    : achievements.filter(a => a.status === filterStatus);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Verification Workflow</h1>
        <p className="text-gray-600">Review and approve student achievement submissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-yellow-500" />
            <span className="text-3xl">{stats.pending}</span>
          </div>
          <div className="text-sm text-gray-600">Pending Review</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-8 h-8 text-blue-500" />
            <span className="text-3xl">{stats.underReview}</span>
          </div>
          <div className="text-sm text-gray-600">Under Review</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <span className="text-3xl">{stats.approved}</span>
          </div>
          <div className="text-sm text-gray-600">Approved</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <XCircle className="w-8 h-8 text-red-500" />
            <span className="text-3xl">{stats.rejected}</span>
          </div>
          <div className="text-sm text-gray-600">Rejected</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
        <div className="flex border-b overflow-x-auto">
          {[
            { value: 'all', label: 'All', count: achievements.length },
            { value: 'pending', label: 'Pending', count: stats.pending },
            { value: 'under-review', label: 'Under Review', count: stats.underReview },
            { value: 'approved', label: 'Approved', count: stats.approved },
            { value: 'rejected', label: 'Rejected', count: stats.rejected }
          ].map(tab => (
            <button
              key={tab.value}
              onClick={() => setFilterStatus(tab.value as any)}
              className={`px-6 py-4 transition-colors whitespace-nowrap border-b-2 ${
                filterStatus === tab.value
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent hover:bg-gray-50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Achievements List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAchievements.map((achievement) => (
          <div key={achievement.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={achievement.certificate}
                  alt="Certificate"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="mb-1">{achievement.awardTitle}</h3>
                    <p className="text-sm text-gray-600">{achievement.studentName}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    achievement.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    achievement.status === 'under-review' ? 'bg-blue-100 text-blue-700' :
                    achievement.status === 'approved' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {achievement.status.replace('-', ' ')}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                  <div>
                    <span className="text-gray-500">Event:</span> {achievement.eventName}
                  </div>
                  <div>
                    <span className="text-gray-500">Category:</span> {achievement.category}
                  </div>
                  <div>
                    <span className="text-gray-500">Level:</span> {achievement.level}
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span> {achievement.date}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                {achievement.reviewNote && (
                  <div className="bg-gray-50 p-3 rounded-lg mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <MessageSquare className="w-4 h-4 text-gray-500" />
                      <span className="text-xs text-gray-500">Review Note:</span>
                    </div>
                    <p className="text-sm">{achievement.reviewNote}</p>
                  </div>
                )}
                <div className="text-xs text-gray-500 mb-3">
                  Submitted: {achievement.submittedDate}
                </div>
                {(achievement.status === 'pending' || achievement.status === 'under-review') && (
                  <button
                    onClick={() => setSelectedAchievement(achievement)}
                    className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
                  >
                    <Eye className="w-4 h-4 inline-block mr-2" />
                    Review
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review Modal */}
      {selectedAchievement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-2xl">Review Achievement</h2>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <ImageWithFallback
                  src={selectedAchievement.certificate}
                  alt="Certificate"
                  className="w-full h-64 object-contain bg-gray-100 rounded-lg"
                />
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <div className="text-sm text-gray-500">Award Title</div>
                  <div>{selectedAchievement.awardTitle}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Student</div>
                  <div>{selectedAchievement.studentName}</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Event</div>
                    <div>{selectedAchievement.eventName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Category</div>
                    <div>{selectedAchievement.category}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Level</div>
                    <div>{selectedAchievement.level}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Date</div>
                    <div>{selectedAchievement.date}</div>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Description</div>
                  <div>{selectedAchievement.description}</div>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm mb-2">Review Note/Feedback</label>
                <textarea
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Add comments or feedback..."
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleApprove(selectedAchievement.id)}
                  className="flex-1 bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve
                </button>
                <button
                  onClick={() => handleSendBack(selectedAchievement.id)}
                  className="flex-1 bg-yellow-500 text-white px-4 py-3 rounded-lg hover:bg-yellow-600 transition-colors"
                >
                  Send Back
                </button>
                <button
                  onClick={() => handleReject(selectedAchievement.id)}
                  className="flex-1 bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  Reject
                </button>
              </div>
              <button
                onClick={() => {
                  setSelectedAchievement(null);
                  setReviewNote('');
                }}
                className="w-full mt-3 bg-gray-200 px-4 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
