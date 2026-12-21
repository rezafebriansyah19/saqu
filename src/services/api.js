const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/+$/, '');

export function getApiUrl(endpoint) {
  return `${API_BASE_URL}/${endpoint.replace(/^\/+/, '')}`;
}

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(getApiUrl(endpoint), {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request gagal (${response.status})`);
  }

  return response.json();
}
