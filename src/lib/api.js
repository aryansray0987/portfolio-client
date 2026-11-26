const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'admin_token';

export const auth = {
  get() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set(token) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      /* storage unavailable */
    }
  },
  clear() {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* storage unavailable */
    }
  },
};

/**
 * Small fetch wrapper.
 *  - Prefixes the API base URL and /api
 *  - Attaches the admin JWT if present
 *  - Sends JSON (or FormData for uploads)
 *  - Throws an Error with the server's message on failure
 *  - On 401 from an admin route: clears the token and goes to the login page
 */
export async function api(path, { method = 'GET', body } = {}) {
  const headers = {};
  const token = auth.get();
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  const res = await fetch(`${BASE}/api${path}`, { method, headers, body: payload });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && path.startsWith('/admin')) {
      auth.clear();
      window.location.assign('/admin/login');
    }
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function uploadFile(file, folder = 'misc') {
  const form = new FormData();
  form.append('folder', folder); // must come before the file so multer sees it
  form.append('file', file);
  return api('/admin/upload', { method: 'POST', body: form });
}
