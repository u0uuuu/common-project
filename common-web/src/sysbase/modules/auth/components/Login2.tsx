import {
  BarChartOutlined,
  LockOutlined,
  SafetyOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Form, Input } from "antd";
import "./Login2.css";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

interface LoginForm {
  username: string;
  password: string;
  remember: boolean;
}

export default function Login2({
  loading = false,
  title = "",
  name = "",
  onLogin,
}: SysLoginPageProps) {
  const [form] = Form.useForm<LoginForm>();

  return (
    <div className="login3">
      <section className="login3-left">
        <div className="login3-content">
          <div className="login3-logo">◈</div>

          <h1>{title}</h1>

          <p className="login3-description">高效管理 · 智能协同 · 数据驱动</p>

          <div className="login3-features">
            <div>
              <SafetyOutlined />
              <div>
                <strong>安全可靠</strong>
                <span>多重安全防护，保障数据安全</span>
              </div>
            </div>

            <div>
              <TeamOutlined />
              <div>
                <strong>高效协同</strong>
                <span>打通流程壁垒，提升工作效率</span>
              </div>
            </div>

            <div>
              <BarChartOutlined />
              <div>
                <strong>智能分析</strong>
                <span>数据可视化，辅助决策分析</span>
              </div>
            </div>
          </div>

          <div className="login3-illustration">
            <div className="login3-laptop">
              <div className="login3-screen">
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="login3-right">
        <div className="login3-form-container">
          <h2>{title}</h2>
          <p>{name}</p>

          <Form
            form={form}
            layout="vertical"
            onFinish={(values) => {
              onLogin?.({
                username: values.username,
                password: values.password,
                captcha: "",
              });
            }}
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

            <div className="login3-options">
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

          <div className="login3-divider">
            <span>或使用以下方式登录</span>
          </div>

          <div className="login3-social">
            <span>💬</span>
            <span>➤</span>
            <span>🟢</span>
          </div>

          <div className="login3-register">
            没有账号？ <a>立即注册</a>
          </div>
        </div>
      </section>
    </div>
  );
}
