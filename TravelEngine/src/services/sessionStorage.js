const STORAGE_KEY = 'travelengine_session';
const SESSION_DURATION_MS = 30 * 60 * 1000;

function getStorage() {
  if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
    return globalThis.localStorage;
  }
  return null;
}

export function saveSession({ token, user }) {
  const storage = getStorage();
  if (!storage || !token || !user) {
    return;
  }

  const payload = {
    token,
    user,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  };

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or access errors.
  }
}

export function loadSession() {
  const storage = getStorage();
  if (!storage) {
    return null;
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    if (!parsed?.token || !parsed?.user || !parsed?.expiresAt) {
      clearSession();
      return null;
    }

    if (Date.now() >= parsed.expiresAt) {
      clearSession();
      return null;
    }

    return {
      token: parsed.token,
      user: parsed.user,
    };
  } catch {
    clearSession();
    return null;
  }
}

export function clearSession() {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
