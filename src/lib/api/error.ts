import axios from "axios";

// The backend always answers errors as { success: false, message }. Use that message when there is one.
export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.data?.message) return String(error.response.data.message);
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return "The server took too long to answer. Please try again.";
    }
    if (error.code === "ECONNREFUSED" || error.code === "ERR_NETWORK") {
      return "Cannot reach the server. Is the backend running?";
    }
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

// true when the backend no longer accepts the log in, for example after 7 days
export const isLoginExpired = (error: unknown) => axios.isAxiosError(error) && error.response?.status === 401;

// For a page about one thing. "missing": there is no such thing, so the page answers "not found".
// null: the backend is down.
export async function loadOne<T>(request: Promise<{ data: T }>): Promise<T | "missing" | null> {
  try {
    return (await request).data;
  } catch (error) {
    return axios.isAxiosError(error) && error.response?.status === 404 ? "missing" : null;
  }
}
