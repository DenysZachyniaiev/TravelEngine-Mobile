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

export function getProfileRequest(token) {
  return apiFetch('/profiles/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export function updateProfileRequest(token, updates) {
  return apiFetch('/profiles/me', {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      displayName: updates.displayName.trim(),
      isPublic: Boolean(updates.isPublic),
    }),
  });
}

export function getPublicProfilesRequest(token, page = 1, pageSize = 20) {
  return apiFetch(`/profiles?page=${page}&pageSize=${pageSize}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export function getProfileTripsRequest(token, userId, page = 1, pageSize = 20) {
  return apiFetch(`/profiles/${userId}/trips?page=${page}&pageSize=${pageSize}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function deleteAccountRequest(_token) {
  // Placeholder until DELETE /api/profiles/me is available in the API.
}

export async function getTravelStatsRequest(_token) {
  return {
    totalTrips: 12,
    countriesVisited: 7,
    citiesVisited: 19,
    totalDays: 54,
    totalDistanceKm: 14820,
    favoriteDestination: 'Włochy',
    longestTripDays: 14,
    regions: [
      { name: 'Europa', trips: 9 },
      { name: 'Azja', trips: 2 },
      { name: 'Ameryka Północna', trips: 1 },
    ],
  };
}
