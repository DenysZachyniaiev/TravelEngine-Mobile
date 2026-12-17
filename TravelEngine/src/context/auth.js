import { createContext, useContext, useState } from 'react';
import {
  loginRequest,
  logoutRequest,
  registerRequest,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  async function login(email, password) {
    const data = await loginRequest(email, password);
    setToken(data.accessToken);
    setUser({
      email: email.trim().toLowerCase(),
    });
    return data;
  }

  async function register(email, displayName, password) {
    await registerRequest(email, displayName, password);
  }

  async function logout() {
    try {
      if (token) {
        await logoutRequest(token);
      }
    } catch {
      // Clear local session even if the server request fails.
    } finally {
      setToken(null);
      setUser(null);
    }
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
