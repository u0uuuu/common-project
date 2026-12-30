import { GithubOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Divider, Form, Input } from "antd";
import { MotionConfig, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

function Login14Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.account}`);
    }, 1000);
  };

  return (
    <div
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#07070b",
      }}
    >
      {/* 跟随鼠标的聚光灯 */}
      <motion.div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          x: sx,
          y: sy,
          width: 620,
          height: 620,
          marginLeft: -310,
          marginTop: -310,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(168,85,247,0.12) 40%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* 静态网格 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          position: "relative",
          width: 400,
          maxWidth: "92vw",
          padding: 44,
          borderRadius: 22,
          background: "rgba(18,18,26,0.9)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 40px 90px -20px rgba(0,0,0,0.8)",
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 3,
            color: "#818cf8",
            fontWeight: 700,
          }}
        >
          SPOTLIGHT
        </div>
        <h1
          style={{
            margin: "14px 0 0",
            fontSize: 30,
            fontWeight: 750,
            color: "#fff",
            letterSpacing: -0.5,
          }}
        >
          欢迎来到 Orbit
        </h1>
        <p
          style={{
            margin: "10px 0 30px",
            fontSize: 14,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          移动光标，让光照亮你的登录之旅
        </p>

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
            <Input
              size="large"
              allowClear
              prefix={<UserOutlined style={{ color: "#64748b" }} />}
              placeholder="邮箱 / 用户名"
              style={{
                height: 50,
                borderRadius: 12,
                background: "#12121a",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: "#64748b" }} />}
              placeholder="密码"
              style={{
                height: 50,
                borderRadius: 12,
                background: "#12121a",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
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
              <Checkbox>记住我</Checkbox>
            </Form.Item>
            <a style={{ fontSize: 14, color: "#818cf8" }}>忘记密码？</a>
          </div>

          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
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
                color: "#0b0b12",
                background: "linear-gradient(135deg,#a5b4fc,#f0abfc)",
              }}
            >
              登 录
            </Button>
          </motion.div>
        </Form>

        <Divider
          plain
          style={{ margin: "26px 0 18px", color: "rgba(255,255,255,0.35)" }}
        >
          继续以
        </Divider>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}>
            <Button
              type="text"
              icon={<GithubOutlined style={{ fontSize: 22, color: "#fff" }} />}
              style={{ color: "#fff", height: 46, borderRadius: 12 }}
            >
              GitHub
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Login14() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login14Inner />
      </App>
    </MotionConfig>
  );
}
