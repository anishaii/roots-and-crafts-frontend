// Same shape for every backend response (roots-and-crafts-backend/src/utils/api-response.util.ts)
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

// What server actions hand back to client components
export interface ActionResult<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}
