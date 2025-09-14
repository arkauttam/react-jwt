import axios from 'axios';
import { refreshAccess } from './authApi';
import { setCredentials, clearAuth } from '../../features/auth/authSlice';
import { store } from '../../store/auth';

const baseURL = `${import.meta.env.VITE_API_URL}/api/`;

export const axiosPublic = axios.create({ baseURL, withCredentials: true });

export const axiosProtected = axios.create({ baseURL, withCredentials: true });

axiosProtected.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let isRefreshing = false;
let subscribers = [];

const subscribe = (cb) => subscribers.push(cb);
const notify = (token) => { subscribers.forEach((cb) => cb(token)); subscribers = []; };

axiosProtected.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (
      error?.response?.status === 401 &&
      !original._retry &&
      !original.url.includes('/accounts/token/refresh/')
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
        const data = await refreshAccess();
        const newToken = data.access;
        store.dispatch(setCredentials({ access: newToken, user: data.user || null }));
        notify(newToken);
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
