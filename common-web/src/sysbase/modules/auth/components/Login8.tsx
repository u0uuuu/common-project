import {
  ArrowRightOutlined,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Typography } from "antd";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

const { Title, Text } = Typography;

export default function Login8({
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
        background: "#ffffff",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
          background: "#f8fafc",
        }}
      >
        <div style={{ maxWidth: 500 }}>
          <div
            style={{
              width: 52,
              height: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 14,
              background: "#111827",
              color: "#fff",
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 30,
            }}
          >
            8
          </div>

          <Title
            style={{
              fontSize: 46,
              lineHeight: 1.15,
              marginBottom: 20,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </Title>

          <Text
            type="secondary"
            style={{
              fontSize: 18,
              lineHeight: 1.8,
            }}
          >
            简洁、可靠、快速。
            <br />
            为现代企业打造的管理平台。
          </Text>

          <div
            style={{
              display: "flex",
              gap: 30,
              marginTop: 70,
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>99.9%</div>
              <Text type="secondary">稳定性</Text>
            </div>

            <div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>24/7</div>
              <Text type="secondary">在线服务</Text>
            </div>

            <div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>100%</div>
              <Text type="secondary">数据安全</Text>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          width: 500,
          maxWidth: "45%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 50,
        }}
      >
        <div style={{ width: "100%", maxWidth: 360 }}>
          <div style={{ marginBottom: 42 }}>
            <Title level={2} style={{ marginBottom: 10 }}>
              欢迎回来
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
                placeholder="用户名"
                variant="filled"
                style={{
                  height: 50,
                  borderRadius: 8,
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
                placeholder="密码"
                variant="filled"
                style={{
                  height: 50,
                  borderRadius: 8,
                }}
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

              <Button type="link" style={{ padding: 0 }}>
                忘记密码
              </Button>
            </div>

            <Button
              loading={loading}
              type="primary"
              htmlType="submit"
              block
              size="large"
              icon={<ArrowRightOutlined />}
              iconPlacement="end"
              style={{
                height: 52,
                borderRadius: 8,
                fontWeight: 600,
              }}
            >
              登录
            </Button>
          </Form>

          <div
            style={{
              textAlign: "center",
              marginTop: 30,
            }}
          >
            <Text type="secondary">还没有账户？</Text>
            <Button type="link" style={{ paddingLeft: 6 }}>
              注册账户
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
