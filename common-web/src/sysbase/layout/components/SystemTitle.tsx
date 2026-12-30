import { Avatar, Flex, theme } from "antd";
import { useSystemThemeStore } from "../../modules/config/stores/useSystemThemeStore";

interface SystemTitleProps {
  collapsed?: boolean;
}

export function SystemTitle(props: SystemTitleProps) {
  const { collapsed = false } = props;

  const systemTitle = useSystemThemeStore((s) => s.systemTitle);
  const systemIcon = useSystemThemeStore((s) => s.systemIcon);

  const { token } = theme.useToken();

  return (
    <>
      <Flex
        vertical={false}
        justify="flex-start"
        gap={8}
        style={{
          padding: "15px 15px 15px 25px",
          position: "sticky",
          top: 0,
          zIndex: 999,
          backgroundColor: token.colorBgContainer,
        }}
      >
        <Flex>
          <Avatar
            src={systemIcon}
            alt="彤"
            onClick={() => {
              const theme = useSystemThemeStore.getState();
              const themeJson = JSON.stringify(theme, null, 2);
              console.log(themeJson);
            }}
          />
        </Flex>

        <Flex>
          {collapsed == false && (
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: token.colorText,
                width: "max-content",
              }}
            >
              {systemTitle}
            </span>
          )}
        </Flex>
      </Flex>
    </>
  );
}
