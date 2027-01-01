import axiosInstance from "./axios-instance";
import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { AuthResult, User } from "@/types/user";

export const register = async (body: { fullName: string; email: string; password: string }) =>
  (await publicAxios.post<ApiResponse<AuthResult>>(API.AUTH.REGISTER, body)).data;

export const login = async (body: { email: string; password: string }) =>
  (await publicAxios.post<ApiResponse<AuthResult>>(API.AUTH.LOGIN, body)).data;

// the user the saved log in belongs to
export const getMe = async () => (await axiosInstance.get<ApiResponse<User>>(API.AUTH.ME, { timeout: 5000 })).data;
