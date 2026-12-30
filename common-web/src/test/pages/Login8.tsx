import {
  GoogleOutlined,
  LockOutlined,
  SmileOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Divider, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  nickname: string;
  password: string;
}

interface Bubble {
  size: number;
  c: string;
  left?: string;
  top?: string;
  right?: string;
  bottom?: string;
}

const bubbles: Bubble[] = [
  { size: 120, left: "6%", top: "12%", c: "#fca5a5" },
  { size: 80, left: "16%", bottom: "14%", c: "#fcd34d" },
  { size: 160, right: "8%", top: "10%", c: "#a5b4fc" },
  { size: 90, right: "18%", bottom: "16%", c: "#6ee7b7" },
  { size: 60, right: "30%", top: "26%", c: "#f9a8d4" },
  { size: 70, left: "30%", top: "8%", c: "#7dd3fc" },
];

/**
 * Login8 —— 糖果漂浮气泡风
 * 明亮渐变背景 + 多彩漂浮圆形气泡，超大圆角白色卡片，活泼亲和。
 */
export default function Login8() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`Hi，${values.nickname}！登录成功`);
    }, 1000);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(160deg,#fef3c7 0%,#fce7f3 50%,#e0e7ff 100%)",
      }}
    >
      {/* 漂浮气泡 */}
      {bubbles.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: b.size,
            height: b.size,
            left: b.left,
            top: b.top,
            right: b.right,
            bottom: b.bottom,
            borderRadius: "50%",
            background: b.c,
            opacity: 0.6,
            filter: "blur(2px)",
          }}
        />
      ))}

      {/* 卡片 */}
      <div
        style={{
          position: "relative",
          width: 380,
          padding: "40px 36px",
          borderRadius: 40,
          background: "rgba(255,255,255,0.9)",
          border: "4px solid #ffffff",
          boxShadow: "0 30px 60px -15px rgba(180,120,200,0.4)",
        }}
      >
        <div
          style={{
            width: 76,
            height: 76,
            margin: "0 auto 18px",
            borderRadius: 28,
            display: "grid",
            placeItems: "center",
            fontSize: 36,
            color: "#fff",
            background: "linear-gradient(135deg,#fb7185,#f472b6)",
            boxShadow: "0 14px 28px -8px rgba(244,114,182,0.6)",
          }}
        >
          <SmileOutlined />
        </div>

        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#7c3aed" }}>
            欢迎回来啦 👋
          </div>
          <div style={{ marginTop: 6, fontSize: 14, color: "#9ca3af" }}>
            登录后继续你的冒险
          </div>
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <Form.Item
            name="nickname"
            rules={[{ required: true, message: "请输入昵称" }]}
            style={{ marginBottom: 16 }}
          >
            <Input
              size="large"
              allowClear
              prefix={<UserOutlined style={{ color: "#c4b5fd" }} />}
              placeholder="昵称 / 邮箱"
              style={{
                height: 52,
                borderRadius: 18,
                background: "#f5f3ff",
                border: "2px solid #ede9fe",
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
            style={{ marginBottom: 26 }}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: "#c4b5fd" }} />}
              placeholder="密码"
              style={{
                height: 52,
                borderRadius: 18,
                background: "#f5f3ff",
                border: "2px solid #ede9fe",
              }}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            style={{
              height: 54,
              border: "none",
              borderRadius: 18,
              fontWeight: 800,
              fontSize: 16,
              background: "linear-gradient(135deg,#fb7185,#a855f7)",
              boxShadow: "0 14px 26px -8px rgba(168,85,247,0.6)",
            }}
          >
            立即登录
          </Button>
        </Form>

        <Divider plain style={{ margin: "24px 0 16px", color: "#c4b5fd" }}>
          或
        </Divider>

        <Button
          block
          size="large"
          icon={<GoogleOutlined />}
          style={{ borderRadius: 18, height: 50 }}
        >
          使用 Google 登录
        </Button>

        <div
          style={{
            marginTop: 22,
            textAlign: "center",
            fontSize: 14,
            color: "#9ca3af",
          }}
        >
          新朋友？{" "}
          <a style={{ color: "#a855f7", fontWeight: 700 }}>注册一个吧</a>
        </div>
      </div>
    </div>
  );
}
