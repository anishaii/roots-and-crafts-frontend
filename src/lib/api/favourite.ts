import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { ProductCard } from "@/types/product";

// newest first
export const getFavourites = async (page: number) =>
  (await axiosInstance.get<ApiResponse<ProductCard[]>>(API.FAVOURITE.LIST, { params: { page, limit: 12 } })).data;

export const getFavouriteIds = async () => (await axiosInstance.get<ApiResponse<string[]>>(API.FAVOURITE.IDS)).data;

export const addFavourite = async (productId: string) =>
  (await axiosInstance.post<ApiResponse<null>>(API.FAVOURITE.BY_PRODUCT(productId))).data;

export const removeFavourite = async (productId: string) =>
  (await axiosInstance.delete<ApiResponse<null>>(API.FAVOURITE.BY_PRODUCT(productId))).data;
