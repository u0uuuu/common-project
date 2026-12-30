import {
  DownOutlined,
  FullscreenOutlined,
  KeyOutlined,
  LogoutOutlined,
  MoonOutlined,
  SunOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Badge,
  Button,
  Dropdown,
  Flex,
  Popover,
  Tabs,
  Tooltip,
} from "antd";
import { useRef, useState } from "react";
import { FiSettings } from "react-icons/fi";
import { HiOutlineTranslate } from "react-icons/hi";
import { IoNotificationsOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import SettingModal from "../../modules/config/components/SettingModal";
import {
  toggleTheme,
  useSystemThemeStore,
} from "../../modules/config/stores/useSystemThemeStore";
import axios from "axios";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import { useSysAuthStore } from "@/sysbase/modules/auth/stores/SysAuthStore";
import { FileUtil } from "@/sysbase/common/utils/FileUtil";
import { SysLoginUtil } from "@/sysbase/modules/auth/utils/SysLoginUtil";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";

export function TopRightBar() {
  const darkMode = useSystemThemeStore((s) => s.darkMode);
  const showLocaleButton = useSystemThemeStore((s) => s.showLocaleButton);
  // const darkMode = useSystemThemeStore((s) => s.darkMode);
  // const setUiMotion = useSystemThemeStore((s) => s.setShowAntdMotion);

  const avatar = useSysAuthStore((s) => s.avatar);
  const nickname = useSysAuthStore((s) => s.nickname);

  const [isOpen, setIsOpen] = useState(false);

  const themeButtonThemeRef = useRef<HTMLButtonElement>(null);

  const { t, i18n } = useTranslation();

  return (
    <>
      <SettingModal open={isOpen} onClose={() => setIsOpen(false)} />
      <Flex align="center">
        {/* 设置按钮 */}
        <Tooltip title={t("系统设置")} placement="top">
          <Button
            style={{
              fontSize: "20px",
              width: "36px",
              height: "36px",
              marginRight: 3,
            }}
            icon={<FiSettings />}
            type="text"
            onClick={() => setIsOpen(true)}
          />
        </Tooltip>

        {/* 通知按钮 */}
        <Popover
          trigger={["click"]}
          content={
            <Tabs
              defaultActiveKey="1"
              centered
              items={[
                {
                  key: "1",
                  label: "通知",
                  children: (
                    <div
                      style={{
                        width: "200px",
                        height: "200px",
                        backgroundColor: "orange",
                      }}
                    ></div>
                  ),
                },
                {
                  key: "2",
                  label: "告警",
                  children: (
                    <div
                      style={{
                        width: "200px",
                        height: "100px",
                        backgroundColor: "deepskyblue",
                      }}
                    ></div>
                  ),
                },
              ]}
            />
          }
          // title="通知"
        >
          <Badge dot={true} offset={[-10, 7]}>
            <Tooltip title="系统通知" placement="bottom">
              <Button
                style={{
                  fontSize: "21px",
                  width: "36px",
                  height: "36px",
                  marginRight: 3,
                }}
                icon={<IoNotificationsOutline />}
                type="text"
              />
            </Tooltip>
          </Badge>
        </Popover>

        {/* 主题切换按钮 */}
        <Tooltip title="主题切换" placement="top">
          <Button
            style={{
              fontSize: "20px",
              width: "36px",
              height: "36px",
              marginRight: 0,
            }}
            icon={darkMode == false ? <SunOutlined /> : <MoonOutlined />} // 根据主题状态切换图标
            type="text"
            ref={themeButtonThemeRef}
            onClick={() => {
              toggleTheme(themeButtonThemeRef.current as HTMLElement);
            }}
          />
        </Tooltip>

        {/* 全屏按钮 */}
        <Tooltip title={t("全屏")} placement="top">
          <Button
            style={{
              fontSize: "20px",
              width: "36px",
              height: "36px",
              marginRight: 3,
            }}
            icon={<FullscreenOutlined />}
            type="text"
            onClick={async () => {
              const res = await axios.get(
                getRequestPath("/api/v1/auth/login2"),
              );
              // token.value = res.data.data;
              // console.log("token.value: ", token.value);
              localStorage.setItem("token", res.data.data);
            }}
          />
        </Tooltip>

        {/* 国际化切换按钮 */}
        {showLocaleButton && (
          <Dropdown
            menu={{
              items: [
                {
                  label: "中文",
                  key: "zh",
                },
                {
                  label: "English",
                  key: "en",
                },
              ],
              onClick: ({ key }) => {
                console.log(key);
                i18n.changeLanguage(key);
              },
              selectedKeys: [i18n.language],
            }}
          >
            <Button
              style={{
                fontSize: "21px",
                width: "36px",
                height: "36px",
                marginRight: 6,
              }}
              icon={<HiOutlineTranslate />}
              type="text"
            />
          </Dropdown>
        )}

        {/* 登录人 */}
        <Dropdown
          trigger={["hover"]}
          menu={{
            items: [
              {
                label: "个人中心",
                key: "profile",
                icon: <UserOutlined />,
                onClick: () => {
                  RouterUtil.push("/profile");
                },
              },
              {
                label: "修改密码",
                key: "changePassword",
                icon: <KeyOutlined />,
              },
              {
                label: "退出登录",
                key: "exit",
                icon: <LogoutOutlined />,
                onClick: () => {
                  SysLoginUtil.Logout();
                },
              },
            ],
          }}
        >
          <Flex
            gap={5}
            align="center"
            style={{
              userSelect: "none",
              cursor: "pointer",
              // backgroundColor: "orange",
            }}
          >
            <Avatar
              size={28}
              src={avatar ? FileUtil.GetFileUrl(avatar) : undefined}
            />
            <a style={{ fontSize: "15px" }}>
              {nickname}
              <DownOutlined
                style={{
                  // transform: collapsed ? "rotate(0deg)" : "rotate(-180deg)",
                  transition: "all 0.2s ease-in-out",
                  padding: 2,
                }}
              />
            </a>
          </Flex>
        </Dropdown>
      </Flex>
    </>
  );
}
