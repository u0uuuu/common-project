import {
  GithubOutlined,
  GoogleOutlined,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Divider, Form, Input } from "antd";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

function Login11Inner() {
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
        background:
          "radial-gradient(120% 120% at 50% -10%, #1e1b4b 0%, #06060d 60%)",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "relative", width: 420, maxWidth: "92vw" }}>
        {/* 旋转流光描边 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            inset: -2,
            borderRadius: 26,
            background:
              "conic-gradient(from 0deg, #6366f1, #ec4899, #22d3ee, #6366f1)",
            filter: "blur(6px)",
            opacity: 0.8,
          }}
        />
        {/* 玻璃卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          whileHover={{ y: -4 }}
          style={{
            position: "relative",
            padding: 42,
            borderRadius: 24,
            background: "rgba(17,17,32,0.72)",
            backdropFilter: "blur(20px) saturate(150%)",
            WebkitBackdropFilter: "blur(20px) saturate(150%)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "0 30px 80px -20px rgba(0,0,0,0.7)",
          }}
        >
          {/* 主标题 */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 750,
              color: "#fff",
              letterSpacing: -0.5,
            }}
          >
            回到 Horizon
          </motion.h1>
          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.18 }}
            style={{
              margin: "8px 0 0",
              fontSize: 14,
              color: "rgba(255,255,255,0.55)",
            }}
          >
            登录以继续你未完成的创作
          </motion.p>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            style={{ marginTop: 30 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.26 }}
            >
              <Form.Item
                label="账号"
                name="account"
                rules={[{ required: true, message: "请输入账号" }]}
              >
                <Input
                  size="large"
                  allowClear
                  prefix={
                    <UserOutlined style={{ color: "rgba(255,255,255,0.4)" }} />
                  }
                  placeholder="邮箱 / 用户名"
                  style={{
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#fff",
                  }}
                />
              </Form.Item>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.34 }}
            >
              <Form.Item
                label="密码"
                name="password"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password
                  size="large"
                  prefix={
                    <LockOutlined style={{ color: "rgba(255,255,255,0.4)" }} />
                  }
                  placeholder="密码"
                  style={{
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#fff",
                  }}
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
              <a style={{ fontSize: 14, color: "#a5b4fc" }}>忘记密码？</a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.42 }}
            >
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
                  background: "linear-gradient(135deg,#6366f1,#ec4899)",
                }}
              >
                登 录
              </Button>
            </motion.div>
          </Form>

          <Divider
            plain
            style={{ margin: "26px 0 18px", color: "rgba(255,255,255,0.4)" }}
          >
            或使用
          </Divider>

          <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
            {[GoogleOutlined, GithubOutlined].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Button
                  type="text"
                  shape="circle"
                  size="large"
                  icon={<Icon style={{ fontSize: 20 }} />}
                  style={{
                    width: 48,
                    height: 48,
                    color: "rgba(255,255,255,0.75)",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Login11() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login11Inner />
      </App>
    </MotionConfig>
  );
}
