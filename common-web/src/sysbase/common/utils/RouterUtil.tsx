import type { NavigateFunction } from "react-router-dom";

export class RouterUtil {
  public static navigate: NavigateFunction | null = null;

  public static setRouterNavigate(fn: NavigateFunction) {
    if (RouterUtil.navigate != fn) {
      RouterUtil.navigate = fn;
    }
  }

  public static push(path: string, state?: unknown) {
    RouterUtil.navigate?.(path, {
      state,
    });
  }

  public static replace(path: string, state?: unknown) {
    RouterUtil.navigate?.(path, {
      replace: true,
      state,
    });
  }

  public static back() {
    RouterUtil.navigate?.(-1);
  }

  public static forward() {
    RouterUtil.navigate?.(1);
  }

  public static go(delta: number) {
    RouterUtil.navigate?.(delta);
  }

  public static isReady() {
    return RouterUtil.navigate !== null;
  }
}
