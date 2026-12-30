import NProgress from "nprogress";
import "nprogress/nprogress.css";

export class TopProgressUtil {
  public static Start() {
    NProgress.start();
  }

  public static Done() {
    NProgress.done();
  }

  public static Set(progress: number) {
    NProgress.set(progress);
  }

  public static Inc(amount?: number) {
    NProgress.inc(amount);
  }
}
