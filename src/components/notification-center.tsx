import { useState } from 'react';
import { Send, Users, Bell, Mail, MessageSquare } from 'lucide-react';
import { User } from '../App';

interface Notification {
  id: string;
  type: 'approval' | 'rejection' | 'event' | 'general';
  recipient: 'student' | 'all' | 'class' | 'department';
  title: string;
  message: string;
  sentDate: string;
  sentBy: string;
}

export function NotificationCenter({ user }: { user: User }) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'approval',
      recipient: 'student',
      title: 'Achievement Approved',
      message: 'Your State Swimming Championship achievement has been approved!',
      sentDate: '2025-11-28',
      sentBy: user.name
    },
    {
      id: '2',
      type: 'event',
      recipient: 'all',
      title: 'Upcoming Science Fair',
      message: 'District Science Fair registration is now open. Register by Dec 5th.',
      sentDate: '2025-11-27',
      sentBy: user.name
    }
  ]);

  const [showSendForm, setShowSendForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'general' as Notification['type'],
    recipient: 'all' as Notification['recipient'],
    title: '',
    message: ''
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const newNotification: Notification = {
      id: Date.now().toString(),
      ...formData,
      sentDate: new Date().toISOString().split('T')[0],
      sentBy: user.name
    };
    setNotifications([newNotification, ...notifications]);
    setShowSendForm(false);
    setFormData({
      type: 'general',
      recipient: 'all',
      title: '',
      message: ''
    });
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">Notification Center</h1>
          <p className="text-gray-600">Send announcements and notifications to students</p>
        </div>
        <button
          onClick={() => setShowSendForm(!showSendForm)}
          className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Send className="w-5 h-5" />
          Send Notification
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Bell className="w-8 h-8 text-blue-500" />
            <span className="text-3xl">{notifications.length}</span>
          </div>
          <div className="text-sm text-gray-600">Total Sent</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Mail className="w-8 h-8 text-green-500" />
            <span className="text-3xl">
              {notifications.filter(n => n.sentDate === new Date().toISOString().split('T')[0]).length}
            </span>
          </div>
          <div className="text-sm text-gray-600">Sent Today</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-purple-500" />
            <span className="text-3xl">{notifications.filter(n => n.recipient === 'all').length}</span>
          </div>
          <div className="text-sm text-gray-600">Broadcast</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="w-8 h-8 text-orange-500" />
            <span className="text-3xl">{notifications.filter(n => n.type === 'event').length}</span>
          </div>
          <div className="text-sm text-gray-600">Event Announcements</div>
        </div>
      </div>

      {/* Send Form */}
      {showSendForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl mb-4">Send New Notification</h2>
          <form onSubmit={handleSend} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Notification Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as Notification['type']})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="general">General</option>
                  <option value="approval">Approval</option>
                  <option value="rejection">Rejection</option>
                  <option value="event">Event Announcement</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Send To</label>
                <select
                  value={formData.recipient}
                  onChange={(e) => setFormData({...formData, recipient: e.target.value as Notification['recipient']})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Students</option>
                  <option value="student">Individual Student</option>
                  <option value="class">Specific Class</option>
                  <option value="department">Specific Department</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-2">Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter notification title"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Message *</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Enter notification message"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Send className="w-4 h-4 inline-block mr-2" />
                Send Notification
              </button>
              <button
                type="button"
                onClick={() => setShowSendForm(false)}
                className="bg-gray-200 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Notifications List */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl">Notification History</h2>
        </div>
        <div className="divide-y">
          {notifications.map((notification) => (
            <div key={notification.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    notification.type === 'approval' ? 'bg-green-100' :
                    notification.type === 'rejection' ? 'bg-red-100' :
                    notification.type === 'event' ? 'bg-blue-100' :
                    'bg-gray-100'
                  }`}>
                    <Bell className={`w-5 h-5 ${
                      notification.type === 'approval' ? 'text-green-600' :
                      notification.type === 'rejection' ? 'text-red-600' :
                      notification.type === 'event' ? 'text-blue-600' :
                      'text-gray-600'
                    }`} />
                  </div>
                  <div>
                    <h3 className="mb-1">{notification.title}</h3>
                    <p className="text-sm text-gray-600">{notification.message}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-1">{notification.sentDate}</div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                    {notification.recipient}
                  </span>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">
                Sent by {notification.sentBy}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
