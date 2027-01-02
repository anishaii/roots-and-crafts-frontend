import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { Maker } from "@/types/maker";

export const getMakerBySlug = async (slug: string) =>
  (await publicAxios.get<ApiResponse<Maker>>(API.MAKER.BY_SLUG(slug))).data;
