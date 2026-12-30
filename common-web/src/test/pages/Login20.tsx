import {
  KeyOutlined,
  LockOutlined,
  ScanOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Button, Form, Input } from "antd";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

interface LoginForm {
  account: string;
  password: string;
}

const FULL_TITLE = "安全接入 · SECURE ACCESS";

function Login20Inner() {
  const { message } = App.useApp();
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const t = window.setInterval(() => {
      i += 1;
      setTyped(FULL_TITLE.slice(0, i));
      if (i >= FULL_TITLE.length) window.clearInterval(t);
    }, 70);
    return () => window.clearInterval(t);
  }, [reduce]);

  const title = reduce ? FULL_TITLE : typed;

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`身份已验证：${values.account}`);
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
        background: "#03060a",
        fontFamily:
          "'JetBrains Mono','SF Mono',Consolas,'Courier New',monospace",
      }}
    >
      {/* 网格 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.10) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* 扫描线 */}
      <motion.div
        initial={{ top: "0%" }}
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: 2,
          background:
            "linear-gradient(90deg, transparent, #34d399, transparent)",
          boxShadow: "0 0 18px 2px rgba(52,211,153,0.6)",
        }}
      />

      <div
        style={{
          position: "relative",
          width: 440,
          maxWidth: "92vw",
          padding: 42,
          background: "rgba(3,10,8,0.82)",
          border: "1px solid rgba(52,211,153,0.35)",
          borderRadius: 8,
          boxShadow: "0 0 40px -6px rgba(16,185,129,0.35)",
        }}
      >
        {/* 雷达角标 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <motion.div
            animate={{ rotate: reduce ? 0 : 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ color: "#34d399", fontSize: 26 }}
          >
            <ScanOutlined />
          </motion.div>
          <span
            style={{
              fontSize: 12,
              color: "rgba(52,211,153,0.7)",
              letterSpacing: 2,
            }}
          >
            SYS://LOGIN_GATE
          </span>
        </div>

        {/* 主标题：打字机 */}
        <h1
          style={{
            margin: "22px 0 0",
            fontSize: 24,
            fontWeight: 700,
            color: "#e7fff5",
            letterSpacing: 1,
            minHeight: 30,
          }}
        >
          {title}
          {!reduce && typed.length < FULL_TITLE.length && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              style={{ color: "#34d399" }}
            >
              _
            </motion.span>
          )}
        </h1>
        {/* 副标题 */}
        <p
          style={{
            margin: "10px 0 30px",
            fontSize: 13,
            color: "rgba(148,207,187,0.7)",
            lineHeight: 1.7,
          }}
        >
          请输入凭据完成身份核验，所有操作将被加密审计。
        </p>

        <Form<LoginForm>
          layout="vertical"
          requiredMark={false}
          onFinish={onFinish}
        >
          <Form.Item
            label={
              <span
                style={{ color: "#34d399", fontSize: 12, letterSpacing: 2 }}
              >
                ACCOUNT
              </span>
            }
            name="account"
            rules={[{ required: true, message: "请输入账号" }]}
          >
            <Input
              size="large"
              prefix={<UserOutlined style={{ color: "#34d399" }} />}
              placeholder="operator_id"
              style={{
                fontFamily: "inherit",
                height: 50,
                borderRadius: 4,
                background: "rgba(6,20,15,0.9)",
                border: "1px solid rgba(52,211,153,0.25)",
                color: "#e7fff5",
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span
                style={{ color: "#34d399", fontSize: 12, letterSpacing: 2 }}
              >
                PASSCODE
              </span>
            }
            name="password"
            rules={[{ required: true, message: "请输入口令" }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: "#34d399" }} />}
              placeholder="••••••••"
              style={{
                fontFamily: "inherit",
                height: 50,
                borderRadius: 4,
                background: "rgba(6,20,15,0.9)",
                border: "1px solid rgba(52,211,153,0.25)",
                color: "#e7fff5",
              }}
            />
          </Form.Item>

          <motion.div
            whileHover={{ scale: reduce ? 1 : 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              htmlType="submit"
              block
              size="large"
              loading={loading}
              icon={<KeyOutlined />}
              style={{
                height: 52,
                borderRadius: 4,
                border: "1px solid #34d399",
                background: "rgba(52,211,153,0.12)",
                color: "#34d399",
                fontFamily: "inherit",
                fontWeight: 700,
                letterSpacing: 4,
              }}
            >
              验证登录
            </Button>
          </motion.div>
        </Form>

        <div
          style={{
            marginTop: 24,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            color: "rgba(148,207,187,0.6)",
          }}
        >
          <span>[ 生物识别 ]</span>
          <span>[ 恢复访问 ]</span>
        </div>
      </div>
    </div>
  );
}

export default function Login20() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login20Inner />
      </App>
    </MotionConfig>
  );
}
