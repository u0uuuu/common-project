import type { ConversationsProps } from "@ant-design/x";
import { XRequest, useXChat, type MessageInfo } from "@ant-design/x-sdk";
import { useState } from "react";
import { aiConversationOption } from "../../conversation/options/AiConversationOption";
import type { AiConversationVO } from "../../conversation/types/AiConversationVO";
import { AiProvider } from "../types/AiProvider";
import type { AiRequestMessage } from "../types/AiRequestMessage";
import type { AiResponsePackage } from "../types/AiResponseMessage";
import type { AiUiMessage } from "../types/AiUiMessage";
import type { AiChatVO } from "../types/AiChatVO";
import type { ApiResult } from "@/sysbase/common/types/ApiResult";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import type { MenuProps } from "antd";
import { CommonApi } from "@/sysbase/common/api/CommonApi";
import { useSysAuthStore } from "@/sysbase/modules/auth/stores/SysAuthStore";

export function useAiAppChat() {
  // Layout折叠标识
  const [layoutCollapsed, setLayoutCollapsed] = useState(false);

  // 会话Id
  const [conversationId, setConversationId] = useState<string>("");

  // 会话标题
  const [conversationTitle, setConversationTitle] = useState<
    string | undefined
  >(undefined);

  // 会话项目
  const [conversationItems, setConversationItems] = useState<
    ConversationsProps["items"]
  >([]);

  // 聊天内容请求状态
  const [chatContentQuering, setChatContentQuering] = useState(false);

  // 后端适配器
  const [provider] = useState(
    new AiProvider<AiUiMessage, AiRequestMessage, AiResponsePackage>({
      request: XRequest(getRequestPath("/api/v1/ai/chat"), {
        manual: true,
        middlewares: {
          onRequest: async (url, options) => {
            return [
              url,
              {
                ...options,
                headers: {
                  ...options.headers,
                  satoken: useSysAuthStore.getState().accessToken || "",
                },
              },
            ];
          },
        },
      }),
    }),
  );

  // 聊天管理
  const {
    onRequest,
    messages: chatMessages,
    setMessages: setChatMessages,
    isRequesting: chatRequesting,
    abort: chatAbort,
  } = useXChat({
    provider,
  });

  const chatRequest = (aiRequestMessage: AiRequestMessage) => {
    onRequest(aiRequestMessage);
  };

  // 会话相关
  const queryConversationItems = async () => {
    const res: ApiResult<AiConversationVO[]> =
      await CommonApi.queryList<AiConversationVO>(
        aiConversationOption.apiRootPath,
      );

    const conversationItems = res.data.map((value) => ({
      key: value.id,
      label: value.title,
      group: "最近",
    }));
    conversationItems.reverse();
    setConversationItems(conversationItems);
  };

  // 聊天内容相关

  const queryChatContent = async (conversationId: string) => {
    setChatMessages([]);
    setChatContentQuering(true);

    const res: ApiResult<AiChatVO[]> = await CommonApi.queryList<AiChatVO>(
      "/api/v1/ai/chat",
      { conversationId: conversationId },
    );

    const chatMessages = res.data.map(
      (value) =>
        ({
          id: value.id,
          key: value.id,
          message: value,
          status: "success",
        }) as MessageInfo<AiUiMessage>,
    );

    setChatMessages(chatMessages);
    setChatContentQuering(false);
  };

  const conversationOnSelect = (id: string) => {
    setConversationId(id);
    queryChatContent(id);
  };

  const modelItems: MenuProps["items"] = [
    {
      key: "1",
      label: "Qwen 3.8 Max",
    },
    {
      key: "2",
      label: "Qwen 3.7 plus",
    },
    {
      key: "3",
      label: "DeepSeek V4 Flash",
    },
    {
      key: "4",
      label: "DeepSeek V4 Pro",
    },
    {
      key: "5",
      label: "Kimi K3",
    },
    {
      key: "6",
      label: "Kimi K2.6",
    },
    {
      key: "7",
      label: "GLM 5.2",
    },
  ];

  const [thinking, setThinking] = useState(false);
  const [curModel, setCurModel] = useState("Qwen 3.8 Max");

  return {
    layoutCollapsed,
    setLayoutCollapsed,
    conversationId,
    setConversationId,
    conversationTitle,
    setConversationTitle,
    conversationItems,
    setConversationItems,
    conversationOnSelect,
    chatContentQuering,
    queryConversationItems,
    chatMessages,
    setChatMessages,
    chatRequest,
    chatRequesting,
    chatAbort,
    modelItems,
    thinking,
    setThinking,
    curModel,
    setCurModel,
  };
}
