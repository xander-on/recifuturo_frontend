
import axios from "axios";
import { envs } from "./envs";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";


export const backendApi = axios.create({
  baseURL: envs.backendApiUrl,
});

backendApi.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

backendApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      useAuthStore.getState().logout();

      if (window.location.pathname !== "/login") {
        const redirect = encodeURIComponent(
          window.location.pathname + window.location.search,
        );

        window.location.assign(`/login?redirect=${redirect}`);
      }
    }

    return Promise.reject(error);
  },
);