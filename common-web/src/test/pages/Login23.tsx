import {
  ArrowRightOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  LockOutlined,
  MailOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Divider, Form, Input } from "antd";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { useState } from "react";

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

/* —— 铁路主题视觉色板 —— */
const C = {
  ink: "#0E2233",
  sub: "#5B7080",
  faint: "#8CA0B0",
  line: "#DCE6F0",
  paper: "#F5F8FC",
  card: "#FFFFFF",
  primary: "#1E6FD9",
  primaryDeep: "#1558B0",
  blue: "#1E6FD9",
  red: "#E23A3A",
  skyTop: "#0B1E3A",
  skyMid: "#123A6B",
  skyBottom: "#1E5FA8",
  horizon: "#0E2A4D",
  orange: "#FF9B54",
  amber: "#FFC46B",
};

const FONT =
  "'Inter','PingFang SC','HarmonyOS Sans SC','Helvetica Neue',Arial,sans-serif";

/* 枕木坐标：间距 56，覆盖 -56 到 952，配合 x 循环实现无缝滑动 */
const sleepers = Array.from({ length: 19 }, (_, i) => -56 + i * 56);
/* 窗带分隔竖线坐标 */
const windowLines = Array.from({ length: 10 }, (_, i) => 232 + i * 44);
/* 速度线：位置、延迟与长度 */
const speedLines = [
  { y: 320, delay: 0, length: 150 },
  { y: 288, delay: 0.08, length: 110 },
  { y: 358, delay: 0.16, length: 130 },
  { y: 258, delay: 0.24, length: 90 },
  { y: 396, delay: 0.32, length: 120 },
  { y: 334, delay: 0.42, length: 160 },
  { y: 276, delay: 0.5, length: 100 },
  { y: 376, delay: 0.58, length: 140 },
];

