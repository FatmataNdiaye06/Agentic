const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export async function apiRequest(path, user, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': user.id,
      'x-user-role': user.role,
      ...(options.headers || {})
    }
  });
  const body = await response.json();
  if (!response.ok) {
    const error = new Error(body.message || 'Une erreur est survenue.');
    error.status = response.status;
    throw error;
  }
  return body.data;
}
