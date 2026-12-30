import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { Button, Space, theme } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

export function Tabbars() {
  const { token } = theme.useToken();

  const tabBarMap = useSysNavStore((s) => s.tabBarMap);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <div
        style={{
          height: "50px",
          width: "100%",
          backgroundColor: token.colorBgContainer,
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          paddingLeft: "10px",
          boxShadow: token.boxShadowTertiary,
          position: "relative",
          zIndex: "0",
        }}
      >
        <Space>
          <Button>首页</Button>
          {Array.from(tabBarMap.entries()).map(([key, value]) => (
            <Button
              key={key}
              type={location.pathname == key ? "primary" : "default"}
              onClick={() => {
                navigate(key);
              }}
            >
              {value}
            </Button>
          ))}
        </Space>
      </div>
    </>
  );
}