/* 精细蓬松云朵 */
function Cloud({
  cx,
  cy,
  scale = 1,
  opacity = 1,
  drift = 60,
  duration = 20,
  delay = 0,
  reduce,
}: {
  cx: number;
  cy: number;
  scale?: number;
  opacity?: number;
  drift?: number;
  duration?: number;
  delay?: number;
  reduce: boolean | null;
}) {
  return (
    <motion.g
      opacity={opacity}
      animate={reduce ? {} : { x: [0, drift, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        <ellipse cx="0" cy="18" rx="82" ry="20" fill="url(#cloud23)" />
        <ellipse cx="-30" cy="8" rx="42" ry="24" fill="url(#cloud23)" />
        <ellipse cx="28" cy="10" rx="48" ry="26" fill="url(#cloud23)" />
        <ellipse cx="-46" cy="-6" rx="30" ry="22" fill="#FFFFFF" />
        <ellipse cx="0" cy="-16" rx="38" ry="28" fill="#FFFFFF" />
        <ellipse cx="40" cy="-6" rx="28" ry="20" fill="#FFFFFF" />
        <ellipse
          cx="-10"
          cy="-26"
          rx="26"
          ry="18"
          fill="#FFFFFF"
          opacity="0.96"
        />
        <ellipse cx="0" cy="36" rx="72" ry="8" fill="#0E2A4D" opacity="0.1" />
      </g>
    </motion.g>
  );
}

function Login23Inner() {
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
        fontFamily: FONT,
        overflow: "hidden",
      }}
    >
      {/* ========== 左：铁路高铁动画视觉区 ========== */}
      <motion.aside
        initial={{ opacity: 0, x: reduce ? 0 : -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="login23-aside"
        style={{
          flex: "1 1 56%",
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 42%, ${C.skyBottom} 78%, ${C.horizon} 100%)`,
          color: "#F5F8FC",
        }}
      >
        {/* —— 铁路场景 SVG 动画 —— */}
        <svg
          aria-hidden
          viewBox="0 0 900 600"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <defs>
            <linearGradient id="sky23" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.skyTop} />
              <stop offset="48%" stopColor={C.skyMid} />
              <stop offset="82%" stopColor={C.skyBottom} />
              <stop offset="100%" stopColor={C.horizon} />
            </linearGradient>
            <radialGradient id="sun23" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={C.amber} stopOpacity="0.9" />
              <stop offset="55%" stopColor={C.orange} stopOpacity="0.4" />
              <stop offset="100%" stopColor={C.orange} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mountain23" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#163A63" />
              <stop offset="100%" stopColor="#0B2340" />
            </linearGradient>
            <linearGradient id="track23" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2B3D" />
              <stop offset="100%" stopColor="#0C1A29" />
            </linearGradient>
            <linearGradient id="cloud23" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="62%" stopColor="#EAF2FB" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#C7DAEC" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="trainBody23" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="32%" stopColor="#F2F6FA" />
              <stop offset="62%" stopColor="#DCE6EF" />
              <stop offset="100%" stopColor="#B4C5D6" />
            </linearGradient>
            <linearGradient id="windowBand23" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1C3A57" />
              <stop offset="100%" stopColor="#0A1E32" />
            </linearGradient>
            <linearGradient id="windshield23" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4A769F" />
              <stop offset="45%" stopColor="#16324E" />
              <stop offset="100%" stopColor="#081B2E" />
            </linearGradient>
            <clipPath id="trainClip23">
              <path d="M200 336 H560 C600 336 664 344 700 396 C700 428 680 448 636 452 H200 Z" />
            </clipPath>
          </defs>

          {/* 天空 */}
          <rect width="900" height="600" fill="url(#sky23)" />

          {/* 太阳光晕 + 本体 */}
          <motion.circle
            cx="700"
            cy="148"
            r="132"
            fill="url(#sun23)"
            animate={
              reduce ? {} : { opacity: [0.65, 0.95, 0.65], scale: [1, 1.06, 1] }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "700px 148px" }}
          />
          <motion.circle
            cx="700"
            cy="148"
            r="52"
            fill={C.amber}
            animate={reduce ? {} : { y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* 远山 */}
          <path
            d="M0,430 L120,340 L240,395 L360,318 L480,398 L620,330 L760,405 L900,350 L900,600 L0,600 Z"
            fill="url(#mountain23)"
          />
          <path
            d="M0,470 L150,410 L300,462 L470,405 L640,468 L800,420 L900,450 L900,600 L0,600 Z"
            fill="#0B2340"
            opacity="0.85"
          />

          {/* 云朵（精细蓬松） */}
          <Cloud
            cx={170}
            cy={112}
            scale={0.9}
            drift={46}
            duration={20}
            reduce={reduce}
          />
          <Cloud
            cx={560}
            cy={74}
            scale={1.12}
            drift={-54}
            duration={26}
            reduce={reduce}
          />
          <Cloud
            cx={430}
            cy={160}
            scale={0.62}
            opacity={0.68}
            drift={34}
            duration={30}
            delay={2}
            reduce={reduce}
          />

          {/* 接触网支柱与接触网线（静态） */}
          <line
            x1="0"
            y1="300"
            x2="900"
            y2="300"
            stroke="#5B7080"
            strokeWidth="2.5"
          />
          {[80, 460, 840].map((x) => (
            <g key={x} stroke="#4A5C6E" fill="none" strokeLinecap="round">
              <line x1={x} y1="470" x2={x} y2="306" strokeWidth="5" />
              <line x1={x} y1="306" x2={x + 40} y2="306" strokeWidth="4" />
              <line x1={x + 40} y1="306" x2={x + 40} y2="300" strokeWidth="2" />
              <line x1={x} y1="330" x2={x + 24} y2="306" strokeWidth="3" />
            </g>
          ))}

          {/* 铁路路基 */}
          <rect x="0" y="448" width="900" height="152" fill="url(#track23)" />

          {/* 枕木：高速循环向左滑动，制造飞驰感 */}
          <motion.g
            animate={reduce ? {} : { x: [0, -56] }}
            transition={{ duration: 0.28, repeat: Infinity, ease: "linear" }}
          >
            {sleepers.map((x) => (
              <rect
                key={x}
                x={x}
                y={456}
                width={9}
                height={18}
                rx={2}
                fill="#22384E"
              />
            ))}
          </motion.g>

          {/* 钢轨 */}
          <rect x="0" y="450" width="900" height="3" fill="#9FB4CC" />
          <rect
            x="0"
            y="453"
            width="900"
            height="1"
            fill="#E7EFF8"
            opacity="0.9"
          />
          <rect x="0" y="462" width="900" height="3" fill="#9FB4CC" />
          <rect x="0" y="465" width="900" height="1" fill="#7A93AC" />

          {/* —— 复兴号高铁列车 —— */}
          <motion.g
            animate={reduce ? {} : { rotate: [0, 0.6, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "452px 394px" }}
          >
            {/* 车身（复兴号流线型） */}
            {/* <path
              d="M200 336 H560 C600 336 664 344 700 396 C700 428 680 448 636 452 H200 Z"
              fill="url(#trainBody23)"
            /> */}
            <path
              d="M200 336 H555 C610 336 655 348 682 375 C695 388 700 402 700 416 C700 437 687 449 666 451 C656 452 646 452 636 452 H200 Z"
              fill="url(#trainBody23)"
            />

            <g clipPath="url(#trainClip23)">
              {/* 车顶高光 */}
              <rect
                x="200"
                y="340"
                width="464"
                height="4"
                fill="#FFFFFF"
                opacity="0.85"
              />
              {/* 车顶空调机组 */}
              <rect
                x="382"
                y="328"
                width="86"
                height="9"
                rx="4"
                fill="#C7D6E4"
              />
              <rect
                x="392"
                y="328"
                width="18"
                height="9"
                rx="3"
                fill="#9FB4CC"
              />

              {/* 贯通式车窗带 */}
              <rect
                x="214"
                y="360"
                width="440"
                height="38"
                rx="7"
                fill="url(#windowBand23)"
              />
              {/* 窗带反光 */}
              <rect
                x="216"
                y="362"
                width="436"
                height="5"
                rx="2.5"
                fill="#7FA3C4"
                opacity="0.5"
              />
              {/* 车窗分隔 */}
              {windowLines.map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="363"
                  x2={x}
                  y2="395"
                  stroke="#F2F6FA"
                  strokeWidth="1.6"
                  opacity="0.5"
                />
              ))}

              {/* 红色腰线 + 金色细线 */}
              <rect x="204" y="410" width="454" height="5" fill={C.red} />
              <rect
                x="204"
                y="416"
                width="454"
                height="1.5"
                fill="#E9B44C"
                opacity="0.9"
              />

              {/* 车门 */}
              <g>
                <rect
                  x="344"
                  y="398"
                  width="44"
                  height="44"
                  rx="3"
                  fill="#DCE6EF"
                />
                <line
                  x1="366"
                  y1="398"
                  x2="366"
                  y2="442"
                  stroke="#9FB4CC"
                  strokeWidth="1.5"
                />
                <rect
                  x="356"
                  y="414"
                  width="8"
                  height="4"
                  rx="2"
                  fill="#5B7080"
                />
                <rect
                  x="356"
                  y="424"
                  width="8"
                  height="4"
                  rx="2"
                  fill="#5B7080"
                />
              </g>
              <g>
                <rect
                  x="496"
                  y="398"
                  width="44"
                  height="44"
                  rx="3"
                  fill="#DCE6EF"
                />
                <line
                  x1="518"
                  y1="398"
                  x2="518"
                  y2="442"
                  stroke="#9FB4CC"
                  strokeWidth="1.5"
                />
                <rect
                  x="508"
                  y="414"
                  width="8"
                  height="4"
                  rx="2"
                  fill="#5B7080"
                />
                <rect
                  x="508"
                  y="424"
                  width="8"
                  height="4"
                  rx="2"
                  fill="#5B7080"
                />
              </g>

              {/* 底部裙板 */}
              <rect x="200" y="438" width="464" height="14" fill="#26384A" />
              <rect
                x="200"
                y="438"
                width="464"
                height="2"
                fill="#5B7080"
                opacity="0.6"
              />
            </g>

            {/* 车头排障器 */}
            <path d="M634 440 L690 440 L682 452 L640 452 Z" fill="#1C2B3A" />

            {/* 受电弓 */}
            <g
              stroke="#3A4C5E"
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
            >
              <rect
                x="444"
                y="326"
                width="52"
                height="10"
                rx="3"
                fill="#22384E"
                stroke="none"
              />
              <rect
                x="452"
                y="322"
                width="8"
                height="6"
                rx="1"
                fill="#9FB4CC"
                stroke="none"
              />
              <rect
                x="480"
                y="322"
                width="8"
                height="6"
                rx="1"
                fill="#9FB4CC"
                stroke="none"
              />
              <line x1="456" y1="326" x2="480" y2="312" />
              <line x1="456" y1="326" x2="476" y2="314" />
              <line x1="480" y1="312" x2="502" y2="304" />
              <line x1="464" y1="320" x2="466" y2="304" strokeWidth="1.8" />
            </g>
            <rect
              x="470"
              y="300"
              width="66"
              height="5"
              rx="2.5"
              fill="#4A5C6E"
            />
            <rect x="470" y="300" width="66" height="2" rx="1" fill="#9FB4CC" />
          </motion.g>

          {/* 速度线：极速向左划过，强化飞驰感 */}
          {speedLines.map((s) => (
            <motion.rect
              key={s.y}
              x="920"
              y={s.y}
              width={s.length}
              height="2.5"
              rx="1.25"
              fill="rgba(255,255,255,0.6)"
              animate={
                reduce ? {} : { x: [920, 300, -180], opacity: [0, 1, 0] }
              }
              transition={{
                duration: 0.6,
                repeat: Infinity,
                ease: "linear",
                delay: s.delay,
              }}
            />
          ))}
        </svg>

        {/* 顶部品牌 Logo */}
        <header
          style={{
            position: "absolute",
            top: 40,
            left: 48,
            zIndex: 3,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.35)",
              backdropFilter: "blur(8px)",
              display: "grid",
              placeItems: "center",
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            路
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>
              铁路通
            </div>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: 4,
                opacity: 0.72,
                textTransform: "uppercase",
              }}
            >
              Railink · High-speed
            </div>
          </div>
        </header>

        {/* 底部视觉标语 */}
        <div
          style={{
            position: "absolute",
            left: 48,
            bottom: 44,
            zIndex: 3,
            maxWidth: 460,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 11,
              letterSpacing: 5,
              color: C.amber,
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <ThunderboltOutlined />
            Running at 350 km/h
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{
              fontSize: "clamp(26px, 3vw, 40px)",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#FFFFFF",
              textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            }}
          >
            跨越山海，
            <br />
            准时抵达每一站。
          </motion.div>
        </div>
      </motion.aside>

      {/* ========== 右：表单区 ========== */}
      <main
        className="login23-main"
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
      >
        {/* 顶部辅助 */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            color: C.sub,
          }}
        >
          <span>还没有账号？</span>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: C.primary, fontWeight: 600 }}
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
            maxWidth: 400,
            width: "100%",
            margin: "0 auto",
            padding: "32px 0",
          }}
        >
          {/* 主标题 + 副标题 */}
          <div
            style={{
              width: 46,
              height: 5,
              borderRadius: 3,
              background: `linear-gradient(90deg, ${C.primary}, ${C.red})`,
              marginBottom: 22,
            }}
          />
          <h1
            style={{
              margin: 0,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: -0.5,
              color: C.ink,
              lineHeight: 1.2,
            }}
          >
            驶向下一站
          </h1>
          <p
            style={{
              margin: "12px 0 0",
              fontSize: 14.5,
              lineHeight: 1.75,
              color: C.sub,
            }}
          >
            登录铁路通账户，跨越山海，准时抵达每一站。
          </p>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            onFinish={onFinish}
            initialValues={{ remember: true }}
            style={{ marginTop: 32 }}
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
                  height: 50,
                  borderRadius: 12,
                  border: `1px solid ${C.line}`,
                  background: C.card,
                  fontSize: 14,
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
                iconRender={(visible) =>
                  visible ? (
                    <EyeOutlined style={{ color: C.faint }} />
                  ) : (
                    <EyeInvisibleOutlined style={{ color: C.faint }} />
                  )
                }
                style={{
                  height: 50,
                  borderRadius: 12,
                  border: `1px solid ${C.line}`,
                  background: C.card,
                  fontSize: 14,
                }}
              />
            </Form.Item>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                margin: "2px 0 22px",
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
                style={{ fontSize: 13, color: C.primary, fontWeight: 500 }}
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
                icon={
                  !loading && (
                    <ArrowRightOutlined
                      style={{ marginLeft: 6, fontSize: 14 }}
                    />
                  )
                }
                iconPosition="end"
                style={{
                  height: 52,
                  borderRadius: 12,
                  border: "none",
                  background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: 1,
                  boxShadow: `0 14px 26px -12px ${C.primary}90`,
                }}
              >
                极速登录
              </Button>
            </motion.div>
          </Form>

          {/* 分隔线 */}
          <Divider
            plain
            style={{
              margin: "28px 0 8px",
              color: C.faint,
              fontSize: 12.5,
            }}
          >
            其他登录方式
          </Divider>

          {/* 短信验证码登录 */}
          <Button
            block
            size="large"
            icon={<ThunderboltOutlined />}
            onClick={() => message.info("短信验证码登录功能即将上线")}
            style={{
              height: 48,
              borderRadius: 12,
              border: `1px solid ${C.line}`,
              background: C.card,
              color: C.ink,
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            使用短信验证码登录
          </Button>

          {/* 底部协议 */}
          <p
            style={{
              margin: "26px 0 0",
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

        {/* 底部版权 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11.5,
            color: C.faint,
            letterSpacing: 1,
          }}
        >
          <span>© 2026 Railink 铁路通</span>
          <span style={{ display: "flex", gap: 16 }}>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ color: "inherit" }}
            >
              帮助
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ color: "inherit" }}
            >
              客服
            </a>
          </span>
        </div>
      </main>

      {/* 响应式：窄屏隐藏左侧视觉区 */}
      <style>{`
        .login23-aside { transition: flex .3s ease; }
        @media (max-width: 960px) {
          .login23-aside { display: none !important; }
          .login23-main { min-width: 0 !important; padding: 40px 28px !important; }
        }
        .login23-main input::placeholder { color: rgba(92,112,128,0.5); }
        .login23-main .ant-form-item-label > label { height: auto !important; margin-bottom: 6px !important; }
      `}</style>
    </div>
  );
}

export default function Login23() {
  return (
    <MotionConfig reducedMotion="user">
      <App>
        <Login23Inner />
      </App>
    </MotionConfig>
  );
}
