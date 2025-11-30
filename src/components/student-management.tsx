import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Download, 
  Upload, 
  Edit, 
  Trash2, 
  Filter,
  UserPlus
} from 'lucide-react';
import { User } from '../App';

interface Student {
  id: string;
  name: string;
  email: string;
  class: string;
  section: string;
  department: string;
  rollNumber: string;
  achievements: number;
  points: number;
  status: 'active' | 'inactive';
}

export function StudentManagement({ user }: { user: User }) {
  const [students, setStudents] = useState<Student[]>([
    {
      id: '101',
      name: 'Emma Johnson',
      email: 'emma.j@school.edu',
      class: '10th Grade',
      section: 'A',
      department: 'Science',
      rollNumber: 'STU2025001',
      achievements: 8,
      points: 1450,
      status: 'active'
    },
    {
      id: '102',
      name: 'Michael Chen',
      email: 'michael.c@school.edu',
      class: '10th Grade',
      section: 'A',
      department: 'Science',
      rollNumber: 'STU2025002',
      achievements: 5,
      points: 920,
      status: 'active'
    },
    {
      id: '103',
      name: 'Sarah Williams',
      email: 'sarah.w@school.edu',
      class: '11th Grade',
      section: 'B',
      department: 'Arts',
      rollNumber: 'STU2025003',
      achievements: 12,
      points: 1850,
      status: 'active'
    },
    {
      id: '104',
      name: 'David Brown',
      email: 'david.b@school.edu',
      class: '9th Grade',
      section: 'C',
      department: 'Commerce',
      rollNumber: 'STU2025004',
      achievements: 6,
      points: 1100,
      status: 'active'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClass, setFilterClass] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    class: '9th Grade',
    section: 'A',
    department: 'Science',
    rollNumber: ''
  });

  const classes = ['All', '9th Grade', '10th Grade', '11th Grade', '12th Grade'];
  const sections = ['A', 'B', 'C', 'D'];
  const departments = ['Science', 'Arts', 'Commerce'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = filterClass === 'All' || student.class === filterClass;
    return matchesSearch && matchesClass;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: Student = {
      id: (Date.now()).toString(),
      ...formData,
      achievements: 0,
      points: 0,
      status: 'active'
    };
    setStudents([...students, newStudent]);
    setShowAddForm(false);
    setFormData({
      name: '',
      email: '',
      class: '9th Grade',
      section: 'A',
      department: 'Science',
      rollNumber: ''
    });
  };

  const handleDelete = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const handleImportCSV = () => {
    // In production, this would handle file upload
    alert('CSV import functionality - Upload a CSV file with student data');
  };

  const handleExport = () => {
    const csv = students.map(s => 
      `${s.rollNumber},${s.name},${s.email},${s.class},${s.section},${s.department},${s.achievements},${s.points}`
    ).join('\n');
    const blob = new Blob([`Roll Number,Name,Email,Class,Section,Department,Achievements,Points\n${csv}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'students-list.csv';
    a.click();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">Student Management</h1>
          <p className="text-gray-600">Add, edit, and manage student records</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleImportCSV}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Upload className="w-5 h-5" />
            Import CSV
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Student
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Total Students</div>
          <div className="text-3xl">{students.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Active Students</div>
          <div className="text-3xl">{students.filter(s => s.status === 'active').length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Total Achievements</div>
          <div className="text-3xl">{students.reduce((sum, s) => sum + s.achievements, 0)}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-600 mb-2">Total Points</div>
          <div className="text-3xl">{students.reduce((sum, s) => sum + s.points, 0)}</div>
        </div>
      </div>

      {/* Add Student Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl mb-4">Add New Student</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="student@school.edu"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Roll Number *</label>
              <input
                type="text"
                required
                value={formData.rollNumber}
                onChange={(e) => setFormData({...formData, rollNumber: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="STU2025XXX"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Class *</label>
              <select
                value={formData.class}
                onChange={(e) => setFormData({...formData, class: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {classes.filter(c => c !== 'All').map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Section *</label>
              <select
                value={formData.section}
                onChange={(e) => setFormData({...formData, section: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sections.map(sec => (
                  <option key={sec} value={sec}>{sec}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Department *</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2 flex gap-4">
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <UserPlus className="w-5 h-5 inline-block mr-2" />
                Add Student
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

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or roll number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {classes.map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm">Roll No.</th>
                <th className="px-6 py-4 text-left text-sm">Name</th>
                <th className="px-6 py-4 text-left text-sm">Email</th>
                <th className="px-6 py-4 text-left text-sm">Class</th>
                <th className="px-6 py-4 text-left text-sm">Section</th>
                <th className="px-6 py-4 text-left text-sm">Department</th>
                <th className="px-6 py-4 text-left text-sm">Achievements</th>
                <th className="px-6 py-4 text-left text-sm">Points</th>
                <th className="px-6 py-4 text-left text-sm">Status</th>
                <th className="px-6 py-4 text-left text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{student.rollNumber}</td>
                  <td className="px-6 py-4">{student.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                  <td className="px-6 py-4">{student.class}</td>
                  <td className="px-6 py-4">{student.section}</td>
                  <td className="px-6 py-4">{student.department}</td>
                  <td className="px-6 py-4">{student.achievements}</td>
                  <td className="px-6 py-4">{student.points}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      student.status === 'active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
