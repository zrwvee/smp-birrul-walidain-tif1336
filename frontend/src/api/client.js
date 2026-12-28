const API_URL = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

export function getToken() {
  return localStorage.getItem("smpbw_access_token");
}

export function setTokens(access, refresh) {
  localStorage.setItem("smpbw_access_token", access);
  if (refresh) localStorage.setItem("smpbw_refresh_token", refresh);
}

export function clearTokens() {
  localStorage.removeItem("smpbw_access_token");
  localStorage.removeItem("smpbw_refresh_token");
}

export async function apiFetch(endpoint, options = {}) {
  const { publicRequest, ...requestOptions } = options;
  if (!API_URL) throw new Error("VITE_API_URL belum diatur.");
  const token =
    publicRequest || !endpoint.startsWith("/kelola/") ? null : getToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...requestOptions,
    headers,
  });

  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(data.detail || "Terjadi kesalahan saat memuat data.");
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
