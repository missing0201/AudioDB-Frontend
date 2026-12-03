export class ApiError extends Error {
  constructor(status, body) {
    // Spring sends {message}, a flat {field: msg} map (400), Spring's default {error}, or nothing (401/403)
    const isFieldMap = status === 400 && body && !body.message && typeof body === 'object';
    super(body?.message ?? body?.error ?? (isFieldMap ? 'Please fix the highlighted fields' : `Request failed (${status})`));
    this.status = status;
    this.fieldErrors = isFieldMap ? body : {};
  }
}

export async function apiFetch(path, { token, method = 'GET', body, headers = {}, ...rest } = {}) {
  const h = { ...headers };
  if (token) h.Authorization = `Bearer ${token}`;
  if (body !== undefined && !(body instanceof FormData)) {
    h['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const res = await fetch(path, { method, headers: h, body, ...rest });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}