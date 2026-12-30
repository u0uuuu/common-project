import { App, Button, Form, Input } from "antd";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.32, 1];

function Login17Inner() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎，${values.account}`);
    }, 1000);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
        color: "#111",
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        style={{
          fontSize: 12,
          letterSpacing: 6,
          color: "#9ca3af",
          marginBottom: 40,
          textTransform: "uppercase",
        }}
      >
        Atelier
      </motion.div>

      {/* 主标题：字距由宽收拢 */}
      <motion.h1
        initial={{ opacity: 0, letterSpacing: "18px" }}
        animate={{ opacity: 1, letterSpacing: "1px" }}
        transition={{ duration: 0.9, ease: EASE }}
        style={{
          margin: 0,
          fontSize: 46,
          fontWeight: 300,
          color: "#111",
          textAlign: "center",
        }}
      >
        安静的登录
      </motion.h1>

      {/* 副标题：延迟淡入 */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
        style={{
          marginTop: 16,
          marginBottom: 56,
          fontSize: 15,
          color: "#9ca3af",
          fontWeight: 300,
        }}
      >
        少即是多 · 输入凭据即可继续
      </motion.p>

      <div style={{ width: 320 }}>
        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.55 }}
          >
            <Form.Item
              name="account"
              label={
                <span style={{ color: "#9ca3af", letterSpacing: 2 }}>账号</span>
              }
              rules={[{ required: true, message: "请输入账号" }]}
            >
              <Input
                variant="underlined"
                size="large"
                placeholder="name@studio.com"
                style={{ fontSize: 16, fontWeight: 300 }}
              />
            </Form.Item>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.65 }}
          >
            <Form.Item
              name="password"
              label={
                <span style={{ color: "#9ca3af", letterSpacing: 2 }}>密码</span>
              }
              rules={[{ required: true, message: "请输入密码" }]}
            >
              <Input.Password
                variant="underlined"
                size="large"
                placeholder="••••••••"
                style={{ fontSize: 16, fontWeight: 300 }}
              />
            </Form.Item>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.75 }}
            style={{ marginTop: 16 }}
          >
            <Button
              type="text"
              htmlType="submit"
              block
              loading={loading}
              style={{
                height: 52,
                borderRadius: 0,
                fontWeight: 500,
                letterSpacing: 4,
                color: "#fff",
                background: "#111",
                border: "none",
              }}
            >
              进入
            </Button>
          </motion.div>
        </Form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.9 }}
          style={{
            marginTop: 40,
            textAlign: "center",
            fontSize: 13,
            color: "#9ca3af",
            letterSpacing: 1,
          }}
        >
          需要帮助？ <a style={{ color: "#111" }}>联系我们</a>
        </motion.div>
      </div>
    </div>
  );
}

export default function Login17() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login17Inner />
      </App>
    </MotionConfig>
  );
}
