import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Collapse, Divider, Form, Input } from "antd";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

/* —— 视觉色板 —— */
const C = {
  ink: "#0F172A",
  sub: "#64748B",
  faint: "#94A3B8",
  line: "#E2E8F0",
  card: "#FFFFFF",
  primary: "#4F46E5",
  primaryDeep: "#4338CA",
  primarySoft: "#EEF2FF",
  google: "#4285F4",
  github: "#181717",
  apple: "#000000",
};

const FONT =
  "'Inter','PingFang SC','HarmonyOS Sans SC','Helvetica Neue',Arial,sans-serif";

/* —— 品牌图标 —— */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" width={20} height={20} aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width={20} height={20} fill={C.github} aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 384 512"
      width={18}
      height={20}
      fill={C.apple}
      aria-hidden
    >
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

const socials = [
  { name: "Google", icon: <GoogleIcon />, color: C.google },
  { name: "GitHub", icon: <GitHubIcon />, color: C.github },
  { name: "Apple", icon: <AppleIcon />, color: C.apple },
];

function Login22Inner() {
  const { message } = App.useApp();
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来 · ${values.email}`);
    }, 900);
  };

  const onSocial = (name: string) => {
    message.info(`即将跳转至 ${name} 登录…`);
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(160deg, #EEF2FF 0%, #F8FAFC 46%, #E0E7FF 100%)",
        color: C.ink,
        fontFamily: FONT,
        padding: "32px 20px",
      }}
    >
      {/* 背景装饰光斑 */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          top: "-180px",
          right: "-120px",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(99,102,241,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 480,
          height: 480,
          borderRadius: "50%",
          bottom: "-200px",
          left: "-140px",
          background:
            "radial-gradient(circle, rgba(168,85,247,0.16) 0%, rgba(168,85,247,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* 登录卡片 */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 448,
          background: C.card,
          borderRadius: 24,
          padding: "44px 40px 36px",
          boxShadow:
            "0 24px 64px -24px rgba(15,23,42,0.24), 0 2px 8px rgba(15,23,42,0.05)",
          border: "1px solid rgba(226,232,240,0.9)",
        }}
      >
        {/* 品牌标记 */}
        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: `linear-gradient(135deg, ${C.primary} 0%, #7C3AED 100%)`,
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 26,
            boxShadow: `0 12px 24px -8px ${C.primary}80`,
          }}
        >
          L
        </motion.div>

        {/* 主标题 + 副标题 */}
        <h1
          style={{
            margin: 0,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: -0.5,
            color: C.ink,
            lineHeight: 1.25,
          }}
        >
          欢迎回来
        </h1>
        <p
          style={{
            margin: "10px 0 0",
            fontSize: 14.5,
            lineHeight: 1.7,
            color: C.sub,
          }}
        >
          使用社交账号一键登录，或通过邮箱继续访问你的账户。
        </p>

        {/* 社交登录（主要方式） */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 32,
          }}
        >
          {socials.map((s) => (
            <Button
              key={s.name}
              block
              size="large"
              icon={s.icon}
              onClick={() => onSocial(s.name)}
              style={{
                height: 50,
                borderRadius: 12,
                border: `1px solid ${C.line}`,
                background: "#fff",
                color: C.ink,
                fontSize: 14.5,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = s.color;
                e.currentTarget.style.background = "#F8FAFC";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = C.line;
                e.currentTarget.style.background = "#fff";
              }}
            >
              使用 {s.name} 继续
            </Button>
          ))}
        </div>

        {/* 分隔线：或使用邮箱继续 */}
        <Divider
          plain
          style={{
            margin: "26px 0 8px",
            color: C.faint,
            fontSize: 13,
          }}
        >
          或使用邮箱继续
        </Divider>

        {/* 邮箱登录（折叠显示，作为次要方式） */}
        <Collapse
          ghost
          expandIconPosition="end"
          items={[
            {
              key: "email",
              label: (
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: C.primary,
                    letterSpacing: 0.2,
                  }}
                >
                  <MailOutlined style={{ marginRight: 8 }} />
                  邮箱 / 密码登录
                </span>
              ),
              children: (
                <Form<LoginForm>
                  layout="vertical"
                  requiredMark={false}
                  onFinish={onFinish}
                  initialValues={{ remember: true }}
                  style={{ marginTop: 16 }}
                >
                  <Form.Item
                    label="邮箱"
                    name="email"
                    rules={[
                      { required: true, message: "请输入邮箱地址" },
                      { type: "email", message: "邮箱格式不正确" },
                    ]}
                  >
                    <Input
                      size="large"
                      prefix={<MailOutlined style={{ color: C.faint }} />}
                      placeholder="you@example.com"
                      style={{
                        height: 46,
                        borderRadius: 10,
                        borderColor: C.line,
                        background: "#F8FAFC",
                      }}
                    />
                  </Form.Item>

                  <Form.Item
                    label="密码"
                    name="password"
                    rules={[
                      { required: true, message: "请输入密码" },
                      { min: 6, message: "密码至少 6 位" },
                    ]}
                  >
                    <Input.Password
                      size="large"
                      prefix={<LockOutlined style={{ color: C.faint }} />}
                      placeholder="••••••••"
                      style={{
                        height: 46,
                        borderRadius: 10,
                        borderColor: C.line,
                        background: "#F8FAFC",
                      }}
                    />
                  </Form.Item>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 20,
                    }}
                  >
                    <Form.Item name="remember" valuePropName="checked" noStyle>
                      <Checkbox style={{ fontSize: 13, color: C.sub }}>
                        记住我
                      </Checkbox>
                    </Form.Item>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      style={{
                        fontSize: 13,
                        color: C.primary,
                        fontWeight: 500,
                      }}
                    >
                      忘记密码？
                    </a>
                  </div>

                  <motion.div whileTap={{ scale: 0.99 }}>
                    <Button
                      htmlType="submit"
                      block
                      size="large"
                      loading={loading}
                      style={{
                        height: 48,
                        borderRadius: 12,
                        border: "none",
                        background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                        color: "#fff",
                        fontSize: 14.5,
                        fontWeight: 600,
                        boxShadow: `0 12px 24px -10px ${C.primary}90`,
                      }}
                    >
                      登录
                    </Button>
                  </motion.div>
                </Form>
              ),
            },
          ]}
          style={{ background: "transparent", border: "none" }}
        />

        {/* 底部协议 */}
        <p
          style={{
            margin: "22px 0 0",
            textAlign: "center",
            fontSize: 12.5,
            color: C.faint,
            lineHeight: 1.7,
          }}
        >
          登录即表示你同意我们的
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: C.primary, fontWeight: 500 }}
          >
            服务条款
          </a>
          与
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: C.primary, fontWeight: 500 }}
          >
            隐私政策
          </a>
        </p>
      </motion.div>
    </div>
  );
}

export default function Login22() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login22Inner />
      </App>
    </MotionConfig>
  );
}
