import {
  ArrowRightOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  LockOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input } from "antd";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

/* —— 视觉色板 —— */
const C = {
  ink: "#1B1F2A",
  paper: "#FBF7F1",
  cream: "#F3ECDF",
  clay: "#C96F4A",
  amber: "#E9B44C",
  plum: "#5B2A4A",
  sage: "#7A9070",
  line: "rgba(27,31,42,0.14)",
};

const SERIF =
  "'Cormorant Garamond','Source Han Serif SC','Songti SC',Georgia,serif";
const SANS =
  "'Inter','PingFang SC','HarmonyOS Sans SC','Helvetica Neue',Arial,sans-serif";

function Login21Inner() {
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

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        background: C.paper,
        color: C.ink,
        fontFamily: SANS,
        overflow: "hidden",
      }}
    >
      {/* ========== 左：品牌视觉区 ========== */}
      <motion.aside
        initial={{ opacity: 0, x: reduce ? 0 : -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          flex: "1 1 56%",
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(160deg, ${C.plum} 0%, #8A3E3E 45%, ${C.clay} 100%)`,
          color: C.cream,
          padding: "56px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
        className="login21-aside"
      >
        {/* 颗粒质感 */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "3px 3px",
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />

        {/* 抽象插画：日落山景 */}
        <svg
          aria-hidden
          viewBox="0 0 600 600"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 0.95,
          }}
        >
          <defs>
            <radialGradient id="sun21" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={C.amber} stopOpacity="0.95" />
              <stop offset="60%" stopColor={C.amber} stopOpacity="0.35" />
              <stop offset="100%" stopColor={C.amber} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ridge21" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3A1B33" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#1B0F1A" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="ridge21b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5B2A4A" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#2A1424" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* 太阳光晕 */}
          <motion.circle
            cx="380"
            cy="280"
            r="200"
            fill="url(#sun21)"
            animate={
              reduce ? {} : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "380px 280px" }}
          />
          {/* 太阳本体 */}
          <motion.circle
            cx="380"
            cy="280"
            r="78"
            fill={C.amber}
            animate={reduce ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* 远山 */}
          <path
            d="M0,420 L90,340 L160,395 L240,310 L330,400 L420,345 L520,415 L600,360 L600,600 L0,600 Z"
            fill="url(#ridge21b)"
          />
          {/* 近山 */}
          <path
            d="M0,480 L80,430 L170,475 L260,415 L360,485 L460,440 L560,495 L600,470 L600,600 L0,600 Z"
            fill="url(#ridge21)"
          />

          {/* 飞鸟 */}
          <motion.g
            animate={reduce ? {} : { x: [0, 40, 0], y: [0, -10, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            stroke={C.cream}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          >
            <path d="M120,180 q10,-8 20,0 q10,-8 20,0" />
            <path d="M180,210 q8,-6 16,0 q8,-6 16,0" />
            <path d="M90,230 q6,-5 12,0 q6,-5 12,0" />
          </motion.g>
        </svg>

        {/* 顶部 Logo */}
        <header
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 12,
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: C.cream,
              color: C.plum,
              display: "grid",
              placeItems: "center",
              fontFamily: SERIF,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            A
          </div>
          <div style={{ lineHeight: 1.15 }}>
            <div
              style={{
                fontFamily: SERIF,
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              Atelier
            </div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: 4,
                opacity: 0.75,
                textTransform: "uppercase",
              }}
            >
              Studio · 2026
            </div>
          </div>
        </header>

        {/* 中部文案 */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 520 }}>
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              fontSize: 11,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: C.amber,
              marginBottom: 18,
            }}
          >
            — Sign in to continue
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(40px, 4.6vw, 64px)",
              lineHeight: 1.05,
              fontWeight: 500,
              margin: 0,
              color: "#FFF8EC",
              textShadow: "0 2px 24px rgba(0,0,0,0.18)",
            }}
          >
            慢一点，
            <br />
            <em style={{ fontStyle: "italic", color: C.amber }}>遇见更好的</em>
            <br />
            工作方式。
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{
              marginTop: 22,
              fontSize: 14.5,
              lineHeight: 1.85,
              color: "rgba(251,247,241,0.78)",
              maxWidth: 440,
            }}
          >
            Atelier 是为创作者打造的一体化协作平台。
            <br />
            登录以同步你的项目、灵感板与团队动态。
          </motion.p>
        </div>

        {/* 底部引言 */}
        <footer
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            gap: 14,
            paddingTop: 24,
            borderTop: "1px solid rgba(251,247,241,0.2)",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${C.amber}, ${C.clay})`,
              flexShrink: 0,
              border: "2px solid rgba(251,247,241,0.5)",
            }}
          />
          <div style={{ fontSize: 12.5, lineHeight: 1.6, opacity: 0.85 }}>
            <span
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 14 }}
            >
              “设计是沉默的善意。”
            </span>
            <div
              style={{
                marginTop: 2,
                letterSpacing: 2,
                fontSize: 10.5,
                opacity: 0.7,
              }}
            >
              — LINA · 产品主理人
            </div>
          </div>
        </footer>
      </motion.aside>

      {/* ========== 右：表单区 ========== */}
      <main
        style={{
          flex: "1 1 44%",
          minWidth: 420,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          padding: "48px 64px",
          background: C.paper,
          overflowY: "auto",
        }}
        className="login21-main"
      >
        {/* 顶部辅助 */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            color: "rgba(27,31,42,0.6)",
          }}
        >
          <span>还没有账号？</span>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              color: C.clay,
              fontWeight: 600,
              borderBottom: `1px solid ${C.clay}`,
              paddingBottom: 1,
            }}
          >
            立即注册
          </a>
        </div>

        {/* 表单容器 */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            maxWidth: 380,
            width: "100%",
            margin: "0 auto",
            padding: "32px 0",
          }}
        >
          <div
            style={{
              fontSize: 11,
              letterSpacing: 5,
              color: C.clay,
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            Welcome back
          </div>
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: 38,
              fontWeight: 500,
              lineHeight: 1.15,
              margin: "0 0 8px",
              color: C.ink,
            }}
          >
            登录你的账户
          </h2>
          <p
            style={{
              margin: "0 0 32px",
              fontSize: 13.5,
              color: "rgba(27,31,42,0.55)",
              lineHeight: 1.7,
            }}
          >
            请输入下方信息以继续，我们重视你的隐私安全。
          </p>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            onFinish={onFinish}
            initialValues={{ remember: true }}
          >
            <Form.Item
              label={
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: 2.5,
                    textTransform: "uppercase",
                    color: "rgba(27,31,42,0.55)",
                    fontWeight: 500,
                  }}
                >
                  Email · 邮箱
                </span>
              }
              name="email"
              rules={[
                { required: true, message: "请输入邮箱地址" },
                { type: "email", message: "邮箱格式不正确" },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined style={{ color: C.clay }} />}
                placeholder="you@example.com"
                style={{
                  height: 50,
                  borderRadius: 6,
                  border: `1px solid ${C.line}`,
                  background: "#FFFFFF",
                  fontFamily: SANS,
                  fontSize: 14,
                  paddingInlineStart: 14,
                }}
              />
            </Form.Item>

            <Form.Item
              label={
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: 2.5,
                    textTransform: "uppercase",
                    color: "rgba(27,31,42,0.55)",
                    fontWeight: 500,
                  }}
                >
                  Password · 密码
                </span>
              }
              name="password"
              rules={[
                { required: true, message: "请输入密码" },
                { min: 6, message: "密码至少 6 位" },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: C.clay }} />}
                placeholder="••••••••"
                iconRender={(visible) =>
                  visible ? (
                    <EyeOutlined style={{ color: "rgba(27,31,42,0.45)" }} />
                  ) : (
                    <EyeInvisibleOutlined
                      style={{ color: "rgba(27,31,42,0.45)" }}
                    />
                  )
                }
                style={{
                  height: 50,
                  borderRadius: 6,
                  border: `1px solid ${C.line}`,
                  background: "#FFFFFF",
                  fontFamily: SANS,
                  fontSize: 14,
                  paddingInlineStart: 14,
                }}
              />
            </Form.Item>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                margin: "4px 0 24px",
              }}
            >
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox style={{ fontSize: 13, color: "rgba(27,31,42,0.7)" }}>
                  记住我
                </Checkbox>
              </Form.Item>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                style={{
                  fontSize: 13,
                  color: C.clay,
                  fontWeight: 500,
                }}
              >
                忘记密码？
              </a>
            </div>

            <motion.div whileTap={{ scale: 0.985 }}>
              <Button
                htmlType="submit"
                block
                size="large"
                loading={loading}
                icon={
                  !loading && (
                    <ArrowRightOutlined
                      style={{ marginLeft: 6, fontSize: 14 }}
                    />
                  )
                }
                iconPosition="end"
                style={{
                  height: 54,
                  borderRadius: 999,
                  border: "none",
                  background: C.ink,
                  color: C.cream,
                  fontFamily: SANS,
                  fontSize: 14.5,
                  fontWeight: 600,
                  letterSpacing: 3,
                  boxShadow: "0 10px 24px -10px rgba(27,31,42,0.5)",
                }}
              >
                登 录
              </Button>
            </motion.div>
          </Form>

          {/* 分隔线 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              margin: "28px 0 18px",
              color: "rgba(27,31,42,0.4)",
              fontSize: 11,
              letterSpacing: 3,
            }}
          >
            <div style={{ flex: 1, height: 1, background: C.line }} />
            <span>OR CONTINUE WITH</span>
            <div style={{ flex: 1, height: 1, background: C.line }} />
          </div>

          {/* 第三方登录 */}
          <div style={{ display: "flex", gap: 10 }}>
            {["G", "", "f"].map((ch, i) => (
              <button
                key={i}
                type="button"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 999,
                  border: `1px solid ${C.line}`,
                  background: "#fff",
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: 600,
                  color: C.ink,
                  fontFamily: SERIF,
                  transition: "all .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = C.cream;
                  e.currentTarget.style.borderColor = C.clay;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.borderColor = C.line;
                }}
              >
                {ch || "X"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 底部 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11.5,
            color: "rgba(27,31,42,0.45)",
            letterSpacing: 1,
          }}
        >
          <span>© 2026 Atelier Studio</span>
          <span style={{ display: "flex", gap: 16 }}>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ color: "inherit" }}
            >
              隐私
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ color: "inherit" }}
            >
              条款
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ color: "inherit" }}
            >
              帮助
            </a>
          </span>
        </div>
      </main>

      {/* 响应式：窄屏隐藏左侧视觉区 */}
      <style>{`
        .login21-aside { transition: flex .3s ease; }
        @media (max-width: 960px) {
          .login21-aside { display: none !important; }
          .login21-main { min-width: 0 !important; padding: 40px 28px !important; }
        }
        .login21-main input::placeholder { color: rgba(27,31,42,0.32); }
        .ant-form-item-label > label { height: auto !important; margin-bottom: 6px !important; }
      `}</style>
    </div>
  );
}

export default function Login21() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login21Inner />
      </App>
    </MotionConfig>
  );
}
