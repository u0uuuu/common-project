import { lazy } from "react";
import type { SysLoginVO } from "../types/SysLoginVO";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";

const Login1 = lazy(() => import("../components/Login1"));
const Login2 = lazy(() => import("../components/Login2"));
const Login3 = lazy(() => import("../components/Login3"));
const Login4 = lazy(() => import("../components/Login4"));
const Login5 = lazy(() => import("../components/Login5"));
const Login6 = lazy(() => import("../components/Login6"));
const Login7 = lazy(() => import("../components/Login7"));
const Login8 = lazy(() => import("../components/Login8"));

const LoginPageMap = {
  "1": Login1,
  "2": Login2,
  "3": Login3,
  "4": Login4,
  "5": Login5,
  "6": Login6,
  "7": Login7,
  "8": Login8,
  railway: Login2,
} as const;

export class SysLoginUtil {
  /**
   * 根据style获取不同的登录页
   */
  public static GetPage(style: string) {
    return LoginPageMap[style as keyof typeof LoginPageMap] ?? Login2;
  }

  /**
   * 保存认证信息到LocalStorage
   */
  public static SaveAuthInfo(authInfo: SysLoginVO) {
    localStorage.setItem("Auth", JSON.stringify(authInfo));
  }

  /**
   * 退出登录
   */
  public static Logout() {
    localStorage.removeItem("Auth");
    RouterUtil.push("/login");
  }
}
