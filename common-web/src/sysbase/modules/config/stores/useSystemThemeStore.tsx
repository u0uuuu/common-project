import type { EditModalType } from "@/sysbase/common/components/page/TemplatePage";
import { create } from "zustand";

export interface SystemThemeStoreProps {
  systemTitle: string;
  systemIcon: string;
  primaryColor: string;
  darkMode: boolean;
  antdAmimation: boolean;
  pageAmimation?: string;
  buttonWave: boolean;
  borderRadius: number;
  elementGap: number;
  containerBorder?: string;
  containerBorderRadius?: number;
  containerBoxShadow?: string;
  containerBackground?: string;
  containerFilter?: string;
  headerHeight?: number;
  menuLayout: "Left" | "Left-Left" | "Left-Top" | "Top"; // 侧边、Drawer、双列、顶部、混合、全折叠
  menuTheme: "light" | "dark";
  menuWidth: number;
  menuCollapsedWidth: number;
  menuCollapsedButtonPosition: "Top" | "Middle" | "Bottom";
  menuAccordionMode: boolean;
  showTabbars: boolean;
  colorblindMode: boolean;
  showLocaleButton: boolean;
  showBreadcrumb: boolean;
  showTopProgressBar: boolean;
  showFooter: boolean;
  footerHeight?: number;
  watermark: string;
  deleteConfirmType: "pop" | "modal";
  editModalType: EditModalType;
}

export const useSystemThemeStore = create<SystemThemeStoreProps>(() => ({
  systemTitle: "通用管理系统",
  systemIcon:
    "https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg",
  primaryColor: "#00e5ff",
  darkMode: false,
  antdAmimation: true,
  pageAmimation: undefined,
  buttonWave: true,
  borderRadius: 10,
  elementGap: 12,
  containerBorder: "",
  containerBoxShadow: "",
  containerBackground: "",
  menuLayout: "Left",
  menuTheme: "light",
  menuWidth: 232,
  menuCollapsedWidth: 80,
  menuCollapsedButtonPosition: "Top",
  menuAccordionMode: false,
  showTabbars: true,
  colorblindMode: false,
  showLocaleButton: true,
  showBreadcrumb: true,
  showFooter: true,
  showTopProgressBar: true,
  watermark: "",
  deleteConfirmType: "pop",
  editModalType: "drawer",
}));

export const setSystemTheme = (theme: Partial<SystemThemeStoreProps>): void => {
  useSystemThemeStore.setState(theme);
};

// 切换主题状态
export const toggleTheme = (ele: HTMLElement) => {
  // 创建一个视图过渡动画，用于在切换深色模式时优化用户体验
  const transition = document.startViewTransition(() => {
    // 切换HTML文档的dark类，以激活或停用深色模式
    setSystemTheme({
      antdAmimation: false,
      darkMode: !useSystemThemeStore.getState().darkMode,
    });
  });

  // 当视图过渡动画执行完毕时执行以下代码
  transition.finished.then(() => {
    // setUiMotion(true);
    setSystemTheme({ antdAmimation: false });
  });

  // 当视图过渡动画准备就绪时执行以下代码
  transition.ready.then(() => {
    // 获取switch组件的DOM元素，用于计算过渡动画的起点
    const switchElement = ele;
    // 计算switch组件中心点的坐标
    const rect = switchElement?.getBoundingClientRect();
    const x = rect?.left + rect?.width / 2;
    const y = rect?.top + rect?.height / 2;
    // 计算过渡动画结束时的圆半径，确保覆盖整个视口
    const endRadius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    // 创建clipPath数组，定义了过渡动画的起始和结束形状
    const clipPath = [
      `circle(0 at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ];
    // 在HTML文档的根元素上启动一个动画，根据当前是否为深色模式来决定动画的方向
    document.documentElement.animate(
      {
        clipPath: clipPath,
      },
      {
        duration: 400, // 动画持续时间
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });
};
