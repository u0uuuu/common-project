import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input } from "antd";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

const QUOTES = [
  { text: "上线三个月，团队交付效率提升了 40%。", who: "李某 · 产品负责人" },
  { text: "它把我们分散的工具，收拢成一个工作台。", who: "王某 · 工程经理" },
  { text: "少即是多，界面干净得让人愿意每天打开。", who: "张某 · 设计主管" },
];

function Login12Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(
      () => setIdx((i) => (i + 1) % QUOTES.length),
      4000,
    );
    return () => window.clearInterval(t);
  }, []);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.account}`);
    }, 1000);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh" }}>
      {/* 左侧引言轮播 */}
      <div
        style={{
          flex: 1.1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          color: "#fff",
          background:
            "linear-gradient(150deg,#4338ca 0%,#7c3aed 55%,#db2777 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            right: -120,
            top: -80,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.18)",
            filter: "blur(10px)",
          }}
        />

        <div
          style={{
            position: "relative",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          ◆ LUMEN
        </div>

        <div style={{ position: "relative", minHeight: 200 }}>
          <div
            style={{
              fontSize: 80,
              lineHeight: 1,
              opacity: 0.4,
              fontWeight: 800,
            }}
          >
            “
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 650,
                  maxWidth: 520,
                  lineHeight: 1.4,
                }}
              >
                {QUOTES[idx].text}
              </div>
              <div style={{ marginTop: 18, fontSize: 15, opacity: 0.85 }}>
                — {QUOTES[idx].who}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div style={{ position: "relative", display: "flex", gap: 8 }}>
          {QUOTES.map((_, i) => (
            <motion.span
              key={i}
              animate={{
                width: i === idx ? 28 : 8,
                opacity: i === idx ? 1 : 0.5,
              }}
              transition={{ duration: 0.35, ease: EASE }}
              style={{ height: 8, borderRadius: 4, background: "#fff" }}
            />
          ))}
        </div>
      </div>

      {/* 右侧表单 */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f8fafc",
          padding: 40,
        }}
      >
        <div style={{ width: 360 }}>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 750,
              color: "#0f172a",
              letterSpacing: -0.5,
            }}
          >
            登录 Lumen
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
            style={{ margin: "10px 0 30px", fontSize: 15, color: "#64748b" }}
          >
            让团队协作重新回到专注与心流
          </motion.p>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            initialValues={{ remember: true }}
            onFinish={onFinish}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.16 }}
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
                  placeholder="邮箱 / 用户名"
                  style={{ height: 48, borderRadius: 12 }}
                />
              </Form.Item>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.24 }}
            >
              <Form.Item
                label="密码"
                name="password"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
                  placeholder="密码"
                  style={{ height: 48, borderRadius: 12 }}
                />
              </Form.Item>
            </motion.div>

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
              <a style={{ fontSize: 14, color: "#7c3aed", fontWeight: 500 }}>
                忘记密码？
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.32 }}
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  loading={loading}
                  style={{
                    height: 50,
                    border: "none",
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: 16,
                    background: "linear-gradient(135deg,#7c3aed,#db2777)",
                  }}
                >
                  登 录
                </Button>
              </motion.div>
            </motion.div>
          </Form>

          <div
            style={{
              marginTop: 26,
              textAlign: "center",
              fontSize: 14,
              color: "#64748b",
            }}
          >
            还没有账户？{" "}
            <a style={{ color: "#7c3aed", fontWeight: 600 }}>免费试用</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Login12() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login12Inner />
      </App>
    </MotionConfig>
  );
}
