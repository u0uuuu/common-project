import {
  ArrowRightOutlined,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
}

/**
 * Login6 —— 大胆渐变全背景风
 * 高饱和对角渐变 + 超大标题排版，白色实底表单卡斜向布局。
 */
export default function Login6() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`已登录：${values.account}`);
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
        gap: 80,
        flexWrap: "wrap",
        padding: 48,
        background:
          "linear-gradient(135deg,#f97316 0%,#ef2d8f 45%,#7c3aed 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: "60px solid rgba(255,255,255,0.08)",
          right: -140,
          top: -140,
        }}
      />

      {/* 超大标语 */}
      <div style={{ position: "relative", maxWidth: 460, color: "#fff" }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          BUILD
          <br />
          BOLD.
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 16,
            fontWeight: 500,
            opacity: 0.9,
            maxWidth: 340,
            lineHeight: 1.7,
          }}
        >
          把最大胆的想法，变成上线的产品。加入 30,000+ 高效团队。
        </div>
      </div>

      {/* 表单卡 */}
      <div
        style={{
          position: "relative",
          width: 380,
          padding: 40,
          borderRadius: 24,
          background: "#ffffff",
          boxShadow: "0 40px 80px -20px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 800, color: "#111827" }}>
          开始使用
        </div>
        <div
          style={{
            marginTop: 6,
            marginBottom: 28,
            fontSize: 14,
            color: "#6b7280",
          }}
        >
          登录以继续你的项目
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <Form.Item
            name="account"
            rules={[{ required: true, message: "请输入账号" }]}
            style={{ marginBottom: 16 }}
          >
            <Input
              size="large"
              allowClear
              prefix={<UserOutlined style={{ color: "#c4c4c4" }} />}
              placeholder="邮箱地址"
              style={{ height: 52, borderRadius: 14, background: "#f6f7f9" }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
            style={{ marginBottom: 26 }}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: "#c4c4c4" }} />}
              placeholder="密码"
              style={{ height: 52, borderRadius: 14, background: "#f6f7f9" }}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            iconPosition="end"
            icon={<ArrowRightOutlined />}
            style={{
              height: 54,
              border: "none",
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 16,
              background: "linear-gradient(135deg,#ef2d8f,#7c3aed)",
              boxShadow: "0 14px 28px -8px rgba(124,58,237,0.6)",
            }}
          >
            登录
          </Button>
        </Form>

        <div
          style={{
            marginTop: 24,
            textAlign: "center",
            fontSize: 14,
            color: "#6b7280",
          }}
        >
          还没有账户？{" "}
          <a style={{ color: "#7c3aed", fontWeight: 700 }}>免费试用 14 天</a>
        </div>
      </div>
    </div>
  );
}
