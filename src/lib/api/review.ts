import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { Review } from "@/types/review";

const REVIEWS_PER_PAGE = 6;

export const getReviews = async (slug: string, page = 1) =>
  (
    await publicAxios.get<ApiResponse<Review[]>>(API.PRODUCT.REVIEWS(slug), {
      params: { page, limit: REVIEWS_PER_PAGE },
    })
  ).data;
