import {
  LockOutlined,
  MobileOutlined,
  WechatOutlined,
} from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input, QRCode, Tabs } from "antd";
import { useState } from "react";

interface LoginForm {
  account: string;
  password: string;
  remember: boolean;
}

/**
 * Login10 —— 企业双栏 + 账号/扫码 Tab 风
 * 左侧品牌信息栏，右侧含「账号登录 / 扫码登录」切换的表单卡。
 */
export default function Login10() {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: LoginForm) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      message.success(`欢迎回来，${values.account}`);
    }, 1000);
  };

  const accountForm = (
    <Form<LoginForm>
      layout="vertical"
      requiredMark={false}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      style={{ marginTop: 8 }}
    >
      <Form.Item
        label="账号"
        name="account"
        rules={[{ required: true, message: "请输入账号 / 手机号" }]}
      >
        <Input
          size="large"
          prefix={<MobileOutlined />}
          placeholder="账号 / 手机号"
        />
      </Form.Item>

      <Form.Item
        label="密码"
        name="password"
        rules={[{ required: true, message: "请输入密码" }]}
      >
        <Input.Password
          size="large"
          prefix={<LockOutlined />}
          placeholder="密码"
        />
      </Form.Item>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
        }}
      >
        <Form.Item name="remember" valuePropName="checked" noStyle>
          <Checkbox>7 天内免登录</Checkbox>
        </Form.Item>
        <a>忘记密码？</a>
      </div>

      <Button
        type="primary"
        htmlType="submit"
        size="large"
        block
        loading={loading}
        style={{ height: 48 }}
      >
        登 录
      </Button>
    </Form>
  );

  const qrPanel = (
    <div style={{ padding: "24px 0 8px", textAlign: "center" }}>
      <div
        style={{
          display: "inline-block",
          padding: 16,
          borderRadius: 16,
          background: "#f8fafc",
          border: "1px solid #eef2f7",
        }}
      >
        <QRCode
          value="https://g00d-x.com/login?scene=qr"
          size={180}
          bordered={false}
        />
      </div>
      <div style={{ marginTop: 18, fontSize: 14, color: "#64748b" }}>
        请使用 <span style={{ color: "#22c55e" }}>微信</span> 扫一扫登录
      </div>
      <div style={{ marginTop: 6, fontSize: 12, color: "#94a3b8" }}>
        扫码即代表同意《用户协议》与《隐私政策》
      </div>
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        background: "#f1f5f9",
      }}
    >
      {/* 左侧信息栏 */}
      <div
        style={{
          width: 460,
          padding: 56,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(160deg,#020617,#1e293b)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "linear-gradient(135deg,#38bdf8,#6366f1)",
              display: "grid",
              placeItems: "center",
              fontWeight: 800,
              fontSize: 20,
            }}
          >
            Z
          </div>
          <span style={{ fontSize: 20, fontWeight: 700 }}>Zenith 云平台</span>
        </div>

        <div
          style={{
            marginTop: 48,
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.35,
          }}
        >
          统一身份
          <br />
          一处登录，处处可用
        </div>
        <div
          style={{
            marginTop: 18,
            color: "rgba(255,255,255,0.6)",
            lineHeight: 1.8,
          }}
        >
          单点登录 · 多租户隔离 · 全链路审计，为企业数字化提供安全底座。
        </div>

        <div style={{ marginTop: 48, display: "flex", gap: 32 }}>
          {[
            { k: "99.99%", v: "服务可用性" },
            { k: "3000+", v: "企业客户" },
            { k: "ISO", v: "安全认证" },
          ].map((it) => (
            <div key={it.k}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#38bdf8" }}>
                {it.k}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.5)",
                  marginTop: 4,
                }}
              >
                {it.v}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧登录卡 */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        <div
          style={{
            width: 440,
            padding: "40px 40px 32px",
            background: "#fff",
            borderRadius: 20,
            boxShadow: "0 24px 60px -20px rgba(15,23,42,0.18)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <WechatOutlined style={{ fontSize: 22, color: "#22c55e" }} />
            <span style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>
              欢迎登录
            </span>
          </div>

          <Tabs
            defaultActiveKey="account"
            centered={false}
            items={[
              { key: "account", label: "账号登录", children: accountForm },
              { key: "qr", label: "扫码登录", children: qrPanel },
            ]}
          />

          <div
            style={{
              marginTop: 20,
              textAlign: "center",
              fontSize: 14,
              color: "#64748b",
            }}
          >
            还没有账户？{" "}
            <a style={{ color: "#2563eb", fontWeight: 600 }}>联系管理员开通</a>
          </div>
        </div>
      </div>
    </div>
  );
}
