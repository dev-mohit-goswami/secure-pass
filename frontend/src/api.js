
const baseURL = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'pg-token';

// Get the saved login token
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Save or remove the login token
export const setToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
};

// Common function to send API requests
async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json'
  };

  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(baseURL + path, {
      ...options,
      headers
    });
  } catch (error) {
    throw new Error(
      'Cannot connect to the server. Please start the Spring Boot backend.'
    );
  }

  // Check if the login session has expired
  if (response.status === 401 && token && !path.startsWith('/auth/login')) {
    setToken(null);
    window.dispatchEvent(new Event('pg-unauthorized'));
  }

  // Handle API errors
  if (!response.ok) {
    let message = 'Something went wrong. Please try again.';

    try {
      const data = await response.json();

      if (data.message) {
        message = data.message;
      }
    } catch (error) {
      // Keep the default error message
    }

    throw Object.assign(new Error(message), {
      status: response.status
    });
  }

  // Return null for an empty response
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Create request data in JSON format
const createRequest = (method, body) => ({
  method,
  body: JSON.stringify(body)
});

// Authentication APIs
export const api = {
  register: (data) => request('/auth/register', createRequest('POST', data)),

  login: (data) => request('/auth/login', createRequest('POST', data)),

  me: () => request('/auth/me'),

  updateProfile: (data) => request('/auth/me', createRequest('PUT', data)),

  changePassword: (data) =>
    request('/auth/password', createRequest('PUT', data)),

  deleteAccount: () =>
    request('/auth/me', { method: 'DELETE' })
};

// Password history APIs
export const saveScore = (data) =>
  request('/history', createRequest('POST', data));

export const getHistory = () =>
  request('/history');

export const clearHistory = () =>
  request('/history', { method: 'DELETE' });

// Contact API
export const sendContact = (data) =>
  request('/contact', createRequest('POST', data));
