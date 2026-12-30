import {
  LockOutlined,
  UserOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Typography } from "antd";
import { useEffect, useRef } from "react";
import type { SysLoginPageProps } from "../pages/SysLoginPage";

const { Title, Text } = Typography;

export default function Login4({
  loading = false,
  title = "",
  name = "",
  onLogin,
}: SysLoginPageProps) {
  const blobRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let time = 0;

    const animate = () => {
      time += 0.015;

      if (blobRef.current) {
        const x = Math.sin(time) * 70;
        const y = Math.cos(time * 1.3) * 50;
        const scale = 1 + Math.sin(time * 1.5) * 0.08;

        blobRef.current.style.transform = `
          translate(${x}px,${y}px)
          scale(${scale})
          rotate(${time * 12}deg)
        `;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={rootRef}
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        background: "#f7f9fc",
        fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(120deg,#eef5ff,#f9fbff 45%,#eef2ff)",
        }}
      />

      <div
        ref={blobRef}
        style={{
          position: "absolute",
          left: "8%",
          top: "15%",
          width: 550,
          height: 550,
          borderRadius: "42% 58% 63% 37% / 45% 40% 60% 55%",
          background: "linear-gradient(135deg,#1677ff,#7c3aed,#06b6d4)",
          filter: "blur(1px)",
          opacity: 0.9,
          boxShadow: "0 50px 120px rgba(37,99,235,.25)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "18%",
          top: "28%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,.35)",
          backdropFilter: "blur(5px)",
          animation: "bubble 6s ease-in-out infinite",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: "10%",
          top: "10%",
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: "rgba(124,58,237,.1)",
          filter: "blur(60px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: "8%",
          bottom: "8%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(6,182,212,.12)",
          filter: "blur(70px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "10%",
          bottom: "8%",
          color: "rgba(255,255,255,.9)",
          zIndex: 3,
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            textShadow: "0 5px 20px rgba(0,0,0,.15)",
          }}
        >
          {/*  */}
        </div>

        <div
          style={{
            marginTop: 10,
            fontSize: 15,
            opacity: 0.8,
          }}
        >
          高效管理 · 智能协同 · 数据驱动
        </div>

        <div
          style={{
            display: "flex",
            gap: 25,
            marginTop: 35,
            fontSize: 13,
          }}
        >
          <span>
            <CheckCircleOutlined /> 安全
          </span>
          <span>
            <CheckCircleOutlined /> 稳定
          </span>
          <span>
            <CheckCircleOutlined /> 高效
          </span>
        </div>
      </div>

      <div
        ref={cardRef}
        style={{
          position: "absolute",
          zIndex: 10,
          right: "11%",
          top: "50%",
          width: 400,
          padding: 44,
          transform: "translateY(-50%)",
          borderRadius: 26,
          background: "rgba(255,255,255,.88)",
          border: "1px solid rgba(255,255,255,.8)",
          boxShadow: "0 40px 100px rgba(30,64,175,.18)",
          backdropFilter: "blur(25px)",
          transition: "transform .18s ease-out",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
            borderRadius: 14,
            color: "#fff",
            fontSize: 24,
            background: "linear-gradient(135deg,#1677ff,#7c3aed)",
            boxShadow: "0 10px 30px rgba(37,99,235,.3)",
            animation: "logoFloat 3s ease-in-out infinite",
          }}
        >
          ◈
        </div>

        <Title
          level={2}
          style={{
            margin: 0,
            fontSize: 28,
          }}
        >
          {title}
        </Title>

        <Text
          type="secondary"
          style={{
            display: "block",
            marginTop: 8,
            marginBottom: 30,
          }}
        >
          {name}
        </Text>

        <Form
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
              placeholder="用户名 / 邮箱 / 手机号"
              style={{
                height: 54,
                borderRadius: 14,
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="请输入密码"
              style={{
                height: 54,
                borderRadius: 14,
              }}
            />
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住我</Checkbox>
            </Form.Item>

            <a>忘记密码？</a>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={loading}
            icon={<ArrowRightOutlined />}
            iconPlacement="end"
            style={{
              height: 54,
              border: 0,
              borderRadius: 14,
              background: "linear-gradient(100deg,#1677ff,#7c3aed)",
              boxShadow: "0 15px 35px rgba(37,99,235,.25)",
            }}
          >
            登录
          </Button>
        </Form>

        <div
          style={{
            marginTop: 25,
            textAlign: "center",
            color: "#999",
            fontSize: 13,
          }}
        >
          没有账号？ <a style={{ fontWeight: 500 }}>立即注册</a>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 20,
          right: 25,
          width: 3,
          height: "calc(100% - 40px)",
          borderRadius: 10,
          background: "linear-gradient(transparent,#1677ff,transparent)",
          opacity: 0.4,
          animation: "scan 4s linear infinite",
        }}
      />

      <style>
        {`
          @keyframes bubble {
            0%,100% {
              transform: translate(0,0);
            }
            50% {
              transform: translate(40px,-30px);
            }
          }

          @keyframes logoFloat {
            0%,100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-6px);
            }
          }

          @keyframes scan {
            0% {
              transform: translateY(-100%);
            }
            100% {
              transform: translateY(100%);
            }
          }
        `}
      </style>
    </div>
  );
}
