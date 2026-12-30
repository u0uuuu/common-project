import {
  ArrowRightOutlined,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input } from "antd";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

function Login15Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), {
    stiffness: 120,
    damping: 14,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-12, 12]), {
    stiffness: 120,
    damping: 14,
  });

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
        background: "linear-gradient(135deg,#f8fafc,#eef2f7)",
        perspective: 1200,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: "preserve-3d",
          width: 400,
          maxWidth: "92vw",
          padding: 46,
          borderRadius: 26,
          background: "#fff",
          boxShadow: "0 40px 80px -30px rgba(15,23,42,0.35)",
          border: "1px solid #f1f5f9",
        }}
      >
        {/* 视差浮层徽标 */}
        <motion.div
          style={{
            width: 62,
            height: 62,
            borderRadius: 18,
            display: "grid",
            placeItems: "center",
            fontSize: 28,
            fontWeight: 800,
            color: "#fff",
            marginBottom: 26,
            background: "linear-gradient(135deg,#0ea5e9,#6366f1)",
            transform: "translateZ(60px)",
            boxShadow: "0 16px 30px -8px rgba(14,165,233,0.5)",
          }}
        >
          P
        </motion.div>

        <div style={{ transform: "translateZ(40px)" }}>
          <h1
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 750,
              color: "#0f172a",
              letterSpacing: -0.5,
            }}
          >
            登录 Prism
          </h1>
          <p style={{ margin: "8px 0 30px", fontSize: 14, color: "#64748b" }}>
            移动鼠标，感受悬浮的光影倾斜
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
                prefix={<UserOutlined style={{ color: "#94a3b8" }} />}
                placeholder="邮箱 / 用户名"
                style={{ height: 50, borderRadius: 14, background: "#f8fafc" }}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "请输入密码" }]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
                placeholder="密码"
                style={{ height: 50, borderRadius: 14, background: "#f8fafc" }}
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
              <a style={{ fontSize: 14, color: "#0ea5e9", fontWeight: 500 }}>
                忘记密码？
              </a>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
                icon={<ArrowRightOutlined />}
                iconPosition="end"
                style={{
                  height: 52,
                  border: "none",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 16,
                  background: "linear-gradient(135deg,#0ea5e9,#6366f1)",
                }}
              >
                登录
              </Button>
            </motion.div>
          </Form>

          <div
            style={{
              marginTop: 24,
              textAlign: "center",
              fontSize: 14,
              color: "#64748b",
            }}
          >
            还没有账户？{" "}
            <a style={{ color: "#0ea5e9", fontWeight: 600 }}>立即注册</a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Login15() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login15Inner />
      </App>
    </MotionConfig>
  );
}
