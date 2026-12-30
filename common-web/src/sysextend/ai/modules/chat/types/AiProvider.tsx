import {
  AbstractChatProvider,
  type TransformMessage,
  type XRequestOptions,
} from "@ant-design/x-sdk";
import type { AiUiMessage } from "./AiUiMessage";
import type { AiRequestMessage } from "./AiRequestMessage";
import type { AiResponseMessage, AiResponsePackage } from "./AiResponseMessage";

/**
 * AI流式请求的协议提供器
 */
export class AiProvider<
  UiMessage extends AiUiMessage = AiUiMessage,
  RequestMessage extends AiRequestMessage = AiRequestMessage,
  ResponsePackage extends AiResponsePackage = AiResponsePackage,
> extends AbstractChatProvider<UiMessage, RequestMessage, ResponsePackage> {
  //把onRequest传入的参数转换为后端Controller接收的参数类型
  transformParams(
    requestParams: Partial<RequestMessage>,
    options: XRequestOptions<RequestMessage, ResponsePackage, UiMessage>,
  ): RequestMessage {
    if (typeof requestParams !== "object") {
      throw new Error("requestParams must be an object");
    }

    // console.log("transformParams", {
    //   ...(options?.params || {}),
    //   ...(requestParams || {}),
    // } as RequestMessage);

    return {
      ...(options?.params || {}),
      ...(requestParams || {}),
    } as RequestMessage;
  }

  //把onRequest传入的参数转换为本地组件显示需要的参数类型
  transformLocalMessage(requestParams: Partial<RequestMessage>): UiMessage {
    // console.log("transformLocalMessage", requestParams);

    return {
      content: requestParams.prompt,
      role: "user",
    } as unknown as UiMessage;
  }

  //把后端Controller返回的参数转换为本地组件显示需要的参数类型
  transformMessage(
    info: TransformMessage<UiMessage, AiResponsePackage>,
  ): UiMessage {
    // console.log("info", info);

    // if (info.status == "success") {
    //   console.log("处理完毕", info.originMessage);
    // }

    // 如果响应消息为空，则返回历史消息内容
    if (!info.chunk || !info.chunk?.data) {
      return info.originMessage as UiMessage;
    }

    try {
      // 响应消息内容
      const aiResponseMsg: AiResponseMessage = JSON.parse(info.chunk.data);

      // 拼接消息
      const curType = aiResponseMsg.reasoning == "" ? "content" : "reasoning";
      const curReasoningContent = `${info.originMessage?.reasoning || ""}${aiResponseMsg.reasoning || ""}`;
      const curContent = `${info.originMessage?.content || ""}${aiResponseMsg.content || ""}`;
      const showReasoningContent = curReasoningContent;
      // .trim()
      // .split(/\r?\n/)
      // .slice(-5)
      // .join("\n");

      // 返回合并后的消息内容
      return {
        type: curType,
        role: "ai",
        id: aiResponseMsg.id,
        conversationId: aiResponseMsg.conversationId,
        userMessageId: aiResponseMsg.userMessageId,
        reasoning: showReasoningContent,
        content: curContent,
        model: aiResponseMsg.model,
        reasoningEffort: aiResponseMsg.reasoningEffort,
        promptTokens: aiResponseMsg.promptTokens,
        completionTokens: aiResponseMsg.completionTokens,
        totalTokens: aiResponseMsg.totalTokens,
        requestTime: aiResponseMsg.requestTime,
        firstTokenTime: aiResponseMsg.firstTokenTime,
        finishTime: aiResponseMsg.finishTime,
        firstTokenCostTime: aiResponseMsg.firstTokenCostTime,
        outputCostTime: aiResponseMsg.outputCostTime,
        totalCostTime: aiResponseMsg.totalCostTime,
        avgTokenOutputSpeed: aiResponseMsg.avgTokenOutputSpeed,
      } as unknown as UiMessage;
    } catch {
      return info.originMessage as UiMessage;
    }
  }
}
