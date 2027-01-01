export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: "admin" | "user";
}

// sign up and log in both return this
export interface AuthResult {
  user: User;
  token: string;
}
