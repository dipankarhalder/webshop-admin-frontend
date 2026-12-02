import axios from "axios";
import type { AxiosError, AxiosRequestConfig } from "axios";
import { authRefresh, baseUrl } from "./endPoints";
import {
	clearAccessToken,
	getAccessToken,
	setAccessToken,
} from "./tokenStore";

interface RetryableRequestConfig extends AxiosRequestConfig {
	_retry?: boolean;
}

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

let refreshPromise: Promise<string | null> | null = null;

export async function refreshMemoryAccessToken(): Promise<string | null> {
	if (typeof window === "undefined") return null;
	if (refreshPromise) return refreshPromise;

	refreshPromise = axiosloginst
		.post(authRefresh, {})
		.then((res) => {
			const newAccessToken =
				res.data?.data?.accessToken || res.data?.data?.token || "";
			if (newAccessToken) {
				setAccessToken(newAccessToken);
				return newAccessToken;
			}
			clearAccessToken();
			return null;
		})
		.catch(() => {
			clearAccessToken();
			return null;
		})
		.finally(() => {
			refreshPromise = null;
		});

	return refreshPromise;
}

axiosmaininst.interceptors.request.use(
	async (config) => {
		if (typeof window !== "undefined") {
			let token = getAccessToken();
			if (!token) {
				token = (await refreshMemoryAccessToken()) || "";
			}
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
		}
		return config;
	},
	(error) => Promise.reject(error)
);

axiosmaininst.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const originalRequest = error.config as RetryableRequestConfig | undefined;
		if (
			typeof window !== "undefined" &&
			error.response?.status === 401 &&
			originalRequest &&
			!originalRequest._retry
		) {
			originalRequest._retry = true;
			const newToken = await refreshMemoryAccessToken();
			if (newToken) {
				originalRequest.headers = originalRequest.headers || {};
				originalRequest.headers.Authorization = `Bearer ${newToken}`;
				return axiosmaininst(originalRequest);
			}
			clearAccessToken();
		}

		return Promise.reject(error);
	}
);
