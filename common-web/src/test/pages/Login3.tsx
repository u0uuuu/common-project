import { BulbOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import { App, Button, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
}

/**
 * Login3 —— 新拟态柔和风 (Neumorphism)
 * 同色背景 + 双向柔和阴影，营造凹凸触感。
 */
export default function Login3() {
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
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#e6e9f0",
      }}
    >
      <div
        style={{
          width: 400,
          padding: 46,
          borderRadius: 36,
          background: "#e6e9f0",
          boxShadow: "20px 20px 60px #c3c8d4, -20px -20px 60px #ffffff",
        }}
      >
        {/* 头像 */}
        <div
          style={{
            width: 88,
            height: 88,
            margin: "0 auto 28px",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: "#e6e9f0",
            boxShadow: "8px 8px 18px #c3c8d4, -8px -8px 18px #ffffff",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontSize: 26,
              color: "#7b8794",
              background: "#e6e9f0",
              boxShadow:
                "inset 5px 5px 10px #c3c8d4, inset -5px -5px 10px #ffffff",
            }}
          >
            <UserOutlined />
          </div>
        </div>

        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#4b5563" }}>
            Soft UI
          </div>
          <div style={{ marginTop: 6, fontSize: 13, color: "#8a94a6" }}>
            轻触输入，享受柔和质感
          </div>
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <Form.Item
            name="account"
            rules={[{ required: true, message: "请输入账号" }]}
            style={{ marginBottom: 22 }}
          >
            <NeoInput
              prefix={<UserOutlined style={{ color: "#8a94a6" }} />}
              placeholder="账号"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
            style={{ marginBottom: 30 }}
          >
            <NeoInput
              password
              prefix={<LockOutlined style={{ color: "#8a94a6" }} />}
              placeholder="密码"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            style={{
              height: 56,
              border: "none",
              borderRadius: 18,
              fontWeight: 700,
              fontSize: 16,
              color: "#5b6b8c",
              background: "#e6e9f0",
              boxShadow: "8px 8px 18px #c3c8d4, -8px -8px 18px #ffffff",
            }}
          >
            登 录
          </Button>
        </Form>

        <div
          style={{
            marginTop: 30,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13,
            color: "#8a94a6",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <BulbOutlined /> 忘记密码？
          </span>
          <span>注册新账户</span>
        </div>
      </div>
    </div>
  );
}

function NeoInput({
  prefix,
  placeholder,
  password,
}: {
  prefix?: React.ReactNode;
  placeholder?: string;
  password?: boolean;
}) {
  const style: React.CSSProperties = {
    height: 56,
    borderRadius: 18,
    border: "none",
    background: "#e6e9f0",
    boxShadow: "inset 6px 6px 12px #c3c8d4, inset -6px -6px 12px #ffffff",
    color: "#4b5563",
  };
  if (password) {
    return (
      <Input.Password
        variant="borderless"
        prefix={prefix}
        placeholder={placeholder}
        style={style}
      />
    );
  }
  return (
    <Input
      variant="borderless"
      prefix={prefix}
      placeholder={placeholder}
      style={style}
    />
  );
}
