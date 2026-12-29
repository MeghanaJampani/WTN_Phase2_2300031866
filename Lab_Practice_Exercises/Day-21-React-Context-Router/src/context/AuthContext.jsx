import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (!email.trim() || password.trim().length < 4) {
      return { ok: false, message: 'Enter a valid email and password (min 4 characters).' };
    }
    const name = email.split('@')[0].replace(/[._-]/g, ' ');
    setUser({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: email.trim().toLowerCase(),
      role: 'STUDENT',
      rollNumber: 'CS2024001',
    });
    return { ok: true };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
