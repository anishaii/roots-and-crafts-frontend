import publicAxios from "./public-axios";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";

export const joinJournal = async (email: string) =>
  (await publicAxios.post<ApiResponse<null>>(API.SUBSCRIBER, { email })).data;
