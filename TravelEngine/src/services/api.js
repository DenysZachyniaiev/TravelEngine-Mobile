import { Platform } from 'react-native';

const DEFAULT_BASE_URL =
  Platform.OS === 'android'
    ? 'https://10.0.2.2:7000/api'
    : 'https://localhost:7000/api';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || DEFAULT_BASE_URL;

function extractErrorMessage(data, fallbackMessage) {
  if (!data) {
    return fallbackMessage;
  }

  if (data.errors && typeof data.errors === 'object') {
    const messages = Object.values(data.errors).flat().filter(Boolean);
    if (messages.length > 0) {
      return messages.join('\n');
    }
  }

  return data.message || data.title || fallbackMessage;
}

async function apiFetch(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Brak połączenia z serwerem API.');
  }

  if (response.status === 204) {
    return null;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      extractErrorMessage(data, `Błąd żądania (${response.status})`)
    );
  }

  return data;
}

export function loginRequest(email, password) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim(),
      password,
    }),
  });
}

export function registerRequest(email, displayName, password) {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim(),
      displayName: displayName.trim(),
      password,
    }),
  });
}

export function logoutRequest(token) {
  return apiFetch('/auth/logout', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
