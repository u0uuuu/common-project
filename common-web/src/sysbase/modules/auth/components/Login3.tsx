import { Button, Checkbox, Form, Input, Divider } from "antd";
import {
  UserOutlined,
  LockOutlined,
  SafetyOutlined,
  CloudOutlined,
} from "@ant-design/icons";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

interface LoginForm {
  username: string;
  password: string;
  captcha: string;
  remember: boolean;
}

export default function Login3({
  loading = false,
  title = "",
  name = "",
  onLogin,
}: SysLoginPageProps) {
  const onFinish = async (values: LoginForm) => {
    onLogin?.({
      username: values.username,
      password: values.password,
      captcha: "",
    });

    // try {
    //   console.log(values);

    //   await new Promise((resolve) => setTimeout(resolve, 1000));

    //   message.success("登录成功");
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        overflow: "hidden",
        background: "#f5f7fb",
        position: "relative",
      }}
    >
      {/* 背景渐变装饰 */}

      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          left: -180,
          top: -180,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#e6f7ff,#d6e4ff)",
          filter: "blur(10px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          right: -100,
          bottom: -120,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#f9f0ff,#efdbff)",
        }}
      />

      {/* 左侧品牌 */}

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 60,
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: 480,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
              color: "#1677ff",
              background: "#e6f4ff",
              marginBottom: 32,
            }}
          >
            G
          </div>

          <h1
            style={{
              fontSize: 42,
              margin: 0,
              color: "#1f2937",
              fontWeight: 700,
            }}
          >
            {title}
          </h1>

          <p
            style={{
              marginTop: 16,
              fontSize: 18,
              color: "#64748b",
            }}
          >
            {title}
          </p>

          <div
            style={{
              marginTop: 60,
              height: 220,
              width: 420,
              borderRadius: 24,
              background: "linear-gradient(135deg,#ffffff,#f1f5ff)",
              boxShadow: "0 20px 60px rgba(0,0,0,.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <CloudOutlined
              style={{
                fontSize: 100,
                color: "#91caff",
              }}
            />

            {[1, 2, 3].map((item) => (
              <span
                key={item}
                style={{
                  position: "absolute",
                  width: 80 + item * 30,
                  height: 80 + item * 30,
                  borderRadius: "50%",
                  border: "1px solid #bae0ff",
                  animation: `spin ${8 + item}s linear infinite`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 登录区域 */}

      <div
        style={{
          width: 520,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        <div
          style={{
            width: 400,
            background: "#fff",
            borderRadius: 20,
            padding: 40,
            boxShadow: "0 20px 50px rgba(15,23,42,.08)",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: 30,
            }}
          >
            <h2
              style={{
                marginBottom: 8,
              }}
            >
              {title}
            </h2>

            <span
              style={{
                color: "#94a3b8",
              }}
            >
              {name}
            </span>
          </div>

          <Form<LoginForm>
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              remember: true,
            }}
          >
            <Form.Item
              label="账号"
              name="username"
              rules={[
                {
                  required: true,
                  message: "请输入账号",
                },
              ]}
            >
              <Input
                size="large"
                prefix={<UserOutlined />}
                placeholder="请输入账号"
              />
            </Form.Item>

            <Form.Item
              label="密码"
              name="password"
              rules={[
                {
                  required: true,
                  message: "请输入密码",
                },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="请输入密码"
              />
            </Form.Item>

            <Form.Item
              label="验证码"
              name="captcha"
              rules={[
                {
                  required: false,
                  message: "请输入验证码",
                },
              ]}
            >
              <Input
                size="large"
                prefix={<SafetyOutlined />}
                placeholder="验证码"
                suffix={
                  <span
                    style={{
                      color: "#1677ff",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    8A3F
                  </span>
                }
              />
            </Form.Item>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <Checkbox>记住密码</Checkbox>

              <a>忘记密码</a>
            </div>

            <Button
              type="primary"
              size="large"
              block
              loading={loading}
              htmlType="submit"
            >
              登录
            </Button>
          </Form>

          <Divider
            plain
            style={{
              color: "#94a3b8",
            }}
          >
            企业管理平台
          </Divider>
        </div>
      </div>

      {/* 动画关键帧 */}

      <style>
        {`
          @keyframes spin {

            from {
              transform:rotate(0deg);
            }

            to {
              transform:rotate(360deg);
            }

          }
        `}
      </style>
    </div>
  );
}
