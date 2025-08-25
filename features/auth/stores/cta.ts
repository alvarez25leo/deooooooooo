"use client";

import { create } from "zustand";
import { devtools } from "zustand/middleware";

type CtaState = {
  startedFromCta: boolean;
  setStartedFromCta: (v: boolean) => void;
  reset: () => void;
};

export const useCtaStore = create<CtaState>()(
  devtools(
    (set) => ({
      startedFromCta: false,
      setStartedFromCta: (v) => set({ startedFromCta: v }),
      reset: () => set({ startedFromCta: false }),
    }),
    { name: "cta" }
  )
);
