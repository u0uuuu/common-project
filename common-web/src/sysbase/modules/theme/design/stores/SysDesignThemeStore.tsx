import type { ConfigProviderProps } from "antd";
import { create } from "zustand";

export interface SysDesignThemeStoreProps {
  theme?: ConfigProviderProps["theme"];
  setTheme: (theme: ConfigProviderProps["theme"]) => void;
}

export const useSysDesignThemeStore = create<SysDesignThemeStoreProps>(
  (set) => ({
    theme: {},
    setTheme: (v) => set({ theme: v }),
  }),
);
