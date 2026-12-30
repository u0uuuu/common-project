import type {
  ArgsProps,
  NotificationInstance,
} from "antd/es/notification/interface";

export class NotificationUtil {
  private static NotificationInstance: NotificationInstance | null = null;

  public static setInstance(notificationInstance: NotificationInstance) {
    NotificationUtil.NotificationInstance = notificationInstance;
  }

  public static open(args: ArgsProps) {
    NotificationUtil.NotificationInstance?.open(args);
  }

  public static success(args: ArgsProps) {
    NotificationUtil.NotificationInstance?.success(args);
  }

  public static error(args: ArgsProps) {
    NotificationUtil.NotificationInstance?.error(args);
  }

  public static info(args: ArgsProps) {
    NotificationUtil.NotificationInstance?.info(args);
  }

  public static warning(args: ArgsProps) {
    NotificationUtil.NotificationInstance?.warning(args);
  }
}
