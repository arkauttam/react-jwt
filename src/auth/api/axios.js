import axios from "axios";
import { store } from "../../store/auth";
import { setCredentials, clearAuth } from "../../features/auth/authSlice";
import { refreshAccess } from "./authApi";

const baseURL = `${import.meta.env.VITE_API_URL}/api/`;

// Public client
export const axiosPublic = axios.create({
  baseURL,
  withCredentials: true,
});

// Protected client
export const axiosProtected = axios.create({
  baseURL,
  withCredentials: true,
});

// Attach access token to requests
axiosProtected.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ----- Refresh queue -----
let isRefreshing = false;
let subscribers = [];

const subscribe = (cb) => subscribers.push(cb);
const notify = (token) => {
  subscribers.forEach((cb) => cb(token));
  subscribers = [];
};

axiosProtected.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (
      error.response?.status === 401 &&
      !original._retry &&
      !original.url.includes("/accounts/token/refresh/")
    ) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          subscribe((token) => {
            if (!token) return reject(error);
            original.headers.Authorization = `Bearer ${token}`;
            resolve(axiosProtected(original));
          });
        });
      }

      isRefreshing = true;
      try {
        // Call refresh endpoint; cookie will be sent automatically
        const data = await refreshAccess();
        const newToken = data.access;

        // Update store
        store.dispatch(setCredentials({ access: newToken, user: data.user || null }));

        // Notify all queued requests
        notify(newToken);

        // Retry original request
        original.headers.Authorization = `Bearer ${newToken}`;
        return axiosProtected(original);
      } catch (err) {
        notify(null);
        store.dispatch(clearAuth());
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
