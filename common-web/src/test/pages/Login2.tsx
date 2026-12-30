import {
  LockOutlined,
  MobileOutlined,
  QqOutlined,
  WechatOutlined,
} from "@ant-design/icons";
import { App, Button, Divider, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  phone: string;
  password: string;
}

/**
 * Login2 —— 居中玻璃拟态风
 * 多彩 Mesh 渐变背景 + 半透明模糊玻璃卡片。
 */
export default function Login2() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`验证码已发送至 ${values.phone}`);
    }, 1000);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1b1035",
      }}
    >
      {/* Mesh 渐变光斑 */}
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          left: "-8%",
          top: "-12%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, #ff6ec7 0%, transparent 65%)",
          opacity: 0.55,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          right: "-6%",
          top: "10%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, #4d5bff 0%, transparent 65%)",
          opacity: 0.6,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          left: "28%",
          bottom: "-18%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, #22d3ee 0%, transparent 65%)",
          opacity: 0.5,
          filter: "blur(20px)",
        }}
      />

      {/* 玻璃卡片 */}
      <div
        style={{
          position: "relative",
          width: 400,
          padding: 44,
          borderRadius: 28,
          background: "rgba(255,255,255,0.10)",
          border: "1px solid rgba(255,255,255,0.22)",
          backdropFilter: "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          boxShadow: "0 30px 80px -20px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 60,
              height: 60,
              margin: "0 auto 18px",
              borderRadius: 18,
              display: "grid",
              placeItems: "center",
              fontSize: 28,
              color: "#fff",
              background: "linear-gradient(135deg,#ff6ec7,#4d5bff)",
              boxShadow: "0 10px 30px -6px rgba(255,110,199,0.6)",
            }}
          >
            ✦
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>
            AURORA
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 13,
              color: "rgba(255,255,255,0.6)",
            }}
          >
            登录后进入你的灵感空间
          </div>
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          initialValues={{ phone: "", password: "" }}
          onFinish={onFinish}
          style={{ marginTop: 30 }}
        >
          <Form.Item
            name="phone"
            rules={[{ required: true, message: "请输入手机号" }]}
            style={{ marginBottom: 18 }}
          >
            <Input
              size="large"
              allowClear
              prefix={
                <MobileOutlined style={{ color: "rgba(255,255,255,0.6)" }} />
              }
              placeholder="手机号"
              style={glassInput}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
            style={{ marginBottom: 22 }}
          >
            <Input.Password
              size="large"
              prefix={
                <LockOutlined style={{ color: "rgba(255,255,255,0.6)" }} />
              }
              placeholder="密码"
              style={glassInput}
            />
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 22,
            }}
          >
            <a style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
              记住登录状态
            </a>
            <a style={{ fontSize: 13, color: "#fff" }}>忘记密码？</a>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            style={{
              height: 50,
              border: "none",
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 15,
              background: "linear-gradient(135deg,#ff6ec7,#4d5bff)",
              boxShadow: "0 14px 30px -8px rgba(77,91,255,0.7)",
            }}
          >
            登 录
          </Button>
        </Form>

        <Divider
          plain
          style={{ margin: "26px 0 18px", color: "rgba(255,255,255,0.5)" }}
        >
          快速登录
        </Divider>

        <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
          {[WechatOutlined, QqOutlined].map((Icon, i) => (
            <div
              key={i}
              style={{
                width: 46,
                height: 46,
                borderRadius: 14,
                display: "grid",
                placeItems: "center",
                fontSize: 22,
                color: "#fff",
                cursor: "pointer",
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <Icon />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const glassInput: React.CSSProperties = {
  height: 48,
  borderRadius: 14,
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "#fff",
};
