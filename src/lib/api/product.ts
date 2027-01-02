import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { ProductCard, ProductDetail, ProductFilters } from "@/types/product";

// One page of the catalogue. Several values of one filter are sent as "pottery,dhaka".
export const getProducts = async (params: Record<string, string | number | undefined>) =>
  (await publicAxios.get<ApiResponse<ProductCard[]>>(API.PRODUCT.LIST, { params })).data;

export const getProductFilters = async () =>
  (await publicAxios.get<ApiResponse<ProductFilters>>(API.PRODUCT.FILTERS)).data;

export const getProductBySlug = async (slug: string) =>
  (await publicAxios.get<ApiResponse<ProductDetail>>(API.PRODUCT.BY_SLUG(slug))).data;

// Several products, in the given order. One that is not in the shop any more is left out.
export async function getProductsBySlugs(slugs: string[]): Promise<ProductCard[]> {
  const results = await Promise.allSettled(slugs.map(getProductBySlug));
  const found = results.flatMap((result) => (result.status === "fulfilled" ? [result.value.data] : []));
  const failed = results.find((result) => result.status === "rejected");
  if (found.length === 0 && failed) throw failed.reason;
  return found;
}

// popular products that are in stock, without the ones in "exclude"
export const getSuggestions = async (exclude: string[], limit = 4) =>
  (
    await publicAxios.get<ApiResponse<ProductCard[]>>(API.PRODUCT.SUGGESTIONS, {
      params: { exclude: exclude.join(",") || undefined, limit },
    })
  ).data;
