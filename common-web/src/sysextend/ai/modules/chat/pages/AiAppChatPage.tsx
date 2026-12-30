import { useEffect, useState } from "react";
import { Button, Flex, Layout, Spin, theme } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import "@ant-design/x-markdown/themes/light.css";
import { AiConversationList } from "../components/AiConversationList";
import { AiChatContent } from "../components/AiChatContent";
import { useAiAppChat } from "../hooks/useAiAppChat";
import { AiSender } from "../components/AiSender";
import type { AxiosResponse } from "axios";
import type { ApiResult } from "@/sysbase/common/types/ApiResult";
import type { AiRequestMessage } from "../types/AiRequestMessage";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import axios from "axios";
import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";

export function AiAppChatPage() {
  const {
    layoutCollapsed,
    setLayoutCollapsed,
    conversationOnSelect,
    conversationId,
    setConversationId,
    conversationItems,
    setConversationItems,
    queryConversationItems,
    chatContentQuering,
    chatRequesting,
    chatMessages,
    setChatMessages,
    chatRequest,
    chatAbort,
    modelItems,
    curModel,
    setCurModel,
    thinking,
    setThinking,
  } = useAiAppChat();

  const { token } = theme.useToken();

  const [content, setContent] = useState("");

  useEffect(() => {
    queryConversationItems();
  }, [queryConversationItems]);

  return (
    <>
      <Layout
        style={{
          height: "100%",
          width: "100%",
          overflow: "hidden",
        }}
      >
        {/* 侧边栏 */}
        <Layout.Sider
          trigger={null}
          collapsible
          collapsed={layoutCollapsed}
          collapsedWidth={0}
          width={264}
          theme="light"
          style={{
            boxShadow: token.boxShadowTertiary,
          }}
        >
          <AiConversationList
            conversationId={conversationId}
            style={{ height: "100%", width: "100%" }}
            items={conversationItems}
            onChange={conversationOnSelect}
            newChatClick={() => {
              setConversationId("");
              setChatMessages([]);
            }}
          />
        </Layout.Sider>

        {/* 内容区 */}
        <Layout>
          {/* 顶栏头部 */}
          <Layout.Header
            style={{
              padding: 0,
              background: "white",
              position: "relative",
              // borderBottom: "1px solid gray",
              boxShadow: token.boxShadowTertiary,
              // overflow: "visible",
            }}
          >
            {/* 折叠按钮 */}
            <Button
              type="text"
              icon={
                layoutCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
              }
              onClick={() => setLayoutCollapsed(!layoutCollapsed)}
              style={{
                fontSize: "16px",
                width: 32,
                height: 32,
                marginLeft: 16,
              }}
            />

            {/* 标题 */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%,-50%)",
                fontSize: 17,
              }}
            >
              {"标题显示区域"}
            </div>
          </Layout.Header>

          {/* 内容区域 */}
          <Layout.Content style={{ backgroundColor: "white" }}>
            <Flex
              vertical
              style={{ height: "100%", width: "100%", overflow: "hidden" }}
            >
              {/* 聊天区域 */}
              <Flex style={{ overflow: "auto" }} flex={"1"}>
                <Spin
                  spinning={chatContentQuering}
                  // indicator={<LoadingOutlined spin />}
                  size="medium"
                  style={{ height: "100%", width: "100%" }}
                >
                  <AiChatContent
                    style={{
                      height: "100%",
                      width: "100%",
                      // maxWidth: "1000px",
                    }}
                    items={chatMessages.map(({ id, message, status }) => ({
                      key: id,
                      role: message.role,
                      status: status,
                      loading: status === "loading",
                      content: message,
                    }))}
                  />
                </Spin>
              </Flex>

              {/* 发送区域 */}
              <Flex style={{ padding: "0 16px 0px 16px" }}>
                <AiSender
                  value={content}
                  onChange={setContent}
                  defaultValue="输出一段文档"
                  isRequesting={chatRequesting}
                  thinking={thinking}
                  onThinkingChange={setThinking}
                  curModel={curModel}
                  onModelChange={setCurModel}
                  modelItems={modelItems}
                  onSubmit={async (content) => {
                    const aiRequestMessage = {
                      conversationId: conversationId,
                      model: curModel,
                      reasoningEffort: thinking ? "high" : "low",
                      prompt: content,
                    };

                    if (conversationId == "") {
                      const requestPath = getRequestPath(
                        "/api/v1/ai/conversation/createNew",
                      );
                      const req: AxiosResponse<ApiResult<AiRequestMessage>> =
                        await axios.post(requestPath, aiRequestMessage);
                      const ret = req.data;
                      if (ret.code != 200) {
                        MessageUtil.error(ret.msg);
                        return;
                      }
                      const aiRes: AiRequestMessage = ret.data;
                      aiRequestMessage.conversationId = aiRes.conversationId;

                      setConversationItems([
                        {
                          key: aiRes.conversationId,
                          label: aiRes.prompt,
                          group: "最近",
                        },
                        ...(conversationItems ?? []),
                      ]);

                      setConversationId(aiRes.conversationId);
                    }

                    console.log(aiRequestMessage);
                    chatRequest(aiRequestMessage);
                    setContent("");
                  }}
                  onCancel={() => {
                    chatAbort();
                  }}
                />
              </Flex>
            </Flex>
          </Layout.Content>
        </Layout>
      </Layout>
    </>
  );
}
