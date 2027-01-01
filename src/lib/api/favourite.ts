import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";

export const getFavouriteIds = async () => (await axiosInstance.get<ApiResponse<string[]>>(API.FAVOURITE.IDS)).data;

export const addFavourite = async (productId: string) =>
  (await axiosInstance.post<ApiResponse<null>>(API.FAVOURITE.BY_PRODUCT(productId))).data;

export const removeFavourite = async (productId: string) =>
  (await axiosInstance.delete<ApiResponse<null>>(API.FAVOURITE.BY_PRODUCT(productId))).data;
