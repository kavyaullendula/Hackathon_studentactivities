import { useState } from 'react';
import { LoginPage } from './components/login-page';
import { AdminDashboard } from './components/admin-dashboard';
import { StudentDashboard } from './components/student-dashboard';

export type UserRole = 'super-admin' | 'coordinator' | 'department-admin' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  class?: string;
  section?: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (user.role === 'student') {
    return <StudentDashboard user={user} onLogout={handleLogout} />;
  }

  return <AdminDashboard user={user} onLogout={handleLogout} />;
}
