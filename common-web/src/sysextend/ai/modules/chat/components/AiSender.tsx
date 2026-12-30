import { DownOutlined } from "@ant-design/icons";
import { Sender, type SenderProps } from "@ant-design/x";
import { Button, Dropdown, Flex, Switch, type MenuProps } from "antd";

export interface AiSenderProps extends SenderProps {
  isRequesting?: boolean;
  curModel?: string;
  onModelChange?: (model: string) => void;
  modelItems?: MenuProps["items"];
  thinking?: boolean;
  onThinkingChange?: (status: boolean) => void;
}

export function AiSender(props: AiSenderProps) {
  const {
    isRequesting,
    curModel,
    onModelChange,
    modelItems,
    thinking = false,
    onThinkingChange,
    ...restProps
  } = props;

  return (
    <>
      <Sender
        {...restProps}
        autoSize={{ minRows: 1, maxRows: 7 }}
        placeholder="请输入内容"
        footer={(_, { components }) => {
          const { SendButton, LoadingButton } = components;
          return (
            <Flex justify="space-between" align="center">
              <Flex gap="small" align="center">
                <Dropdown
                  menu={{
                    items: modelItems,
                    onClick: (prop) => {
                      onModelChange?.(prop.itemData.label as string);
                    },
                  }}
                >
                  <Button type="text" style={{ width: "180px" }}>
                    {curModel}
                    <DownOutlined />
                  </Button>
                </Dropdown>
                {/* <Divider orientation="vertical" /> */}
                思考
                <Switch
                  size="small"
                  value={thinking}
                  onChange={onThinkingChange}
                />
              </Flex>
              <Flex align="center">
                {isRequesting ? (
                  <LoadingButton type="default" />
                ) : (
                  <SendButton type="primary" disabled={false} />
                )}
              </Flex>
            </Flex>
          );
        }}
        suffix={false}
      />
    </>
  );
}
