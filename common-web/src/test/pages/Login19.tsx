import {
  AppleFilled,
  GoogleOutlined,
  LockOutlined,
  RocketFilled,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Divider, Form, Input } from "antd";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
}

const DOTS = [
  { left: "12%", top: "18%", c: "#f472b6", s: 16 },
  { left: "82%", top: "14%", c: "#38bdf8", s: 12 },
  { left: "74%", top: "76%", c: "#a3e635", s: 18 },
  { left: "18%", top: "70%", c: "#facc15", s: 14 },
  { left: "48%", top: "8%", c: "#c084fc", s: 10 },
];

function Login19Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`出发！欢迎 ${values.account}`);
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
          "linear-gradient(160deg,#a5f3fc 0%,#ddd6fe 45%,#fbcfe8 100%)",
      }}
    >
      {/* 漂浮糖果圆点 */}
      {DOTS.map((d, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
          transition={{
            duration: 3 + i * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            left: d.left,
            top: d.top,
            width: d.s,
            height: d.s,
            borderRadius: "50%",
            background: d.c,
            boxShadow: `0 6px 14px -4px ${d.c}`,
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{
          position: "relative",
          width: 380,
          maxWidth: "92vw",
          padding: "48px 36px 40px",
          borderRadius: 36,
          background: "#ffffff",
          boxShadow: "0 30px 70px -18px rgba(129,90,213,0.45)",
        }}
      >
        {/* 弹跳火箭徽标 */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 80,
            height: 80,
            margin: "-88px auto 18px",
            borderRadius: 26,
            display: "grid",
            placeItems: "center",
            fontSize: 40,
            color: "#fff",
            background: "linear-gradient(135deg,#8b5cf6,#ec4899)",
            boxShadow: "0 16px 30px -8px rgba(139,92,246,0.6)",
          }}
        >
          <RocketFilled />
        </motion.div>

        <div style={{ textAlign: "center" }}>
          {/* 主标题 */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              type: "spring",
              stiffness: 300,
              damping: 18,
            }}
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 800,
              color: "#6d28d9",
            }}
          >
            嗨，欢迎回来！
          </motion.h1>
          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.24,
              type: "spring",
              stiffness: 300,
              damping: 18,
            }}
            style={{ margin: "8px 0 28px", fontSize: 14, color: "#a78bfa" }}
          >
            登录 Poppy，继续今天的奇妙旅程 🚀
          </motion.p>
        </div>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <Form.Item
            name="account"
            rules={[{ required: true, message: "请输入账号" }]}
          >
            <Input
              size="large"
              allowClear
              prefix={<UserOutlined style={{ color: "#c4b5fd" }} />}
              placeholder="昵称 / 邮箱"
              style={{
                height: 54,
                borderRadius: 20,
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
                height: 54,
                borderRadius: 20,
                background: "#f5f3ff",
                border: "2px solid #ede9fe",
              }}
            />
          </Form.Item>

          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.94 }}
          >
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              style={{
                height: 56,
                border: "none",
                borderRadius: 20,
                fontWeight: 800,
                fontSize: 17,
                background: "linear-gradient(135deg,#f472b6,#8b5cf6)",
                boxShadow: "0 14px 26px -8px rgba(236,72,153,0.55)",
              }}
            >
              立即出发
            </Button>
          </motion.div>
        </Form>

        <Divider plain style={{ margin: "24px 0 16px", color: "#c4b5fd" }}>
          或
        </Divider>
        <div style={{ display: "flex", gap: 12 }}>
          {[GoogleOutlined, AppleFilled].map((Icon, i) => (
            <motion.div
              key={i}
              style={{ flex: 1 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                block
                size="large"
                icon={<Icon />}
                style={{ borderRadius: 16, height: 48 }}
              >
                第三方
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function Login19() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login19Inner />
      </App>
    </MotionConfig>
  );
}
