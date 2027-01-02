import axiosInstance from "./axios-instance";
import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { Cart, CartItem } from "@/types/cart";

export const getCart = async () => (await axiosInstance.get<ApiResponse<Cart>>(API.CART.GET)).data;

export const addCartItem = async (item: CartItem) =>
  (await axiosInstance.post<ApiResponse<Cart>>(API.CART.ADD_ITEM, item)).data;

export const updateCartItem = async ({ productId, quantity }: CartItem) =>
  (await axiosInstance.patch<ApiResponse<Cart>>(API.CART.BY_PRODUCT(productId), { quantity })).data;

export const removeCartItem = async (productId: string) =>
  (await axiosInstance.delete<ApiResponse<Cart>>(API.CART.BY_PRODUCT(productId))).data;

export const setCartGift = async (isGift: boolean) =>
  (await axiosInstance.patch<ApiResponse<Cart>>(API.CART.GET, { isGift })).data;

// A product that is already in the cart keeps the higher quantity of the two.
export const mergeCart = async (items: CartItem[], isGift?: boolean) =>
  (await axiosInstance.post<ApiResponse<Cart>>(API.CART.MERGE, { items, isGift })).data;

// the cart of a visitor, worked out but not saved
export const previewCart = async (items: CartItem[], isGift: boolean) =>
  (await publicAxios.post<ApiResponse<Cart>>(API.CART.PREVIEW, { items, isGift })).data;
