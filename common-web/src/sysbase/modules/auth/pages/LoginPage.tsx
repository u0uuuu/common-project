import { LoginBO } from "../types/LoginBO";
import { AuthApi } from "../api/AuthApi";
import { Suspense, useEffect, useState } from "react";
import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";
import { NotificationUtil } from "@/sysbase/common/utils/NotificationUtil";
import { TopProgressUtil } from "@/sysbase/common/utils/TopProgressUtil";
// import { LoginUtil } from "../utils/LoginUtil";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";
import { setAuth } from "../stores/AuthStore";
import { SystemInfoVO } from "../types/SystemInfoVO";
import Login2 from "../components/Login2";

export interface LoginPageProps {
  loading?: boolean;
  title?: string;
  name?: string;
  onLogin?: (loginBO: LoginBO) => void;
}

export function LoginPage() {
  // const { name } = useParams();
  const [loading, setLoading] = useState(false);
  // const hostname = window.location.hostname
  //   .toLowerCase()
  //   .replaceAll(".g00d-x.com", "");
  const [systemInfo, setSystemInfo] = useState<SystemInfoVO>(
    new SystemInfoVO(),
  );

  useEffect(() => {
    async function getSystemInfo() {
      // const res = await AuthApi.GetSystemInfo(window.location.hostname);
      const res = await AuthApi.getLoginPageInfo("xntu.g00d-x.com");
      setSystemInfo(res.data);
    }
    getSystemInfo();
  }, []);

  const onLogin = async (loginBO: LoginBO) => {
    // 显示加载状态
    setLoading(true);
    TopProgressUtil.Start();

    // 发送登录请求
    loginBO.tenantId = systemInfo.id;
    const res = await AuthApi.login(loginBO);
    if (res.code == 200) {
      setAuth(res.data);
      MessageUtil.success("登录成功");
      RouterUtil.push("/system/user");
    } else {
      NotificationUtil.error({
        title: "登录失败",
        description: res.msg,
      });
    }
    console.log("登录结果", res);

    // 取消加载状态
    setLoading(false);
    TopProgressUtil.Done();
  };

  // const LoginPage = LoginUtil.GetPage(systemInfo.style);

  return (
    <>
      <Suspense fallback={null}>
        <Login2
          onLogin={onLogin}
          title={systemInfo.title}
          name={systemInfo.name}
          loading={loading}
        />
      </Suspense>
    </>
  );
}
