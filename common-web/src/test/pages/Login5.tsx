import { LockOutlined, SafetyOutlined, UserOutlined } from "@ant-design/icons";
import { App, Button, Card, Checkbox, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  username: string;
  password: string;
  captcha: string;
  remember: boolean;
}

/**
 * Login5 —— 经典企业后台卡片风
 * 浅灰蓝背景 + 顶部渐变品牌条的白色卡片，稳重的传统企业感。
 */
export default function Login5() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`登录成功，${values.username}`);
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
        background: "linear-gradient(160deg,#eef2f7 0%,#dbe4f0 100%)",
      }}
    >
      <Card
        variant="borderless"
        style={{ width: 400, borderRadius: 10, overflow: "hidden" }}
        styles={{
          header: { borderBottom: "none", padding: 0 },
          body: { padding: "8px 40px 40px" },
        }}
        title={
          <div
            style={{
              height: 96,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              background: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
              color: "#fff",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
              企业管理系统
            </div>
            <div style={{ fontSize: 12, opacity: 0.85, letterSpacing: 1 }}>
              ENTERPRISE MANAGEMENT PLATFORM
            </div>
          </div>
        }
      >
        <div style={{ marginTop: 20, marginBottom: 24, textAlign: "center" }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#1f2937" }}>
            用户登录
          </div>
          <div style={{ marginTop: 4, fontSize: 13, color: "#9ca3af" }}>
            请使用企业分配的账号登录
          </div>
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            label="用户名"
            name="username"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="用户名"
            />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="密码"
            />
          </Form.Item>

          <Form.Item
            label="验证码"
            name="captcha"
            rules={[{ required: true, message: "请输入验证码" }]}
          >
            <Input
              size="large"
              prefix={<SafetyOutlined />}
              placeholder="图形验证码"
              suffix={
                <span
                  style={{
                    padding: "2px 10px",
                    fontSize: 16,
                    fontWeight: 700,
                    fontStyle: "italic",
                    letterSpacing: 3,
                    color: "#1d4ed8",
                    background: "#eef2ff",
                    borderRadius: 4,
                    userSelect: "none",
                  }}
                >
                  K7X2
                </span>
              }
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
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住用户名</Checkbox>
            </Form.Item>
            <a style={{ fontSize: 13 }}>忘记密码？</a>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            style={{ height: 46, fontWeight: 600 }}
          >
            登 录
          </Button>
        </Form>

        <div
          style={{
            marginTop: 24,
            paddingTop: 18,
            borderTop: "1px solid #f0f0f0",
            textAlign: "center",
            fontSize: 12,
            color: "#9ca3af",
          }}
        >
          安全连接 · 建议 Chrome / Edge 浏览器访问
        </div>
      </Card>
    </div>
  );
}
