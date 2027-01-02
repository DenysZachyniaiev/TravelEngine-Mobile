import { createContext, useContext, useEffect, useState } from 'react';
import {
  deleteAccountRequest,
  getProfileRequest,
  loginRequest,
  logoutRequest,
  registerRequest,
  updateProfileRequest,
} from '../services/api';
import {
  clearSession,
  loadSession,
  saveSession,
} from '../services/sessionStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const saved = loadSession();
    if (saved) {
      setToken(saved.token);
      setUser(saved.user);
    }
  }, []);

  async function login(email, password) {
    const data = await loginRequest(email, password);
    const profile = await getProfileRequest(data.accessToken);

    setToken(data.accessToken);
    setUser(profile);
    saveSession({ token: data.accessToken, user: profile });
    return data;
  }

  async function register(email, displayName, password) {
    await registerRequest(email, displayName, password);
  }

  async function updateProfile(updates) {
    const updated = await updateProfileRequest(token, updates);
    setUser(updated);
    saveSession({ token, user: updated });
    return updated;
  }

  async function deleteAccount() {
    await deleteAccountRequest(token);
    clearSession();
    setToken(null);
    setUser(null);
  }

  async function logout() {
    try {
      if (token) {
        await logoutRequest(token);
      }
    } catch {
      // Clear local session even if the server request fails.
    } finally {
      clearSession();
      setToken(null);
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        updateProfile,
        deleteAccount,
        logout,
      }}
    >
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
