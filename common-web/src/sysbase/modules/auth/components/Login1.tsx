import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Typography } from "antd";
import "./Login1.css";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

const { Title, Text } = Typography;

interface LoginForm {
  username: string;
  password: string;
  remember: boolean;
}

export default function Login1({
  loading = false,
  title = "",
  name = "",
  onLogin,
}: SysLoginPageProps) {
  const [form] = Form.useForm<LoginForm>();

  const handleSubmit = (values: LoginForm) => {
    onLogin?.({
      username: values.username,
      password: values.password,
      captcha: "",
    });
  };

  return (
    <div className="login1">
      <div className="login1-brand">
        <div className="login1-logo">◈</div>
        <div>
          <div className="login1-title">{title}</div>
          <div className="login1-subtitle">高效 · 安全 · 稳定</div>
        </div>
      </div>

      <div className="login1-decoration">
        <div className="login1-building building1" />
        <div className="login1-building building2" />
        <div className="login1-building building3" />
        <div className="login1-shield">✓</div>
      </div>

      <div className="login1-card">
        <Title level={2}>{title}</Title>
        <Text type="secondary">{name}</Text>

        <Form
          form={form}
          className="login1-form"
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="用户名 / 手机号 / 邮箱"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="密码"
            />
          </Form.Item>

          <div className="login1-options">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住我</Checkbox>
            </Form.Item>

            <a>忘记密码？</a>
          </div>

          <Button
            loading={loading}
            type="primary"
            htmlType="submit"
            size="large"
            block
          >
            登 录
          </Button>
        </Form>

        <div className="login1-divider">
          <span>或使用以下方式登录</span>
        </div>

        <div className="login1-social">
          <span>💬</span>
          <span>➤</span>
          <span>🟢</span>
        </div>

        <div className="login1-register">
          没有账号？ <a>立即注册</a>
        </div>
      </div>
    </div>
  );
}
