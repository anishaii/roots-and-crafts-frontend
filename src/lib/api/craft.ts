import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { Craft, CraftDetail } from "@/types/craft";

export const getCrafts = async () => (await publicAxios.get<ApiResponse<Craft[]>>(API.CRAFT.LIST)).data;

export const getCraftBySlug = async (slug: string) =>
  (await publicAxios.get<ApiResponse<CraftDetail>>(API.CRAFT.BY_SLUG(slug))).data;
