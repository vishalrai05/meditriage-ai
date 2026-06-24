"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getApiErrorMessage } from "@/lib/api/axios";
import * as authApi from "@/lib/api/auth";
import type { User } from "@/lib/api/types";

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  login: (payload: { email: string; password: string }) => Promise<User>;
  register: (payload: { name: string; email: string; password: string }) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<User | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const refreshUser = useCallback(async () => {
    try {
      const data = await authApi.getMe();
      setUser(data.user);
      return data.user;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const foundUser = await refreshUser();
      if (active) {
        setUser(foundUser);
        setIsLoading(false);
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, [refreshUser]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      refreshUser,
      login: async (payload) => {
        const data = await authApi.login(payload);
        setUser(data.user);
        return data.user;
      },
      register: async (payload) => {
        const data = await authApi.register(payload);
        setUser(data.user);
        return data.user;
      },
      logout: async () => {
        try {
          await authApi.logout();
        } catch (error) {
          throw new Error(getApiErrorMessage(error));
        } finally {
          setUser(null);
          if (pathname !== "/login") {
            router.push("/login");
          }
        }
      }
    }),
    [isLoading, pathname, refreshUser, router, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
