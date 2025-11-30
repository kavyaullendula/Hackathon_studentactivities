import { useState } from 'react';
import { Shield, UserCircle2, Lock, Mail, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { User, UserRole } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

// Mock users for demo
const mockUsers = {
  'admin@school.edu': {
    password: 'admin123',
    user: {
      id: '1',
      name: 'Dr. Sarah Anderson',
      email: 'admin@school.edu',
      role: 'super-admin' as UserRole,
      department: 'Administration'
    }
  },
  'coordinator@school.edu': {
    password: 'coord123',
    user: {
      id: '2',
      name: 'Prof. Michael Roberts',
      email: 'coordinator@school.edu',
      role: 'coordinator' as UserRole,
      department: 'Sports'
    }
  },
  'student@school.edu': {
    password: 'student123',
    user: {
      id: '101',
      name: 'Emma Johnson',
      email: 'student@school.edu',
      role: 'student' as UserRole,
      class: '10th Grade',
      section: 'A'
    }
  }
};

export function LoginPage({ onLogin }: LoginPageProps) {
  const [loginType, setLoginType] = useState<'admin' | 'student'>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [show2FA, setShow2FA] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const userCredentials = mockUsers[email as keyof typeof mockUsers];
    
    if (!userCredentials || userCredentials.password !== password) {
      setError('Invalid email or password');
      return;
    }

    // For demo purposes, skip 2FA
    // In production, you would verify OTP here
    onLogin(userCredentials.user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="text-white space-y-6 hidden md:block">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-purple-600" />
            </div>
            <div>
              <h1 className="text-4xl">Achievement</h1>
              <h1 className="text-4xl">Management System</h1>
            </div>
          </div>
          <p className="text-xl text-blue-100">
            Track, manage, and showcase student excellence beyond academics
          </p>
          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <div className="text-lg">Secure Access</div>
                <div className="text-sm text-blue-100">Multi-role authentication</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <UserCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-lg">Comprehensive Tracking</div>
                <div className="text-sm text-blue-100">Monitor all extracurricular activities</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to continue to your account</p>
          </div>

          {/* Login Type Toggle */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => {
                setLoginType('admin');
                setEmail('');
                setPassword('');
                setError('');
              }}
              className={`flex-1 py-3 rounded-lg transition-all ${
                loginType === 'admin'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Shield className="w-5 h-5 inline-block mr-2" />
              Admin
            </button>
            <button
              onClick={() => {
                setLoginType('student');
                setEmail('');
                setPassword('');
                setError('');
              }}
              className={`flex-1 py-3 rounded-lg transition-all ${
                loginType === 'student'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <UserCircle2 className="w-5 h-5 inline-block mr-2" />
              Student
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3 rounded-lg text-white transition-colors ${
                loginType === 'admin'
                  ? 'bg-blue-500 hover:bg-blue-600'
                  : 'bg-purple-500 hover:bg-purple-600'
              }`}
            >
              Sign In
            </button>

            <div className="text-center">
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot Password?
              </a>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Demo Credentials:</p>
            <div className="text-xs space-y-1 text-gray-500">
              <div>Admin: admin@school.edu / admin123</div>
              <div>Coordinator: coordinator@school.edu / coord123</div>
              <div>Student: student@school.edu / student123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
