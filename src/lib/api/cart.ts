import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { Cart, CartItem } from "@/types/cart";

export const getCart = async () => (await axiosInstance.get<ApiResponse<Cart>>(API.CART.GET)).data;

export const addCartItem = async (item: CartItem) =>
  (await axiosInstance.post<ApiResponse<Cart>>(API.CART.ADD_ITEM, item)).data;

// A product that is already in the cart keeps the higher quantity of the two.
export const mergeCart = async (items: CartItem[]) =>
  (await axiosInstance.post<ApiResponse<Cart>>(API.CART.MERGE, { items })).data;
