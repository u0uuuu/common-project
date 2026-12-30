import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { SysLoginVO } from "../types/SysLoginVO";
import { useSysNavStore } from "../../permission/module/stores/SysNavStore";

export const useSysAuthStore = create<Partial<SysLoginVO>>()(
  subscribeWithSelector(() => ({})),
);

export const setSysAuth = (authInfo: Partial<SysLoginVO>): void => {
  // 设置新的认证状态
  useSysAuthStore.setState(authInfo);

  // 保存认证状态
  localStorage.setItem("Auth", JSON.stringify(authInfo));

  // 刷新菜单
  useSysNavStore.getState().updateMenuInfo(authInfo.menus ?? []);
};

const authInfo: SysLoginVO = JSON.parse(localStorage.getItem("Auth") ?? "{}");
setSysAuth(authInfo);
useSysNavStore.getState().updateMenuInfo(authInfo.menus ?? []);

// useSysAuthStore.subscribe(
//   (state) => state.menus,
//   (menu) => {
//     console.log("menu", menu);
//   },
// );
