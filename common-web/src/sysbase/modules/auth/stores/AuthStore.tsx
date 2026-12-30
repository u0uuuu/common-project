import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { LoginVO } from "../types/LoginVO";
import { useSysNavStore } from "../../permission/function/stores/SysNavStore";

export const useAuthStore = create<Partial<LoginVO>>()(
  subscribeWithSelector(() => ({})),
);

export const setAuth = (authInfo: Partial<LoginVO>): void => {
  // 设置新的认证状态
  useAuthStore.setState(authInfo);

  // 保存认证状态
  localStorage.setItem("Auth", JSON.stringify(authInfo));

  // 刷新菜单
  useSysNavStore.getState().updateMenuInfo(authInfo.menus ?? []);
};

const authInfo: LoginVO = JSON.parse(localStorage.getItem("Auth") ?? "{}");
setAuth(authInfo);
useSysNavStore.getState().updateMenuInfo(authInfo.menus ?? []);

// useAuthStore.subscribe(
//   (state) => state.menus,
//   (menu) => {
//     console.log("menu", menu);
//   },
// );
