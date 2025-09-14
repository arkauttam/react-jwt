import axios from "axios";
import { setCredentials, logout } from "../../features/auth/authSlice";
import { refreshToken as callRefresh } from "./authApi";
import { store } from "../../store/auth/auth";

const baseURL = `${import.meta.env.VITE_API_URL}/api/`;

export const axiosPublic = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

export const axiosMultipart = axios.create({
  baseURL,
  headers: { "Content-Type": "multipart/form-data" },
});

export const axiosProtected = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

axiosProtected.interceptors.request.use((config) => {
  const token = store.getState()?.auth?.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosProtected.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (
      error.response &&
      [401, 403].includes(error.response.status) &&
      !original._retry
    ) {
      original._retry = true;
      const refresh = store.getState()?.auth?.refreshToken;
      if (!refresh) {
        store.dispatch(logout());
        return Promise.reject(error);
      }
      try {
        const data = await callRefresh(refresh);
        store.dispatch(setCredentials(data));
        original.headers.Authorization = `Bearer ${data.access}`;
        return axiosProtected(original);
      } catch (err) {
        store.dispatch(logout());
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);
