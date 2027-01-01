"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { handleLogout } from "../actions/auth-action";
import { ROUTES } from "../routes";
import type { User } from "@/types/user";

interface AuthContextProps {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  initialUser: User | null;
  expired: boolean; // the backend refused the saved log in
}

export function AuthProvider({ children, initialUser, expired }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialUser);
  const router = useRouter();

  // Remove a refused log in, so the log in and sign up pages open again. A page cannot remove cookies while
  // it is being made, so it happens here.
  useEffect(() => {
    if (expired) handleLogout().catch(() => {});
  }, [expired]);

  const logout = async () => {
    await handleLogout();
    setUser(null);
    router.push(ROUTES.home);
    router.refresh();
  };

  return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
