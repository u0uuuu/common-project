import { RedoOutlined, InfoCircleOutlined } from "@ant-design/icons";
import {
  Actions,
  Bubble,
  Think,
  type BubbleItemType,
  type BubbleListProps,
} from "@ant-design/x";
import XMarkdown from "@ant-design/x-markdown";
import Latex from "@ant-design/x-markdown/plugins/Latex";
import { Typography } from "antd";
import { useCallback, useMemo } from "react";
import type { AiUiMessage } from "../types/AiUiMessage";
import { Code } from "./Code";
import { ThinkComponent } from "./ThinkComponent";
import { Video } from "./Video";

export interface AiChatContentProps {
  style?: React.CSSProperties;
  items?: BubbleItemType[];
}

export function AiChatContent(props: AiChatContentProps) {
  const { items, style } = props;

  const contentRender = useCallback((msg: AiUiMessage) => {
    return (
      <>
        {msg.reasoning != "" && (
          <Think
            style={{
              paddingBottom: "10px",
              overflow: "hidden",
            }}
            expanded={msg.type == "reasoning"}
            blink={msg.type == "reasoning"}
            title={msg.type == "reasoning" ? "思考中" : "思考完成"}
          >
            <XMarkdown
              content={msg.reasoning}
              streaming={{
                enableAnimation: true,
                hasNextChunk: true,
                animationConfig: {
                  fadeDuration: 100,
                  easing: "ease-in-out",
                },
              }}
              // paragraphTag="div"
            />
          </Think>
        )}
        {msg.content != "" && (
          <Typography>
            <XMarkdown
              // debug={true}
              style={{ overflow: "hidden" }}
              content={msg.content}
              streaming={{
                enableAnimation: true,
                hasNextChunk: true,
                animationConfig: {
                  fadeDuration: 1000,
                  easing: "ease-in-out",
                },
              }}
              components={{
                think: ThinkComponent,
                code: Code,
                video1: Video,
              }}
              config={{ extensions: Latex() }}
              // paragraphTag="div"
            />
          </Typography>
        )}
      </>
    );
  }, []);

  // 消息角色配置：定义助手和用户消息的布局和渲染方式
  const role: BubbleListProps["role"] = useMemo(() => {
    return {
      ai: {
        // header: "AI助手",
        placement: "start",
        typing: {
          effect: "fade-in",
        },
        style: {
          backgroundColor: "white",
          padding: "0px 16px",
        },
        styles: {
          body: {
            backgroundColor: "transparent",
            width: "100%",
          },
          content: {
            backgroundColor: "transparent",
            border: "none",
          },
        },
        contentRender: contentRender,
        footer: (msg: AiUiMessage, info) => (
          <>
            {info.status == "success" && (
              <Actions
                items={[
                  {
                    key: "copy",
                    label: "复制",
                    actionRender: () => {
                      return <Actions.Copy text={msg.content} />;
                    },
                  },
                  {
                    key: "retry",
                    icon: <RedoOutlined />,
                    label: "重试",
                  },
                  {
                    key: "info",
                    icon: <InfoCircleOutlined />,
                    label: (() => {
                      const json = JSON.stringify(msg, (key, value) => {
                        if (["reasoning", "content"].includes(key)) {
                          return undefined;
                        }
                        return value;
                      });
                      return json;
                    })(),
                    // actionRender: () => {
                    //   const { content, reasoning, ...data } = msg;
                    //   const json = JSON.stringify(data);
                    //   return json;
                    // },
                  },
                  // {
                  //   key: "info",
                  //   icon: <InfoCircleOutlined />,
                  //   label: `key: ${info.key} Tokens`,
                  // },
                ]}
                onClick={(item) => console.log(item)}
              />
            )}
          </>
        ),
      },
      user: {
        placement: "end",
        styles: {
          content: {
            borderRadius: "16px",
            backgroundColor: "rgb(232, 243, 254)",
          },
        },
        contentRender: (msg: AiUiMessage) => {
          return <Typography>{msg.content}</Typography>;
        },
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Bubble.List
        styles={{
          scroll: {
            padding: "0px 500px",
          },
        }}
        style={style}
        role={role}
        items={items ?? []}
      />
    </>
  );
}
