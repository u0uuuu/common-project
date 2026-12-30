import { RouterProvider } from "react-router-dom";
import rootRoutes from "../routes/rootRoutes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConfigProvider, theme } from "antd";
import zhCN from "antd/es/locale/zh_CN"; // 导入中文语言包
import "dayjs/locale/zh-cn";
import "../sysbase/locale/config/i18n";
import "./App.css";
import "../sysbase/common/api/HttpInterceptor";
import { useSystemThemeStore } from "../sysbase/modules/config/stores/useSystemThemeStore";
import { useSysDesignThemeStore } from "@/sysbase/modules/theme/design/stores/SysDesignThemeStore";

// 创建 QueryClient 实例
const queryClient = new QueryClient();

function App() {
  // 设计主题
  const designTheme = useSysDesignThemeStore((s) => s.theme);

  // console.log("designTheme", designTheme);

  const darkMode = useSystemThemeStore((s) => s.darkMode);
  const antdAmimation = useSystemThemeStore((s) => s.antdAmimation);
  const buttonWave = useSystemThemeStore((s) => s.buttonWave);
  const borderRadius = useSystemThemeStore((s) => s.borderRadius);

  return (
    <>
      <ConfigProvider
        locale={zhCN}
        wave={{ disabled: !buttonWave }}
        // theme={designTheme}
        theme={{
          algorithm:
            darkMode == false ? theme.defaultAlgorithm : theme.darkAlgorithm,
          // ...designTheme,
          token: {
            ...designTheme?.token,
            motion: antdAmimation,
            borderRadius: borderRadius,
          },
          components: {
            Splitter: { splitBarSize: 0, splitTriggerSize: 10 },
          },
          // ...theme2,
          // token: {
          //   ...theme2.token,
          //   motion: antdAmimation,
          //   borderRadius: borderRadius,
          // },
        }}
      >
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={rootRoutes} />
        </QueryClientProvider>
      </ConfigProvider>
    </>
  );
}

export default App;
