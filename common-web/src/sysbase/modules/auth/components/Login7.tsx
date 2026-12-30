import {
  GithubOutlined,
  LockOutlined,
  LoginOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Card, Divider, Form, Input, Typography } from "antd";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

const { Title, Text } = Typography;

export default function Login7({
  loading = false,
  title = "",
  name = "",
  onLogin,
}: SysLoginPageProps) {
  const handleSubmit = (values: { username: string; password: string }) => {
    onLogin?.({
      username: values.username,
      password: values.password,
      captcha: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 30,
        background:
          "radial-gradient(circle at 10% 20%, rgba(22,119,255,0.08), transparent 30%), radial-gradient(circle at 90% 80%, rgba(114,46,209,0.08), transparent 30%), #fafbfc",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          minHeight: "calc(100vh - 60px)",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 430 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div
              style={{
                display: "inline-flex",
                width: 64,
                height: 64,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 20,
                background: "#fff",
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
                color: "#1677ff",
                fontSize: 28,
                fontWeight: 800,
                marginBottom: 18,
              }}
            >
              7
            </div>

            <Title level={2} style={{ margin: 0 }}>
              {title}
            </Title>

            <Text type="secondary">{name}</Text>
          </div>

          <Card
            // variant={false}
            style={{
              borderRadius: 24,
              boxShadow: "0 18px 60px rgba(0,0,0,0.07)",
            }}
            styles={{
              body: {
                padding: 36,
              },
            }}
          >
            <Form layout="vertical" size="large" onFinish={handleSubmit}>
              <Form.Item
                name="username"
                label="用户名"
                rules={[{ required: true, message: "请输入用户名" }]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="请输入用户名"
                  style={{
                    height: 50,
                    borderRadius: 12,
                  }}
                />
              </Form.Item>

              <Form.Item
                name="password"
                label="密码"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="请输入密码"
                  style={{
                    height: 50,
                    borderRadius: 12,
                  }}
                />
              </Form.Item>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: -8,
                  marginBottom: 20,
                }}
              >
                <Button type="link" style={{ padding: 0 }}>
                  忘记密码？
                </Button>
              </div>

              <Button
                loading={loading}
                type="primary"
                htmlType="submit"
                block
                size="large"
                icon={<LoginOutlined />}
                style={{
                  height: 50,
                  borderRadius: 12,
                  fontWeight: 600,
                }}
              >
                登录
              </Button>
            </Form>

            <Divider style={{ margin: "28px 0 22px" }}>
              <Text type="secondary">快捷登录</Text>
            </Divider>

            <Button
              block
              size="large"
              icon={<GithubOutlined />}
              style={{
                height: 48,
                borderRadius: 12,
              }}
            >
              使用 GitHub 登录
            </Button>
          </Card>

          <div
            style={{
              textAlign: "center",
              marginTop: 24,
              fontSize: 13,
              color: "#98a2b3",
            }}
          >
            登录即表示您同意服务条款与隐私政策
          </div>
        </div>
      </div>
    </div>
  );
}
