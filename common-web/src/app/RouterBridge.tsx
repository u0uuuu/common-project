import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";
import { NotificationUtil } from "@/sysbase/common/utils/NotificationUtil";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";
import { message, notification } from "antd";
import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

export function RouterBridge() {
  const navigate = useNavigate();
  const [messageApi, messageContextHolder] = message.useMessage();
  const [notificationApi, notificationContextHolder] =
    notification.useNotification();

  useEffect(() => {
    RouterUtil.setRouterNavigate(navigate);
  }, [navigate]);

  useEffect(() => {
    MessageUtil.setInstance(messageApi);
  }, [messageApi]);

  useEffect(() => {
    NotificationUtil.setInstance(notificationApi);
  }, [notificationApi]);

  return (
    <>
      {messageContextHolder}
      {notificationContextHolder}
      <Outlet />
    </>
  );
}
