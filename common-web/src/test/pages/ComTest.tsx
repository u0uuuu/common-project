import {
  DingdingOutlined,
  GithubOutlined,
  LockOutlined,
  UserOutlined,
  WechatOutlined,
} from "@ant-design/icons";
import {
  App,
  Button,
  Card,
  Checkbox,
  ConfigProvider,
  Divider,
  Form,
  Input,
  theme,
} from "antd";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

const BG_URL =
  "https://file.tob.design/72cf/png/72cf38709815256775c75035ef864db1.png";

const css = `
.gl-root { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
.gl-card-in { animation: glIn 0.6s cubic-bezier(0.23,1,0.32,1) both; }
@keyframes glIn { from { opacity: 0; transform: translateY(14px) scale(0.985); } to { opacity: 1; transform: none; } }
.gl-btn { transition: transform 0.12s cubic-bezier(0.23,1,0.32,1), box-shadow 0.2s ease; }
.gl-btn:active { transform: scale(0.985); }
.gl-link { color: rgba(255,255,255,0.66); text-decoration: none; transition: color 0.18s ease; }
.gl-link:hover { color: #ffffff; }
.gl-social { transition: transform 0.12s cubic-bezier(0.23,1,0.32,1), background 0.2s ease, color 0.2s ease; }
.gl-social:hover { background: rgba(255,255,255,0.12) !important; color: #ffffff !important; }
.gl-social:active { transform: scale(0.94); }
@media (prefers-reduced-motion: reduce) {
  .gl-card-in { animation: none; }
  .gl-btn:active, .gl-social:active { transform: none; }
}
`;

function LoginPage() {
  const { message } = App.useApp();
  const [form] = Form.useForm<LoginForm>();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    // 模拟登录请求
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.account}`);
    }, 1200);
  };

  return (
    <div
      className="gl-root"
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        backgroundImage: `url('${BG_URL}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>{css}</style>
      {/*  scrim：保证卡片与浅色文字在任何背景图上都稳定可读 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 120% at 50% 0%, rgba(20,28,48,0.35) 0%, rgba(8,11,20,0.72) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Card
          className="gl-card-in"
          variant="borderless"
          styles={{
            root: {
              width: 420,
              maxWidth: "100%",
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(24px) saturate(160%)",
              WebkitBackdropFilter: "blur(24px) saturate(160%)",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: 20,
              boxShadow:
                "0 24px 60px -12px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
            },
            body: { padding: 40 },
          }}
        >
          {/* 品牌标识 */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                display: "grid",
                placeItems: "center",
                fontSize: 20,
                color: "#fff",
                background: "linear-gradient(135deg, #5B8CFF 0%, #7C5BFF 100%)",
                boxShadow: "0 6px 16px -4px rgba(91,140,255,0.6)",
              }}
            >
              ◈
            </div>
            <div style={{ lineHeight: 1.2 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#fff",
                  letterSpacing: 0.2,
                }}
              >
                通用管理系统
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
                Management Console
              </div>
            </div>
          </div>

          {/* 主标题 —— 焦点 */}
          <div style={{ marginTop: 32 }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 650,
                color: "#fff",
                letterSpacing: -0.5,
                textWrap: "balance",
              }}
            >
              欢迎回来
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 14,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              请登录你的账号以继续
            </div>
          </div>

          <Form<LoginForm>
            form={form}
            layout="vertical"
            requiredMark={false}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            style={{ marginTop: 28 }}
          >
            <Form.Item
              name="account"
              label="账号"
              rules={[{ required: true, message: "请输入用户名 / 邮箱" }]}
              style={{ marginBottom: 18 }}
            >
              <Input
                size="large"
                allowClear
                prefix={
                  <UserOutlined style={{ color: "rgba(255,255,255,0.45)" }} />
                }
                placeholder="用户名 / 手机号 / 邮箱"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="密码"
              rules={[{ required: true, message: "请输入密码" }]}
              style={{ marginBottom: 8 }}
            >
              <Input.Password
                size="large"
                prefix={
                  <LockOutlined style={{ color: "rgba(255,255,255,0.45)" }} />
                }
                placeholder="请输入密码"
                autoComplete="current-password"
              />
            </Form.Item>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>记住我</Checkbox>
              </Form.Item>
              <a
                className="gl-link"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                忘记密码？
              </a>
            </div>

            <Button
              className="gl-btn"
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
            >
              登 录
            </Button>
          </Form>

          <Divider
            plain
            style={{ margin: "28px 0 20px", color: "rgba(255,255,255,0.45)" }}
          >
            其他登录方式
          </Divider>

          <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
            {[WechatOutlined, DingdingOutlined, GithubOutlined].map(
              (Icon, i) => (
                <Button
                  key={i}
                  className="gl-social"
                  type="text"
                  shape="circle"
                  size="large"
                  icon={<Icon />}
                  style={{
                    width: 44,
                    height: 44,
                    color: "rgba(255,255,255,0.7)",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                />
              ),
            )}
          </div>

          <div
            style={{
              marginTop: 28,
              textAlign: "center",
              fontSize: 14,
              color: "rgba(255,255,255,0.55)",
            }}
          >
            还没有账号？{" "}
            <a
              className="gl-link"
              style={{ color: "#5B8CFF" }}
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              立即注册
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function ComTest() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: "#5B8CFF",
          borderRadius: 12,
          fontSize: 14,
          colorText: "#ffffff",
          colorTextSecondary: "rgba(255,255,255,0.65)",
        },
        components: {
          Form: { labelColor: "rgba(255,255,255,0.75)" },
          Input: {
            colorBgContainer: "rgba(255,255,255,0.06)",
            colorBorder: "rgba(255,255,255,0.14)",
            hoverBorderColor: "rgba(255,255,255,0.30)",
            activeBorderColor: "#5B8CFF",
            activeShadow: "0 0 0 3px rgba(91,140,255,0.20)",
            colorTextPlaceholder: "rgba(255,255,255,0.38)",
          },
        },
      }}
    >
      <App>
        <LoginPage />
      </App>
    </ConfigProvider>
  );
}
