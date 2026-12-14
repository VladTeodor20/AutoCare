export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "autocare_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

let onUnauthorized = () => {};

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

async function request(path, options = {}) {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    if (response.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Eroare server: ${response.status}`);
  }

  return response.status === 204 ? null : response.json();
}

export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

export function fetchMaintenanceTasks() {
  return request("/maintenanceTasks");
}

export function fetchMaintenanceTask(id) {
  return request(`/maintenanceTasks/${id}`);
}

export function fetchCategorii() {
  return request("/categorii");
}

export function createMaintenanceTask(task) {
  return request("/maintenanceTasks", {
    method: "POST",
    body: JSON.stringify(task),
  });
}

export function updateMaintenanceTask(id, changes) {
  return request(`/maintenanceTasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteMaintenanceTask(id) {
  return request(`/maintenanceTasks/${id}`, { method: "DELETE" });
}