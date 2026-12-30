import {
  ArrowRightOutlined,
  LockOutlined,
  MailOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { Button, Card, Form, Input, Typography } from "antd";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

const { Title, Text } = Typography;

export default function Login6({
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
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: "#f7f9fc",
      }}
    >
      <Card
        // bordered={false}
        style={{
          width: 960,
          maxWidth: "100%",
          overflow: "hidden",
          borderRadius: 24,
          boxShadow: "0 20px 70px rgba(31, 35, 41, 0.08)",
        }}
        styles={{ body: { padding: 0 } }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            minHeight: 560,
          }}
        >
          <div
            style={{
              padding: 52,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: "#f0f6ff",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#1677ff",
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#1677ff",
                    color: "#fff",
                  }}
                >
                  L
                </div>
                {title}
              </div>

              <Title
                style={{
                  marginTop: 80,
                  marginBottom: 18,
                  fontSize: 40,
                  lineHeight: 1.2,
                }}
              >
                简单，
                <br />
                专注，
                <br />
                高效。
              </Title>

              <Text type="secondary" style={{ fontSize: 16 }}>
                一个简洁而高效的管理平台，
                <br />
                帮助您轻松完成日常工作。
              </Text>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "#667085",
              }}
            >
              <SafetyCertificateOutlined />
              <span>安全可靠的数据保护</span>
            </div>
          </div>

          <div
            style={{
              padding: 52,
              display: "flex",
              alignItems: "center",
              background: "#fff",
            }}
          >
            <div style={{ width: "100%" }}>
              <div style={{ marginBottom: 36 }}>
                <Title level={2} style={{ marginBottom: 8 }}>
                  {title}
                </Title>
                <Text type="secondary">{name}</Text>
              </div>

              <Form layout="vertical" size="large" onFinish={handleSubmit}>
                <Form.Item
                  label="用户名"
                  name="username"
                  rules={[{ required: true, message: "请输入用户名" }]}
                >
                  <Input
                    prefix={<MailOutlined />}
                    placeholder="name@example.com"
                    style={{ height: 48, borderRadius: 10 }}
                  />
                </Form.Item>

                <Form.Item
                  label="密码"
                  name="password"
                  rules={[{ required: true, message: "请输入密码" }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="请输入密码"
                    style={{ height: 48, borderRadius: 10 }}
                  />
                </Form.Item>

                <Form.Item style={{ marginTop: 32 }}>
                  <Button
                    loading={loading}
                    type="primary"
                    htmlType="submit"
                    block
                    size="large"
                    icon={<ArrowRightOutlined />}
                    iconPlacement="end"
                    style={{
                      height: 50,
                      borderRadius: 10,
                      fontWeight: 600,
                    }}
                  >
                    登录
                  </Button>
                </Form.Item>
              </Form>

              <div
                style={{
                  textAlign: "center",
                  marginTop: 28,
                  color: "#667085",
                }}
              >
                还没有账户？
                <Button type="link" style={{ paddingLeft: 6 }}>
                  创建账户
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
