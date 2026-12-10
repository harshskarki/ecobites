const isLocal =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

const API_BASE_URL = isLocal
  ? "http://localhost:5000/api"
  : "https://ecobites-chi.vercel.app/api";

// Get saved authentication token
function getToken() {
  return localStorage.getItem("token");
}

// Get saved user object
function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

// Clear session and redirect to login
function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// Helper to safely format request bodies
function prepareBody(body) {
  if (body === undefined || body === null) return undefined;
  return body instanceof FormData ? body : JSON.stringify(body);
}

// Reusable API request function
async function apiRequest(endpoint, options = {}) {
  const token = getToken();
  const isFormData = options.body instanceof FormData;
  const hasBody = options.body !== undefined && options.body !== null;

  const headers = {
    ...(hasBody && !isFormData ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const fetchOptions = {
    ...options,
    headers,
  };

  if (!hasBody) {
    delete fetchOptions.body;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, fetchOptions);
    const data = await response.json().catch(() => ({}));

    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("user");
    }

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  } catch (error) {
    console.error("EcoBite API Error:", error);
    throw error;
  }
}

// Reusable API methods
const EcoBiteAPI = {
  baseUrl: API_BASE_URL,

  get: (endpoint) => apiRequest(endpoint, { method: "GET" }),

  post: (endpoint, body) =>
    apiRequest(endpoint, {
      method: "POST",
      body: prepareBody(body),
    }),

  put: (endpoint, body) =>
    apiRequest(endpoint, {
      method: "PUT",
      body: prepareBody(body),
    }),

  patch: (endpoint, body) =>
    apiRequest(endpoint, {
      method: "PATCH",
      body: prepareBody(body),
    }),

  delete: (endpoint) => apiRequest(endpoint, { method: "DELETE" }),

  getToken,
  getSavedUser,
  logout: logoutUser,
};

window.EcoBiteAPI = EcoBiteAPI;