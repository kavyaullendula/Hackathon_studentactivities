import { useState } from 'react';
import { 
  ArrowLeft, 
  Send, 
  ThumbsUp, 
  MessageSquare,
  BookOpen,
  Beaker,
  Calculator,
  Globe,
  Palette,
  Music,
  Trophy,
  Code,
  Star
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Feedback {
  id: string;
  studentName: string;
  subject: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
}

interface FeedbackSystemProps {
  onNavigate: (view: string) => void;
}

const subjects = [
  { name: 'Mathematics', icon: Calculator, color: 'blue', image: 'https://images.unsplash.com/photo-1761445777166-0d4b6f365f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZmFpciUyMHByb2plY3R8ZW58MXx8fHwxNzY0NDIxNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Science', icon: Beaker, color: 'green', image: 'https://images.unsplash.com/photo-1761445777166-0d4b6f365f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZmFpciUyMHByb2plY3R8ZW58MXx8fHwxNzY0NDIxNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'English', icon: BookOpen, color: 'purple', image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwcGFpbnRpbmd8ZW58MXx8fHwxNzY0NDIxNDI3fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'History', icon: Globe, color: 'orange', image: 'https://images.unsplash.com/photo-1711385532992-9d620284a943?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWJhdGUlMjBjb21wZXRpdGlvbiUyMHRlYW18ZW58MXx8fHwxNzY0NDIxNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Art', icon: Palette, color: 'pink', image: 'https://images.unsplash.com/photo-1600903781679-7ea3cbc564c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwcGFpbnRpbmd8ZW58MXx8fHwxNzY0NDIxNDI3fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Music', icon: Music, color: 'indigo', image: 'https://images.unsplash.com/photo-1667816878987-bfbece40b561?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHBlcmZvcm1hbmNlJTIwY29uY2VydHxlbnwxfHx8fDE3NjQ0MjE0Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Physical Education', icon: Trophy, color: 'red', image: 'https://images.unsplash.com/photo-1725622428670-40a7e9add82f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjb21wZXRpdGlvbiUyMHN0dWRlbnRzfGVufDF8fHx8MTc2NDQyMTQyN3ww&ixlib=rb-4.1.0&q=80&w=1080' },
  { name: 'Computer Science', icon: Code, color: 'cyan', image: 'https://images.unsplash.com/photo-1761445777166-0d4b6f365f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZmFpciUyMHByb2plY3R8ZW58MXx8fHwxNzY0NDIxNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080' }
];

const mockFeedback: Record<string, Feedback[]> = {
  'Mathematics': [
    {
      id: '1',
      studentName: 'Sarah Johnson',
      subject: 'Mathematics',
      rating: 5,
      comment: 'The algebra lessons are very well structured. Mr. Smith explains complex concepts in a simple way. Would love more practice problems!',
      date: '2025-11-28',
      likes: 12
    },
    {
      id: '2',
      studentName: 'Michael Chen',
      subject: 'Mathematics',
      rating: 4,
      comment: 'Good pace, but could use more real-world applications of calculus. Overall enjoying the course.',
      date: '2025-11-27',
      likes: 8
    },
    {
      id: '3',
      studentName: 'Emma Davis',
      subject: 'Mathematics',
      rating: 5,
      comment: 'The interactive problem-solving sessions are fantastic! Really helps solidify the concepts.',
      date: '2025-11-26',
      likes: 15
    }
  ],
  'Science': [
    {
      id: '4',
      studentName: 'David Brown',
      subject: 'Science',
      rating: 5,
      comment: 'The lab experiments are amazing! Love the hands-on approach to learning chemistry.',
      date: '2025-11-27',
      likes: 20
    },
    {
      id: '5',
      studentName: 'Lisa Anderson',
      subject: 'Science',
      rating: 4,
      comment: 'Great explanations of complex biology topics. Would appreciate more time for lab work.',
      date: '2025-11-25',
      likes: 10
    }
  ],
  'English': [
    {
      id: '6',
      studentName: 'James Wilson',
      subject: 'English',
      rating: 5,
      comment: 'The literature discussions are thought-provoking. Ms. Garcia creates a great learning environment.',
      date: '2025-11-28',
      likes: 18
    },
    {
      id: '7',
      studentName: 'Olivia Martinez',
      subject: 'English',
      rating: 5,
      comment: 'Love the creative writing assignments! The feedback on essays is very helpful and constructive.',
      date: '2025-11-26',
      likes: 14
    }
  ],
  'History': [
    {
      id: '8',
      studentName: 'Robert Taylor',
      subject: 'History',
      rating: 4,
      comment: 'Interesting topics covered. The documentary videos add great context to the lessons.',
      date: '2025-11-27',
      likes: 9
    }
  ],
  'Art': [
    {
      id: '9',
      studentName: 'Sophie Lee',
      subject: 'Art',
      rating: 5,
      comment: 'Best class ever! Mr. Thompson encourages creativity and provides excellent techniques.',
      date: '2025-11-28',
      likes: 22
    }
  ],
  'Music': [
    {
      id: '10',
      studentName: 'Daniel Kim',
      subject: 'Music',
      rating: 5,
      comment: 'Learning music theory is so much fun. The ensemble practice sessions are the highlight of my week!',
      date: '2025-11-27',
      likes: 16
    }
  ],
  'Physical Education': [
    {
      id: '11',
      studentName: 'Alex Rodriguez',
      subject: 'Physical Education',
      rating: 5,
      comment: 'Great variety of activities. Coach Johnson makes fitness fun and inclusive for everyone.',
      date: '2025-11-28',
      likes: 11
    }
  ],
  'Computer Science': [
    {
      id: '12',
      studentName: 'Maya Patel',
      subject: 'Computer Science',
      rating: 5,
      comment: 'The coding projects are challenging but rewarding. Love learning Python and web development!',
      date: '2025-11-26',
      likes: 19
    }
  ]
};

export function FeedbackSystem({ onNavigate }: FeedbackSystemProps) {
  const [activeTab, setActiveTab] = useState('Mathematics');
  const [feedbackData, setFeedbackData] = useState(mockFeedback);
  const [newFeedback, setNewFeedback] = useState({
    studentName: '',
    rating: 5,
    comment: ''
  });
  const [showForm, setShowForm] = useState(false);

  const currentSubject = subjects.find(s => s.name === activeTab);
  const currentFeedback = feedbackData[activeTab] || [];

  const averageRating = currentFeedback.length > 0
    ? (currentFeedback.reduce((sum, f) => sum + f.rating, 0) / currentFeedback.length).toFixed(1)
    : '0';

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const feedback: Feedback = {
      id: Date.now().toString(),
      studentName: newFeedback.studentName,
      subject: activeTab,
      rating: newFeedback.rating,
      comment: newFeedback.comment,
      date: new Date().toISOString().split('T')[0],
      likes: 0
    };

    setFeedbackData({
      ...feedbackData,
      [activeTab]: [feedback, ...(feedbackData[activeTab] || [])]
    });

    setNewFeedback({ studentName: '', rating: 5, comment: '' });
    setShowForm(false);
  };

  const handleLike = (feedbackId: string) => {
    setFeedbackData({
      ...feedbackData,
      [activeTab]: currentFeedback.map(f =>
        f.id === feedbackId ? { ...f, likes: f.likes + 1 } : f
      )
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('home')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-3xl">Subject Feedback System</h1>
                <p className="text-gray-600">Share your thoughts and help improve our courses</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Subject Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8 overflow-hidden">
          <div className="overflow-x-auto">
            <div className="flex border-b">
              {subjects.map((subject) => {
                const Icon = subject.icon;
                const isActive = activeTab === subject.name;
                return (
                  <button
                    key={subject.name}
                    onClick={() => setActiveTab(subject.name)}
                    className={`flex items-center gap-2 px-6 py-4 transition-colors whitespace-nowrap border-b-2 ${
                      isActive
                        ? `border-${subject.color}-500 text-${subject.color}-600 bg-${subject.color}-50`
                        : 'border-transparent hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{subject.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Subject Overview */}
        {currentSubject && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-64 h-48 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={currentSubject.image}
                  alt={currentSubject.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  {(() => {
                    const Icon = currentSubject.icon;
                    return <Icon className={`w-12 h-12 text-${currentSubject.color}-500`} />;
                  })()}
                  <div>
                    <h2 className="text-3xl mb-1">{currentSubject.name}</h2>
                    <p className="text-gray-600">Student Feedback & Reviews</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-4xl">{averageRating}</span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= parseFloat(averageRating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Average Rating</p>
                  </div>
                  <div className="h-12 w-px bg-gray-300"></div>
                  <div>
                    <div className="text-4xl mb-1">{currentFeedback.length}</div>
                    <p className="text-sm text-gray-600">Total Reviews</p>
                  </div>
                  <div className="h-12 w-px bg-gray-300"></div>
                  <div>
                    <div className="text-4xl mb-1">
                      {currentFeedback.reduce((sum, f) => sum + f.likes, 0)}
                    </div>
                    <p className="text-sm text-gray-600">Total Likes</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className={`bg-${currentSubject.color}-500 text-white px-6 py-3 rounded-lg hover:bg-${currentSubject.color}-600 transition-colors flex items-center gap-2`}
                >
                  <MessageSquare className="w-5 h-5" />
                  Write a Review
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl mb-6">Share Your Feedback</h3>
            <form onSubmit={handleSubmitFeedback} className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={newFeedback.studentName}
                  onChange={(e) => setNewFeedback({ ...newFeedback, studentName: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewFeedback({ ...newFeedback, rating: star })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= newFeedback.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm mb-2">Your Feedback</label>
                <textarea
                  required
                  value={newFeedback.comment}
                  onChange={(e) => setNewFeedback({ ...newFeedback, comment: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Share your thoughts about this subject..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Submit Feedback
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-200 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Feedback List */}
        <div className="space-y-4">
          {currentFeedback.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl text-gray-600 mb-2">No feedback yet</h3>
              <p className="text-gray-500 mb-6">Be the first to share your thoughts about this subject!</p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Write First Review
              </button>
            </div>
          ) : (
            currentFeedback.map((feedback) => (
              <div key={feedback.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="mb-1">{feedback.studentName}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= feedback.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span>{feedback.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{feedback.comment}</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(feedback.id)}
                    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <ThumbsUp className="w-5 h-5" />
                    <span>{feedback.likes}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
