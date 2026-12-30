import { LockOutlined, UserOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Divider,
  Form,
  Input,
  Space,
  Typography,
} from "antd";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

const { Title, Text } = Typography;

export default function Login5({
  loading = false,
  title = "",
  name = "",
  onLogin,
}: SysLoginPageProps) {
  const handleSubmit = (values: {
    username: string;
    password: string;
    remember: boolean;
  }) => {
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
        background: "linear-gradient(135deg, #f5f7fa 0%, #e9eef5 100%)",
      }}
    >
      <Card
        // bordered={false}
        style={{
          width: 420,
          borderRadius: 20,
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.08)",
        }}
        styles={{
          body: {
            padding: "42px 40px",
          },
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div
            style={{
              width: 56,
              height: 56,
              margin: "0 auto 18px",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#1677ff",
              color: "#fff",
              fontSize: 26,
              fontWeight: 700,
              boxShadow: "0 10px 25px rgba(22, 119, 255, 0.25)",
            }}
          >
            L
          </div>

          <Title level={2} style={{ margin: 0 }}>
            {title}
          </Title>

          <Text type="secondary">{name}</Text>
        </div>

        <Form
          layout="vertical"
          size="large"
          initialValues={{ remember: true }}
          onFinish={handleSubmit}
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="请输入用户名"
              style={{ borderRadius: 10 }}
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
              style={{ borderRadius: 10 }}
            />
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住我</Checkbox>
            </Form.Item>

            <Button type="link" style={{ padding: 0 }}>
              忘记密码？
            </Button>
          </div>

          <Form.Item style={{ marginBottom: 18 }}>
            <Button
              loading={loading}
              type="primary"
              htmlType="submit"
              block
              size="large"
              style={{
                height: 48,
                borderRadius: 10,
                fontWeight: 600,
              }}
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ margin: "22px 0" }}>其他方式</Divider>

        <Space vertical style={{ width: "100%" }}>
          <Button block size="large" style={{ borderRadius: 10 }}>
            使用企业账号登录
          </Button>

          <div style={{ textAlign: "center", marginTop: 8 }}>
            <Text type="secondary">还没有账户？</Text>{" "}
            <Button type="link" style={{ padding: 0 }}>
              立即注册
            </Button>
          </div>
        </Space>
      </Card>
    </div>
  );
}
