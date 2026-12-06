import { createContext, useContext, useState } from 'react';
import { loginRequest, registerRequest } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  function applyAuthResponse(data, fallbackEmail) {
    const profile = data.user ?? data;

    setToken(data.token ?? null);
    setUser({
      email: profile.email ?? fallbackEmail.trim().toLowerCase(),
      username: profile.username ?? null,
      firstName: profile.firstName ?? '',
      lastName: profile.lastName ?? '',
      role: profile.role ?? null,
    });
  }

  async function login(email, password) {
    const data = await loginRequest(email, password);
    applyAuthResponse(data, email);
    return data;
  }

  async function register({ firstName, lastName, email, password }) {
    const data = await registerRequest({
      firstName,
      lastName,
      email,
      password,
    });
    applyAuthResponse(data, email);
    return data;
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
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
