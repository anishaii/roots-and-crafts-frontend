import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { ProductCard } from "@/types/product";

export const getProductBySlug = async (slug: string) =>
  (await publicAxios.get<ApiResponse<ProductCard>>(API.PRODUCT.BY_SLUG(slug))).data;

// Several products, in the given order. One that is not in the shop any more is left out.
export async function getProductsBySlugs(slugs: string[]): Promise<ProductCard[]> {
  const results = await Promise.allSettled(slugs.map(getProductBySlug));
  const found = results.flatMap((result) => (result.status === "fulfilled" ? [result.value.data] : []));
  const failed = results.find((result) => result.status === "rejected");
  if (found.length === 0 && failed) throw failed.reason;
  return found;
}
