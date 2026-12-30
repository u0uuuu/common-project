import { create } from "zustand";

export interface ServerConfigStoreProps {
  protocol?: "http" | "https";
  serverIp?: string;
  serverPort?: string;
}

export const useServerConfigStore = create<ServerConfigStoreProps>(() => ({
  serverIp: "www.g00d-x.com",
  serverPort: "8881",
  protocol: "http",
}));

export const getRequestPath = (routerPath: string) => {
  const { protocol, serverIp, serverPort } = useServerConfigStore.getState();
  const location = window.location;

  const finalProtocol = protocol ?? location.protocol.replace(":", "");

  let hostname = location.hostname;

  if (serverIp) {
    hostname = serverIp;
  }

  const normalizedPath = routerPath.startsWith("/")
    ? routerPath
    : `/${routerPath}`;

  // 默认端口不拼
  const isDefaultPort =
    (finalProtocol === "http" && location.port === "80") ||
    (finalProtocol === "https" && location.port === "443") ||
    location.port === "";

  let portPart = isDefaultPort ? "" : `:${location.port}`;

  if (serverPort) {
    portPart = `:${serverPort}`;
  }

  return `${finalProtocol}://${hostname}${portPart}${normalizedPath}`;
};

// export const getRequestPath = useServerConfigStore.getState().getRequestPath;
