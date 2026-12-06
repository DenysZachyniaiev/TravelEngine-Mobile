import { createContext, useContext, useState } from 'react';
import { loginRequest } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  async function login(email, password) {
    const data = await loginRequest(email, password);
    const profile = data.user ?? data;

    setToken(data.token ?? null);
    setUser({
      email: profile.email ?? email.trim().toLowerCase(),
      username: profile.username ?? null,
      firstName: profile.firstName ?? '',
      lastName: profile.lastName ?? '',
      role: profile.role ?? null,
    });
    return data;
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
