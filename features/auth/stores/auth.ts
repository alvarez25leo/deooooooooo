"use client";

import { create } from "zustand";
import { devtools } from "zustand/middleware";

type AuthState = {
  startedFromAuth: boolean;
  setStartedFromAuth: (v: boolean) => void;
  reset: () => void;
};

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      startedFromAuth: false,
      setStartedFromAuth: (v) => set({ startedFromAuth: v }),
      reset: () => set({ startedFromAuth: false }),
    }),
    { name: "auth" },
  ),
);
