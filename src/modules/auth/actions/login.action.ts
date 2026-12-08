import { backendApi } from "@/config/api/backend-api";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  expiration: string;
}

export const loginAction = async (payload: LoginRequest) => {
  const { data } = await backendApi.post<LoginResponse>("/auth/login", payload);
  return data;
};
