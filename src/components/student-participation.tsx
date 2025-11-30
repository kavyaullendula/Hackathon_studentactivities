import { Award, Calendar, Clock, Trophy } from 'lucide-react';
import { User } from '../App';

export function StudentParticipation({ user }: { user: User }) {
  const participationData = {
    totalEvents: 15,
    totalHours: 120,
    badges: ['Active Member', 'Volunteer Champion'],
    events: [
      { name: 'Inter-School Swimming Meet', date: '2025-11-15', attendance: 'Present', hours: 8 },
      { name: 'Science Club Workshop', date: '2025-10-20', attendance: 'Present', hours: 4 },
      { name: 'Community Service Drive', date: '2025-09-15', attendance: 'Present', hours: 12 },
      { name: 'Music Concert Rehearsal', date: '2025-08-10', attendance: 'Present', hours: 6 }
    ]
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Participation Tracker</h1>
        <p className="text-gray-600">Track your participation in events and activities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl">
          <Calendar className="w-10 h-10 mb-4 opacity-80" />
          <div className="text-3xl mb-1">{participationData.totalEvents}</div>
          <div className="text-sm opacity-90">Events Participated</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl">
          <Clock className="w-10 h-10 mb-4 opacity-80" />
          <div className="text-3xl mb-1">{participationData.totalHours}</div>
          <div className="text-sm opacity-90">Total Hours</div>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-xl">
          <Trophy className="w-10 h-10 mb-4 opacity-80" />
          <div className="text-3xl mb-1">{participationData.badges.length}</div>
          <div className="text-sm opacity-90">Performance Badges</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl mb-4">Performance Badges</h2>
        <div className="flex flex-wrap gap-4">
          {participationData.badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
              <Award className="w-6 h-6 text-purple-600" />
              <span className="text-purple-700">{badge}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-2xl">Participation History</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm">Event Name</th>
              <th className="px-6 py-4 text-left text-sm">Date</th>
              <th className="px-6 py-4 text-left text-sm">Attendance</th>
              <th className="px-6 py-4 text-left text-sm">Hours</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {participationData.events.map((event, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4">{event.name}</td>
                <td className="px-6 py-4">{event.date}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {event.attendance}
                  </span>
                </td>
                <td className="px-6 py-4">{event.hours}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
