import axios from "axios";
import { deleteCookie, setCookie } from "cookies-next";
import { authRefresh, baseUrl } from "./endPoints";

const extractRawToken = (storedValue) => {
  if (!storedValue) return "";
  return storedValue.startsWith("token=") ? storedValue.slice(6) : storedValue;
};

export const axiosloginst = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
});
axiosloginst.defaults.headers.common["Content-Type"] = "application/json";

export const axiosmaininst = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
});
axiosmaininst.defaults.headers.common["Content-Type"] = "application/json";

axiosmaininst.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("token");
      const rawToken = extractRawToken(storedToken);
      if (rawToken) {
        config.headers.Authorization = `Bearer ${rawToken}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

axiosmaininst.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (
      typeof window !== "undefined" &&
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((newToken) => {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosmaininst(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const res = await axiosloginst.post(authRefresh, { refreshToken });
        const newAccessToken = res.data?.data?.accessToken || res.data?.data?.token;
        const newRefreshToken = res.data?.data?.refreshToken;

        if (newAccessToken) {
          localStorage.setItem("token", newAccessToken);
          setCookie("token", newAccessToken);
          if (newRefreshToken) {
            localStorage.setItem("refreshToken", newRefreshToken);
          }
          processQueue(null, newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return axiosmaininst(originalRequest);
        }
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        deleteCookie("token");
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
