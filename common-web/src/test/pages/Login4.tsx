import {
  LockOutlined,
  ThunderboltOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  id: string;
  key: string;
}

/**
 * Login4 —— 暗色霓虹赛博风 (Cyberpunk)
 * 纯黑网格背景 + 霓虹品红/青色发光描边，强对比科技氛围。
 */
export default function Login4() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`接入成功：${values.id}`);
    }, 1000);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#05010d",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 网格背景 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,0,153,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,153,0.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          left: "8%",
          top: "12%",
          borderRadius: "50%",
          background: "radial-gradient(circle,#ff009955,transparent 70%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          right: "6%",
          bottom: "6%",
          borderRadius: "50%",
          background: "radial-gradient(circle,#00e5ff55,transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* 主卡片 */}
      <div
        style={{
          position: "relative",
          width: 420,
          padding: 44,
          background: "rgba(10,4,20,0.85)",
          border: "1px solid #ff0099",
          borderRadius: 4,
          boxShadow:
            "0 0 24px rgba(255,0,153,0.6), inset 0 0 24px rgba(0,229,255,0.12)",
          clipPath:
            "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px))",
        }}
      >
        <div style={{ marginBottom: 34 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#00e5ff",
              fontWeight: 800,
              letterSpacing: 4,
              fontSize: 14,
            }}
          >
            <ThunderboltOutlined /> NEON//GRID
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 34,
              fontWeight: 900,
              color: "#fff",
              letterSpacing: 1,
              textShadow: "0 0 12px rgba(255,0,153,0.8)",
            }}
          >
            身份验证
          </div>
          <div style={{ marginTop: 8, fontSize: 13, color: "#ff6ec7" }}>
            AUTHENTICATION REQUIRED · 2077
          </div>
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <Form.Item
            label={
              <span style={{ color: "#00e5ff", letterSpacing: 2 }}>
                USER_ID
              </span>
            }
            name="id"
            rules={[{ required: true, message: "请输入身份ID" }]}
            style={{ marginBottom: 18 }}
          >
            <Input
              size="large"
              prefix={<UserOutlined style={{ color: "#ff0099" }} />}
              placeholder="输入身份标识"
              style={{
                height: 50,
                borderRadius: 2,
                background: "rgba(0,229,255,0.05)",
                border: "1px solid #2a1450",
                color: "#e5faff",
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ color: "#00e5ff", letterSpacing: 2 }}>
                ACCESS_KEY
              </span>
            }
            name="key"
            rules={[{ required: true, message: "请输入访问密钥" }]}
            style={{ marginBottom: 30 }}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: "#ff0099" }} />}
              placeholder="输入访问密钥"
              style={{
                height: 50,
                borderRadius: 2,
                background: "rgba(0,229,255,0.05)",
                border: "1px solid #2a1450",
                color: "#e5faff",
              }}
            />
          </Form.Item>

          <Button
            htmlType="submit"
            block
            loading={loading}
            style={{
              height: 54,
              borderRadius: 2,
              border: "none",
              fontWeight: 900,
              letterSpacing: 4,
              fontSize: 16,
              color: "#05010d",
              background: "linear-gradient(90deg,#00e5ff,#ff0099)",
              boxShadow: "0 0 22px rgba(255,0,153,0.7)",
            }}
          >
            接入系统
          </Button>
        </Form>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            letterSpacing: 1,
            color: "#7a5aa0",
          }}
        >
          <span>[ 恢复密钥 ]</span>
          <span>[ 申请接入 ]</span>
        </div>
      </div>
    </div>
  );
}
