import { Bell, CheckCircle, XCircle, Calendar, MessageSquare } from 'lucide-react';
import { User } from '../App';

export function StudentNotifications({ user }: { user: User }) {
  const notifications = [
    {
      id: '1',
      type: 'approval',
      title: 'Achievement Approved!',
      message: 'Your State Swimming Championship achievement has been approved and added to your profile.',
      date: '2025-11-28',
      read: false
    },
    {
      id: '2',
      type: 'event',
      title: 'Upcoming Science Fair',
      message: 'District Science Fair registration is now open. Register by December 5th to participate.',
      date: '2025-11-27',
      read: false
    },
    {
      id: '3',
      type: 'reminder',
      title: 'Certificate Upload Reminder',
      message: 'Please upload your certificate for the Art Competition entry.',
      date: '2025-11-26',
      read: true
    },
    {
      id: '4',
      type: 'general',
      title: 'New Activity Added',
      message: 'Check out the newly added Music Concert 2025 event. Auditions start next week!',
      date: '2025-11-25',
      read: true
    }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Notifications</h1>
        <p className="text-gray-600">Stay updated with your achievement approvals and events</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Bell className="w-8 h-8 text-blue-500" />
            <span className="text-3xl">{notifications.length}</span>
          </div>
          <div className="text-sm text-gray-600">Total Notifications</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="w-8 h-8 text-purple-500" />
            <span className="text-3xl">{notifications.filter(n => !n.read).length}</span>
          </div>
          <div className="text-sm text-gray-600">Unread</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-green-500" />
            <span className="text-3xl">{notifications.filter(n => n.type === 'event').length}</span>
          </div>
          <div className="text-sm text-gray-600">Event Updates</div>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white rounded-xl shadow-sm p-6 ${!notification.read ? 'border-l-4 border-purple-500' : ''}`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                notification.type === 'approval' ? 'bg-green-100' :
                notification.type === 'event' ? 'bg-blue-100' :
                notification.type === 'reminder' ? 'bg-yellow-100' :
                'bg-gray-100'
              }`}>
                {notification.type === 'approval' ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : notification.type === 'event' ? (
                  <Calendar className="w-6 h-6 text-blue-600" />
                ) : notification.type === 'reminder' ? (
                  <Bell className="w-6 h-6 text-yellow-600" />
                ) : (
                  <MessageSquare className="w-6 h-6 text-gray-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg">{notification.title}</h3>
                  {!notification.read && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                      New
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-2">{notification.message}</p>
                <div className="text-sm text-gray-500">{notification.date}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
