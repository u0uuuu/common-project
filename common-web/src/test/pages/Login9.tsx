import { App, Button, Form, Input } from "antd";
import { useState } from "react";

interface LoginForm {
  user: string;
  pass: string;
}

const mono =
  "'JetBrains Mono','SF Mono','Cascadia Code','Fira Code',Consolas,monospace";

/**
 * Login9 —— 极客终端等宽风
 * 仿终端窗口：标题栏三色圆点、等宽字体、绿色字符、$ 提示符输入。
 */
export default function Login9() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`login ok :: ${values.user}`);
    }, 900);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0d1117",
        fontFamily: mono,
      }}
    >
      <div
        style={{
          width: 520,
          borderRadius: 12,
          overflow: "hidden",
          background: "#0b0f14",
          border: "1px solid #1f2937",
          boxShadow: "0 30px 80px -20px rgba(0,0,0,0.8)",
        }}
      >
        {/* 标题栏 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 16px",
            background: "#161b22",
            borderBottom: "1px solid #1f2937",
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ff5f56",
            }}
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ffbd2e",
            }}
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#27c93f",
            }}
          />
          <span style={{ marginLeft: 12, fontSize: 13, color: "#8b949e" }}>
            user@dev: ~/login
          </span>
        </div>

        {/* 内容 */}
        <div style={{ padding: "28px 32px 34px" }}>
          <div style={{ fontSize: 13, color: "#38bdf8", lineHeight: 1.9 }}>
            $ ssh secure@term.login
            <br />
            <span style={{ color: "#7ee787" }}># welcome to terminal auth</span>
            <br />
            <span style={{ color: "#8b949e" }}># enter your credentials ↓</span>
          </div>

          <Form<LoginForm>
            layout="vertical"
            requiredMark={false}
            onFinish={onFinish}
            style={{ marginTop: 22 }}
          >
            <Form.Item
              name="user"
              rules={[{ required: true, message: "username required" }]}
              style={{ marginBottom: 18 }}
            >
              <Input
                addonBefore={
                  <span style={{ fontFamily: mono, color: "#7ee787" }}>
                    login:
                  </span>
                }
                placeholder="root"
                variant="filled"
                style={{ fontFamily: mono, height: 46 }}
              />
            </Form.Item>

            <Form.Item
              name="pass"
              rules={[{ required: true, message: "password required" }]}
              style={{ marginBottom: 26 }}
            >
              <Input.Password
                addonBefore={
                  <span style={{ fontFamily: mono, color: "#7ee787" }}>
                    passwd:
                  </span>
                }
                placeholder="********"
                variant="filled"
                style={{ fontFamily: mono, height: 46 }}
              />
            </Form.Item>

            <Button
              htmlType="submit"
              block
              loading={loading}
              style={{
                height: 48,
                borderRadius: 8,
                border: "1px solid #238636",
                background: "#16351f",
                color: "#7ee787",
                fontFamily: mono,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              $ authenticate
            </Button>
          </Form>

          <div
            style={{
              marginTop: 22,
              fontSize: 12,
              color: "#6e7681",
              lineHeight: 1.8,
            }}
          >
            <span style={{ color: "#7ee787" }}>&gt;</span> tip: 忘记密码请联系{" "}
            <span style={{ color: "#38bdf8" }}>admin@term.login</span>
            <br />
            <span style={{ color: "#7ee787" }}>&gt;</span> 没有账户？{" "}
            <span style={{ color: "#38bdf8", cursor: "pointer" }}>
              ./register --now
            </span>
            <span style={{ marginLeft: 2, color: "#7ee787" }}>▋</span>
          </div>
        </div>
      </div>
    </div>
  );
}
