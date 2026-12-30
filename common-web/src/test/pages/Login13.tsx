import { LockOutlined, MailOutlined, WechatOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Divider, Form, Input } from "antd";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

function Login13Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`已发送魔法链接到 ${values.email}`);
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
        background: "#eef2ff",
      }}
    >
      {/* 流动彩色 blob */}
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -50, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 480,
          height: 480,
          left: "6%",
          top: "8%",
          borderRadius: "50%",
          background: "radial-gradient(circle,#c7d2fe,#a5b4fc)",
          filter: "blur(30px)",
          opacity: 0.7,
        }}
      />
      <motion.div
        animate={{ x: [0, -70, 40, 0], y: [0, 40, -60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 420,
          height: 420,
          right: "8%",
          top: "16%",
          borderRadius: "50%",
          background: "radial-gradient(circle,#fbcfe8,#f9a8d4)",
          filter: "blur(30px)",
          opacity: 0.7,
        }}
      />
      <motion.div
        animate={{ x: [0, 50, -40, 0], y: [0, -40, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          left: "30%",
          bottom: "-8%",
          borderRadius: "50%",
          background: "radial-gradient(circle,#bae6fd,#99f6e4)",
          filter: "blur(30px)",
          opacity: 0.7,
        }}
      />

      {/* 玻璃卡 */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        whileHover={{ y: -5 }}
        style={{
          position: "relative",
          width: 400,
          maxWidth: "92vw",
          padding: 44,
          borderRadius: 28,
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          border: "1px solid rgba(255,255,255,0.7)",
          boxShadow: "0 30px 70px -20px rgba(79,70,229,0.35)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          style={{
            width: 56,
            height: 56,
            borderRadius: 18,
            display: "grid",
            placeItems: "center",
            fontSize: 26,
            color: "#fff",
            marginBottom: 22,
            background: "linear-gradient(135deg,#6366f1,#06b6d4)",
            boxShadow: "0 12px 26px -6px rgba(99,102,241,0.6)",
          }}
        >
          ◈
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.16 }}
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 750,
            color: "#1e1b4b",
            letterSpacing: -0.4,
          }}
        >
          登录 Nebula
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.22 }}
          style={{ margin: "8px 0 28px", fontSize: 14, color: "#5b5b7b" }}
        >
          云端创作空间，随时开始
        </motion.p>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: "请输入邮箱" }]}
            style={{ marginBottom: 18 }}
          >
            <Input
              size="large"
              allowClear
              prefix={<MailOutlined style={{ color: "#818cf8" }} />}
              placeholder="you@studio.com"
              style={{
                height: 50,
                borderRadius: 14,
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(129,140,248,0.35)",
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
            style={{ marginBottom: 14 }}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: "#818cf8" }} />}
              placeholder="密码"
              style={{
                height: 50,
                borderRadius: 14,
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(129,140,248,0.35)",
              }}
            />
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>保持登录</Checkbox>
            </Form.Item>
            <a style={{ fontSize: 14, color: "#6366f1", fontWeight: 500 }}>
              忘记密码？
            </a>
          </div>

          <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.97 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              style={{
                height: 52,
                border: "none",
                borderRadius: 14,
                fontWeight: 700,
                fontSize: 16,
                background: "linear-gradient(135deg,#6366f1,#06b6d4)",
                boxShadow: "0 14px 28px -8px rgba(99,102,241,0.6)",
              }}
            >
              进入空间
            </Button>
          </motion.div>
        </Form>

        <Divider plain style={{ margin: "24px 0 16px", color: "#94a3b8" }}>
          其他方式
        </Divider>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }}>
            <Button
              block
              icon={<WechatOutlined style={{ color: "#22c55e" }} />}
              style={{ borderRadius: 14, height: 46, width: 200 }}
            >
              微信登录
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Login13() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login13Inner />
      </App>
    </MotionConfig>
  );
}
