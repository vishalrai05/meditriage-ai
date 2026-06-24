import { api } from "@/lib/api/axios";
import type { User } from "@/lib/api/types";

type AuthResponse = {
  user: User;
};

export function register(payload: { name: string; email: string; password: string }) {
  return api.post<AuthResponse>("/auth/register", payload).then((response) => response.data);
}

export function login(payload: { email: string; password: string }) {
  return api.post<AuthResponse>("/auth/login", payload).then((response) => response.data);
}

export function logout() {
  return api.post<{ message: string }>("/auth/logout").then((response) => response.data);
}

export function getMe() {
  return api.get<AuthResponse>("/auth/me").then((response) => response.data);
}
