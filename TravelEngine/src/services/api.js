import { Platform } from 'react-native';

const DEFAULT_BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5011/api'
    : 'http://localhost:5011/api';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || DEFAULT_BASE_URL;

async function postJson(path, body, fallbackErrorPrefix) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Brak połączenia z serwerem API.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `${fallbackErrorPrefix} (${response.status})`,
    );
  }

  return data;
}

export function loginRequest(email, password) {
  return postJson(
    '/auth/login',
    {
      email: email.trim().toLowerCase(),
      password,
    },
    'Błąd logowania',
  );
}

export function registerRequest({ firstName, lastName, email, password }) {
  return postJson(
    '/auth/register',
    {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      password,
    },
    'Błąd rejestracji',
  );
}
