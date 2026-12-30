import type {
  ArgsProps,
  JointContent,
  MessageInstance,
} from "antd/es/message/interface";
import type { ApiResult } from "../types/ApiResult";

export class MessageUtil {
  private static MessageInstance: MessageInstance | null = null;

  public static setInstance(messageInstance: MessageInstance) {
    MessageUtil.MessageInstance = messageInstance;
  }

  public static open(args: ArgsProps) {
    MessageUtil.MessageInstance?.open(args);
  }

  public static showApiResult(ret: ApiResult<unknown>) {
    if (ret.code == 200) {
      MessageUtil.success("操作成功");
    } else {
      MessageUtil.error("代码: " + ret.code + ",信息: " + ret.msg);
    }
  }

  public static success(
    content: JointContent,
    duration?: number | VoidFunction,
    onClose?: VoidFunction,
  ) {
    MessageUtil.MessageInstance?.success(content, duration, onClose);
  }

  public static error(
    content: JointContent,
    duration?: number | VoidFunction,
    onClose?: VoidFunction,
  ) {
    MessageUtil.MessageInstance?.error(content, duration, onClose);
  }

  public static info(
    content: JointContent,
    duration?: number | VoidFunction,
    onClose?: VoidFunction,
  ) {
    MessageUtil.MessageInstance?.info(content, duration, onClose);
  }

  public static warning(
    content: JointContent,
    duration?: number | VoidFunction,
    onClose?: VoidFunction,
  ) {
    MessageUtil.MessageInstance?.warning(content, duration, onClose);
  }

  public static loading(
    content: JointContent,
    duration?: number | VoidFunction,
    onClose?: VoidFunction,
  ) {
    MessageUtil.MessageInstance?.loading(content, duration, onClose);
  }
}
