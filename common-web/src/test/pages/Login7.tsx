import {
  CheckCircleFilled,
  GithubOutlined,
  LockOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { App, Button, Divider, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  email: string;
  password: string;
}

/**
 * Login7 —— 深色几何插画 + 侧栏表单风
 * 左侧深墨绿几何装饰面板，右侧同色系表单，沉稳高级。
 */
export default function Login7() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.email}`);
    }, 1000);
  };

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        background: "#0b1f1a",
        color: "#e7f5ef",
      }}
    >
      {/* 左侧几何插画 */}
      <div
        style={{
          flex: 1.1,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(150deg,#0f2e26,#0b1f1a)",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            left: "14%",
            top: "16%",
            borderRadius: 48,
            border: "2px solid rgba(94,234,175,0.25)",
            transform: "rotate(18deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 220,
            height: 220,
            left: "42%",
            top: "40%",
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 30%, #34d399, #0f766e)",
            boxShadow: "0 30px 80px -20px rgba(52,211,153,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 160,
            height: 160,
            right: "16%",
            bottom: "14%",
            borderRadius: 32,
            background: "rgba(94,234,175,0.12)",
            border: "1px solid rgba(94,234,175,0.3)",
            transform: "rotate(-12deg)",
          }}
        />
        <div
          style={{ position: "absolute", left: 60, bottom: 56, maxWidth: 360 }}
        >
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.3 }}>
            让每一行代码
            <br />
            都算数。
          </div>
          <div style={{ marginTop: 16, color: "rgba(231,245,239,0.6)" }}>
            为工程团队设计的可观测平台。
          </div>
        </div>
      </div>

      {/* 右侧表单 */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 48,
        }}
      >
        <div style={{ width: 360 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 40,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: "#34d399",
                display: "grid",
                placeItems: "center",
                color: "#0b1f1a",
                fontWeight: 900,
              }}
            >
              V
            </div>
            <span style={{ fontSize: 17, fontWeight: 600 }}>Verdant</span>
          </div>

          <div style={{ fontSize: 28, fontWeight: 700 }}>登录</div>
          <div
            style={{
              marginTop: 8,
              marginBottom: 32,
              color: "rgba(231,245,239,0.55)",
            }}
          >
            输入你的凭据以访问控制台
          </div>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            onFinish={onFinish}
          >
            <Form.Item
              label={
                <span style={{ color: "rgba(231,245,239,0.7)" }}>邮箱</span>
              }
              name="email"
              rules={[{ required: true, message: "请输入邮箱" }]}
            >
              <Input
                size="large"
                prefix={<MailOutlined style={{ color: "#34d399" }} />}
                placeholder="you@company.com"
                style={{
                  height: 50,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(94,234,175,0.18)",
                  color: "#e7f5ef",
                }}
              />
            </Form.Item>

            <Form.Item
              label={
                <span style={{ color: "rgba(231,245,239,0.7)" }}>密码</span>
              }
              name="password"
              rules={[{ required: true, message: "请输入密码" }]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: "#34d399" }} />}
                placeholder="••••••••"
                style={{
                  height: 50,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(94,234,175,0.18)",
                  color: "#e7f5ef",
                }}
              />
            </Form.Item>

            <div style={{ textAlign: "right", marginBottom: 22 }}>
              <a style={{ fontSize: 13, color: "#34d399" }}>忘记密码？</a>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              style={{
                height: 52,
                border: "none",
                borderRadius: 12,
                fontWeight: 700,
                fontSize: 16,
                color: "#0b1f1a",
                background: "#34d399",
              }}
            >
              登录
            </Button>
          </Form>

          <Divider
            plain
            style={{ margin: "26px 0 18px", color: "rgba(231,245,239,0.4)" }}
          >
            <CheckCircleFilled style={{ color: "#34d399" }} /> 企业级安全
          </Divider>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <Button
              type="text"
              icon={
                <GithubOutlined style={{ fontSize: 22, color: "#e7f5ef" }} />
              }
            >
              使用 GitHub 登录
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
