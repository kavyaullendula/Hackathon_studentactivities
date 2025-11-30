import { useState } from 'react';
import { Save, Database, Users as UsersIcon, Calendar, Shield } from 'lucide-react';
import { User } from '../App';

export function SystemSettings({ user }: { user: User }) {
  const [settings, setSettings] = useState({
    academicYear: '2025-2026',
    schoolName: 'Springfield High School',
    pointsSystem: 'enabled',
    autoApproval: 'disabled',
    notificationEmail: 'admin@school.edu',
    backupFrequency: 'daily'
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  const handleBackup = () => {
    alert('Backup initiated. You will receive a confirmation email.');
  };

  const handleRestore = () => {
    alert('Restore functionality - Select a backup file to restore');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">System Settings</h1>
        <p className="text-gray-600">Configure system preferences and manage data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* General Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-blue-500" />
              <h2 className="text-xl">Academic Year Settings</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Current Academic Year</label>
                <select
                  value={settings.academicYear}
                  onChange={(e) => setSettings({...settings, academicYear: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="2024-2025">2024-2025</option>
                  <option value="2025-2026">2025-2026</option>
                  <option value="2026-2027">2026-2027</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">School Name</label>
                <input
                  type="text"
                  value={settings.schoolName}
                  onChange={(e) => setSettings({...settings, schoolName: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-purple-500" />
              <h2 className="text-xl">System Preferences</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Points System</label>
                <select
                  value={settings.pointsSystem}
                  onChange={(e) => setSettings({...settings, pointsSystem: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Auto-Approval (School Level)</label>
                <select
                  value={settings.autoApproval}
                  onChange={(e) => setSettings({...settings, autoApproval: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Notification Email</label>
                <input
                  type="email"
                  value={settings.notificationEmail}
                  onChange={(e) => setSettings({...settings, notificationEmail: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-6 h-6 text-green-500" />
              <h2 className="text-xl">Backup & Restore</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Automatic Backup Frequency</label>
                <select
                  value={settings.backupFrequency}
                  onChange={(e) => setSettings({...settings, backupFrequency: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleBackup}
                  className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Database className="w-4 h-4 inline-block mr-2" />
                  Backup Now
                </button>
                <button
                  onClick={handleRestore}
                  className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Restore Data
                </button>
              </div>
              <div className="text-sm text-gray-600">
                Last backup: November 28, 2025 at 11:30 PM
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Save All Settings
          </button>
        </div>

        {/* Role Management */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <UsersIcon className="w-6 h-6 text-orange-500" />
              <h2 className="text-xl">Role Management</h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="mb-2">Super Admin</div>
                <div className="text-sm text-gray-600">Full system access</div>
                <div className="text-xs text-gray-500 mt-2">2 users</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="mb-2">Activity Coordinator</div>
                <div className="text-sm text-gray-600">Manage activities & events</div>
                <div className="text-xs text-gray-500 mt-2">5 users</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="mb-2">Department Admin</div>
                <div className="text-sm text-gray-600">Department-level access</div>
                <div className="text-xs text-gray-500 mt-2">8 users</div>
              </div>
              <button className="w-full bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                Manage Permissions
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4">System Info</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Version</span>
                <span>2.0.1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Database Size</span>
                <span>124 MB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Records</span>
                <span>2,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Storage Used</span>
                <span>3.2 GB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
