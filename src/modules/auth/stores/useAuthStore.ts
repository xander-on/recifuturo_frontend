import { create } from "zustand";
import { persist } from "zustand/middleware";

import { decodeJwt, normalizeRoles } from "../helpers/jwt";

export interface AuthUser {
  id: string;
  email: string;
  roles: string[];
}

interface AuthState {
  token: string | null;
  expiration: string | null;
  user: AuthUser | null;
  setSession: (token: string, expiration: string) => void;
  logout: () => void;
}

const buildUser = (token: string): AuthUser | null => {
  const payload = decodeJwt(token);

  if (!payload) return null;

  return {
    id: payload.sub ?? "",
    email: payload.email ?? "",
    roles: normalizeRoles(payload.roles),
  };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      expiration: null,
      user: null,

      setSession: (token, expiration) =>
        set({ token, expiration, user: buildUser(token) }),

      logout: () => set({ token: null, expiration: null, user: null }),
    }),
    { name: "recifuturo-auth" },
  ),
);

export const isSessionActive = (
  state: Pick<AuthState, "token" | "expiration">,
) => {
  if (!state.token || !state.expiration) return false;
  return new Date(state.expiration).getTime() > Date.now();
};

export const hasAnyRole = (user: AuthUser | null, allowed: string[]) =>
  !!user && user.roles.some((role) => allowed.includes(role));
