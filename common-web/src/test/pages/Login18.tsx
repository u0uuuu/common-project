import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input } from "antd";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

function Login18Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.account}`);
    }, 1000);
  };

  const fieldStyle = (key: string): React.CSSProperties => ({
    height: 54,
    borderRadius: 14,
    padding: "0 16px",
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${focus === key ? "#a855f7" : "rgba(255,255,255,0.12)"}`,
    boxShadow: focus === key ? "0 0 0 4px rgba(168,85,247,0.22)" : "none",
    transition: "border-color .25s ease, box-shadow .25s ease",
  });

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a12",
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{ width: 400, maxWidth: "92vw" }}
      >
        {/* 主标题：渐变文字 */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          style={{
            margin: 0,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: -1,
            backgroundImage: "linear-gradient(90deg,#22d3ee,#a855f7,#ec4899)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Lumen AI
        </motion.h1>
        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.22 }}
          style={{
            margin: "10px 0 36px",
            fontSize: 15,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          登录以召唤你的智能助理
        </motion.p>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            name="account"
            rules={[{ required: true, message: "请输入账号" }]}
          >
            <div style={fieldStyle("account")}>
              <UserOutlined style={{ color: "#a855f7", marginRight: 12 }} />
              <Input
                variant="borderless"
                placeholder="邮箱 / 用户名"
                onFocus={() => setFocus("account")}
                onBlur={() => setFocus(null)}
                style={{ flex: 1, background: "transparent", color: "#fff" }}
              />
            </div>
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <div style={fieldStyle("password")}>
              <LockOutlined style={{ color: "#a855f7", marginRight: 12 }} />
              <Input.Password
                variant="borderless"
                placeholder="密码"
                onFocus={() => setFocus("password")}
                onBlur={() => setFocus(null)}
                style={{ flex: 1, background: "transparent", color: "#fff" }}
              />
            </div>
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 26,
            }}
          >
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住我</Checkbox>
            </Form.Item>
            <a style={{ fontSize: 14, color: "#a855f7" }}>忘记密码？</a>
          </div>

          {/* 按钮：扫光流过 */}
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              style={{
                position: "relative",
                overflow: "hidden",
                height: 56,
                border: "none",
                borderRadius: 14,
                fontWeight: 700,
                fontSize: 16,
                background: "linear-gradient(135deg,#7c3aed,#ec4899)",
              }}
            >
              <motion.span
                animate={{ x: ["-140%", "260%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "45%",
                  height: "100%",
                  transform: "skewX(-20deg)",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
                  pointerEvents: "none",
                }}
              />
              <span style={{ position: "relative" }}>立即登录</span>
            </Button>
          </motion.div>
        </Form>

        <div
          style={{
            marginTop: 26,
            textAlign: "center",
            fontSize: 14,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          还没有账户？{" "}
          <a style={{ color: "#22d3ee", fontWeight: 600 }}>免费开始</a>
        </div>
      </motion.div>
    </div>
  );
}

export default function Login18() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login18Inner />
      </App>
    </MotionConfig>
  );
}
