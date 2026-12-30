import { SysLoginBO } from "../types/SysLoginBO";
import { SysAuthApi } from "../api/SysAuthApi";
import { Suspense, useEffect, useState } from "react";
import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";
import { NotificationUtil } from "@/sysbase/common/utils/NotificationUtil";
import { TopProgressUtil } from "@/sysbase/common/utils/TopProgressUtil";
// import { SysLoginUtil } from "../utils/SysLoginUtil";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";
import { setSysAuth } from "../stores/SysAuthStore";
import { SystemInfoVO } from "../types/SystemInfoVO";
import Login2 from "../components/Login2";

export interface SysLoginPageProps {
  loading?: boolean;
  title?: string;
  name?: string;
  onLogin?: (sysLoginBO: SysLoginBO) => void;
}

export function SysLoginPage() {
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
      // const res = await SysAuthApi.GetSystemInfo(window.location.hostname);
      const res = await SysAuthApi.getLoginPageInfo("xntu.g00d-x.com");
      setSystemInfo(res.data);
    }
    getSystemInfo();
  }, []);

  const onLogin = async (sysLoginBO: SysLoginBO) => {
    // 显示加载状态
    setLoading(true);
    TopProgressUtil.Start();

    // 发送登录请求
    sysLoginBO.tenantId = systemInfo.id;
    const res = await SysAuthApi.login(sysLoginBO);
    if (res.code == 200) {
      setSysAuth(res.data);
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

  // const LoginPage = SysLoginUtil.GetPage(systemInfo.style);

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
