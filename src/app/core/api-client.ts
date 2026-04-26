import axios from 'axios';
// importing the library that allows to create axios instance to send
// HTTP requests from this Angular frontend to the Django backend

import { getAccessToken, removeAccessToken, saveAccessToken } from './auth-storage';

export const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  //   later we can use:apiClient.get('/products/');
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // this will allow the browser to include cookies in the requests, which is necessary for session-based authentication and also for the refresh token mechanism if we decide to use it in the future
  timeout: 10000, // 10 seconds timeout for all requests
});

// An interceptor is a function that runs automatically:

// before a request is sent
// after a response is received

// adding a request interceptor to include the access token in the Authorization header of every request
apiClient.interceptors.request.use(
  (config) => {
    // get the token from the local storage
    const token = getAccessToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  //   If something fails before sending request → pass error forward
  (error) => {
    return Promise.reject(error);
  },
);

// adding a response interceptor to handle 401 Unauthorized errors and try refreshing the session using the refresh token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('/users/refresh-token/')
    ) {
      originalRequest._retry = true;

      try {
        const response = await apiClient.post('/users/refresh-token/');
        const newAccessToken = response.data.access;

        saveAccessToken(newAccessToken);

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        removeAccessToken();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
