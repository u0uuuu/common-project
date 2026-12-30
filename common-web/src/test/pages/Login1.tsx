import {
  AppleOutlined,
  GoogleOutlined,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Divider, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

/**
 * Login1 —— 左右分屏极简风
 * 左侧纯色品牌区，右侧留白表单区，强调克制与呼吸感。
 */
export default function Login1() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.account}`);
    }, 1000);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh" }}>
      {/* 左侧品牌区 */}
      <div
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          padding: 64,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f172a",
          color: "#fff",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            right: -120,
            top: -120,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, rgba(56,189,248,0.35), transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            left: -100,
            bottom: -140,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, rgba(129,140,248,0.35), transparent 70%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "#38bdf8",
              display: "grid",
              placeItems: "center",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            N
          </div>
          <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: 1 }}>
            NIMBUS
          </span>
        </div>

        <div style={{ position: "relative", maxWidth: 420 }}>
          <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.25 }}>
            简洁，
            <br />
            是高效的第一步。
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 15,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.7,
            }}
          >
            为现代团队打造的一体化管理平台，让协作回到事情本身。
          </div>
        </div>

        <div
          style={{
            position: "relative",
            fontSize: 13,
            color: "rgba(255,255,255,0.4)",
          }}
        >
          © 2026 Nimbus Inc. 保留所有权利
        </div>
      </div>

      {/* 右侧表单区 */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fafafa",
          padding: 40,
        }}
      >
        <div style={{ width: 360 }}>
          <div style={{ fontSize: 26, fontWeight: 650, color: "#0f172a" }}>
            登录账户
          </div>
          <div style={{ marginTop: 8, fontSize: 14, color: "#64748b" }}>
            请输入您的信息以访问工作台
          </div>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            style={{ marginTop: 32 }}
          >
            <Form.Item
              label="账号"
              name="account"
              rules={[{ required: true, message: "请输入账号" }]}
            >
              <Input
                size="large"
                allowClear
                prefix={<UserOutlined style={{ color: "#94a3b8" }} />}
                placeholder="用户名 / 邮箱"
              />
            </Form.Item>

            <Form.Item
              label="密码"
              name="password"
              rules={[{ required: true, message: "请输入密码" }]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
                placeholder="请输入密码"
              />
            </Form.Item>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>记住我</Checkbox>
              </Form.Item>
              <a style={{ fontSize: 14, color: "#0f172a", fontWeight: 500 }}>
                忘记密码？
              </a>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              style={{ height: 48, fontWeight: 600, background: "#0f172a" }}
            >
              登录
            </Button>
          </Form>

          <Divider plain style={{ color: "#94a3b8", fontSize: 13 }}>
            或使用以下方式登录
          </Divider>

          <div style={{ display: "flex", gap: 12 }}>
            <Button block size="large" icon={<GoogleOutlined />}>
              Google
            </Button>
            <Button block size="large" icon={<AppleOutlined />}>
              Apple
            </Button>
          </div>

          <div
            style={{
              marginTop: 28,
              textAlign: "center",
              fontSize: 14,
              color: "#64748b",
            }}
          >
            还没有账户？{" "}
            <a style={{ color: "#0f172a", fontWeight: 600 }}>立即注册</a>
          </div>
        </div>
      </div>
    </div>
  );
}
