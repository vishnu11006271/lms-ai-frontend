import { create } from "zustand";
import type { AuthSession, User } from "@/types/auth";

interface AuthState {
  session: AuthSession | null;
  signIn: (user: User) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  signIn: (user) => set({ session: { user, accessToken: "frontend-demo-token" } }),
  signOut: () => set({ session: null }),
}));
