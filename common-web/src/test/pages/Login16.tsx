import {
  BarChartOutlined,
  LockOutlined,
  RocketOutlined,
  SafetyOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input } from "antd";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

const FEATURES = [
  { icon: RocketOutlined, text: "极速上手，5 分钟部署" },
  { icon: BarChartOutlined, text: "实时数据看板" },
  { icon: SafetyOutlined, text: "企业级安全合规" },
];

function Login16Inner() {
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
        display: "flex",
        width: "100vw",
        height: "100vh",
        background: "#0f172a",
      }}
    >
      {/* 左侧对角裁切品牌区 */}
      <div
        style={{
          position: "relative",
          width: "52%",
          overflow: "hidden",
          background: "linear-gradient(150deg,#0ea5e9,#4f46e5)",
          clipPath: "polygon(0 0, 100% 0, 78% 100%, 0 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 72px",
          color: "#fff",
        }}
      >
        <motion.div
          animate={{ y: [0, 24, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            right: -60,
            bottom: -60,
            width: 280,
            height: 280,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.25)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 1,
            marginBottom: 40,
          }}
        >
          ▲ VECTOR
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
          style={{
            margin: 0,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: -1,
          }}
        >
          为一个团队
          <br />
          打造的增长引擎
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.22 }}
          style={{ marginTop: 18, fontSize: 16, opacity: 0.9, maxWidth: 420 }}
        >
          登录，即刻掌握你的产品全貌。
        </motion.p>

        <div
          style={{
            marginTop: 48,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.32 + i * 0.1 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 15,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  background: "rgba(255,255,255,0.18)",
                }}
              >
                <f.icon />
              </div>
              {f.text}
            </motion.div>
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 750,
              color: "#0f172a",
            }}
          >
            欢迎登录
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.28 }}
            style={{ margin: "8px 0 30px", fontSize: 15, color: "#64748b" }}
          >
            请输入你的凭据以进入控制台
          </motion.p>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            initialValues={{ remember: true }}
            onFinish={onFinish}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.36 }}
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
                  style={{ height: 50, borderRadius: 14 }}
                />
              </Form.Item>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.44 }}
            >
              <Form.Item
                name="password"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
                  placeholder="密码"
                  style={{ height: 50, borderRadius: 14 }}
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
              <a style={{ fontSize: 14, color: "#4f46e5", fontWeight: 500 }}>
                忘记密码？
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.52 }}
            >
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
                    borderRadius: 14,
                    fontWeight: 700,
                    fontSize: 16,
                    background: "linear-gradient(135deg,#0ea5e9,#4f46e5)",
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
            <a style={{ color: "#4f46e5", fontWeight: 600 }}>申请试用</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Login16() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login16Inner />
      </App>
    </MotionConfig>
  );
}
