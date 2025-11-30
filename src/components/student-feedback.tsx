import { useState } from 'react';
import { Star, Send, BookOpen, Beaker, Calculator, Globe } from 'lucide-react';
import { User } from '../App';

export function StudentFeedback({ user }: { user: User }) {
  const [activeSubject, setActiveSubject] = useState('Mathematics');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const subjects = [
    { name: 'Mathematics', icon: Calculator },
    { name: 'Science', icon: Beaker },
    { name: 'English', icon: BookOpen },
    { name: 'History', icon: Globe }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Feedback submitted for ${activeSubject}!`);
    setRating(5);
    setComment('');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Subject Feedback</h1>
        <p className="text-gray-600">Share your thoughts about your classes</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex gap-4 mb-8 overflow-x-auto">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <button
                key={subject.name}
                onClick={() => setActiveSubject(subject.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg whitespace-nowrap transition-colors ${
                  activeSubject === subject.name
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                {subject.name}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm mb-3">How would you rate this subject?</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Your Feedback</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={6}
              placeholder={`Share your thoughts about ${activeSubject}...`}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
